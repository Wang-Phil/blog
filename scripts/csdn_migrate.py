#!/usr/bin/env python3
"""Receive public CSDN article captures and save their images inside this blog.

Run this in a normal terminal, then keep it open while captures are submitted.
Only Python's standard library is required. No Git operations are performed.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import html
from html.parser import HTMLParser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import re
import secrets
import threading
import time
from urllib.parse import parse_qs, urljoin, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / '.migration/csdn'
DOCS = ROOT / 'docs/tech/csdn'
IMAGES = ROOT / 'docs/public/images/csdn'
POSTS = json.loads((ROOT / 'scripts/csdn-articles.json').read_text())
POST_MAP = {p['id']: p for p in POSTS}
STATUS = {}
LOCK = threading.Lock()
POOL = ThreadPoolExecutor(max_workers=2)
TOKEN = secrets.token_urlsafe(24)
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'}
DROP = {'script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'link', 'meta'}
ALLOWED = set('div span p br hr h1 h2 h3 h4 h5 h6 pre code ul ol li dl dt dd table thead tbody tfoot tr th td caption colgroup col blockquote strong b em i del s u sub sup a img figure figcaption details summary kbd samp var mark math semantics mrow mi mn mo mfrac msup msub msubsup msqrt mroot mtext mspace mtable mtr mtd mover munder munderover mfenced menclose mpadded mstyle annotation'.split())
ATTRS = {'class', 'id', 'title', 'alt', 'colspan', 'rowspan', 'start', 'reversed', 'open', 'display', 'mathvariant', 'encoding', 'width', 'height', 'stretchy', 'fence', 'separator'}


def atomic_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + '.tmp')
    temporary.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf8')
    temporary.replace(path)


def update_status(post_id, **values):
    with LOCK:
        STATUS.setdefault(post_id, {}).update(values)
        atomic_json(CACHE / 'status.json', STATUS)


class Node:
    def __init__(self, tag='', attrs=()):
        self.tag, self.attrs, self.children = tag, dict(attrs), []


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('root')
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs)
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                self.stack = self.stack[:i]
                break

    def handle_data(self, data):
        self.stack[-1].children.append(data)


def text_of(node):
    return node if isinstance(node, str) else ''.join(text_of(c) for c in node.children)


def descendants(node, tag):
    if not isinstance(node, str):
        if node.tag == tag:
            yield node
        for child in node.children:
            yield from descendants(child, tag)


def image_url(node, article_url):
    raw = node.attrs.get('data-src') or node.attrs.get('data-original') or node.attrs.get('src') or ''
    if not raw:
        return ''
    url = urljoin(article_url, raw)
    # CSDN can leave lazy-loading attributes with an empty placeholder.
    return url if urlsplit(url).scheme in ('http', 'https') else ''


def is_interface_node(node):
    classes = node.attrs.get('class', '').split()
    return node.tag in DROP or any(c in {
        'hljs-button', 'hljs-ln-numbers', 'pre-numbering', 'code-toolbar',
        'code-tool-box', 'look-more-preCode', 'hide-preCode-box',
        'contentImg-no-view', 'katex-html',
    } for c in classes)


def article_images(node):
    if isinstance(node, str) or is_interface_node(node) or node.tag == 'pre':
        return
    if node.tag == 'img':
        yield node
    for child in node.children:
        yield from article_images(child)


def image_extension(data):
    if data.startswith(b'\x89PNG\r\n\x1a\n'):
        return '.png'
    if data.startswith(b'\xff\xd8\xff'):
        return '.jpg'
    if data.startswith((b'GIF87a', b'GIF89a')):
        return '.gif'
    if data.startswith(b'RIFF') and data[8:12] == b'WEBP':
        return '.webp'
    if data[4:8] == b'ftyp' and b'avif' in data[:32]:
        return '.avif'
    if data.startswith(b'BM'):
        return '.bmp'
    raise ValueError('Image response is not a supported raster image (possibly an access challenge)')


def download_image(url, article_url):
    host = (urlsplit(url).hostname or '').lower()
    allowed = ('csdnimg.cn', 'csdn.net', 'githubusercontent.com', 'github.com')
    if not any(host == suffix or host.endswith('.' + suffix) for suffix in allowed):
        raise ValueError('Image host needs review: ' + host)
    stem = hashlib.sha256(url.encode()).hexdigest()[:24]
    for path in IMAGES.glob(stem + '.*'):
        if path.stat().st_size:
            return path.name
    for attempt in range(3):
        try:
            request = Request(url, headers={'User-Agent': 'Mozilla/5.0', 'Referer': article_url})
            with urlopen(request, timeout=30) as response:
                data = response.read(32 * 1024 * 1024 + 1)
            if len(data) > 32 * 1024 * 1024:
                raise ValueError('Image exceeds 32 MiB')
            ext = image_extension(data)
            path = IMAGES / (stem + ext)
            temporary = path.with_suffix(ext + '.part')
            temporary.write_bytes(data)
            temporary.replace(path)
            return path.name
        except Exception:
            if attempt == 2:
                raise
            time.sleep(attempt + 1)


def clean_html(source, article_url, images, base='/blog/'):
    tree = Tree()
    tree.feed(source)
    def render(node):
        if isinstance(node, str):
            return html.escape(node)
        tag, attrs = node.tag, node.attrs
        if is_interface_node(node):
            return ''
        if tag == 'img':
            url = image_url(node, article_url)
            if not url:
                # CSDN includes transparent lazy-loading duplicates after real images.
                if attrs.get('src', '').startswith('data:'):
                    return ''
                return '<p class="csdn-missing-image">原文缺失图片：' + html.escape(attrs.get('alt') or '未命名图片') + '</p>'
            local = images[url]
            return '<img src="../../public/images/csdn/' + html.escape(local, quote=True) + '" alt="' + html.escape(attrs.get('alt', ''), quote=True) + '" loading="lazy">'
        if tag == 'pre':
            code = next(descendants(node, 'code'), node)
            language = re.search(r'(?:language-|lang-)([\w+-]+)', code.attrs.get('class', ''))
            css = ' class="language-' + language.group(1) + '"' if language else ''
            code_text = html.escape(text_of(code)).replace('\r', '&#13;').replace('\n', '&#10;')
            return '<pre><code' + css + '>' + code_text + '</code></pre>\n'
        body = ''.join(render(c) for c in node.children)
        if tag not in ALLOWED:
            return body
        clean_attrs = {k: v for k, v in attrs.items() if k in ATTRS and v is not None}
        if tag == 'a':
            if attrs.get('name') and not clean_attrs.get('id'):
                clean_attrs['id'] = attrs['name']
            href = urljoin(article_url, attrs['href']) if attrs.get('href') else ''
            if href.startswith(('https://', 'http://')):
                # Keep the existing Go URL; other migrated articles use their CSDN IDs.
                match = re.search(r'blog\.csdn\.net/m0_46335449/article/details/(\d+)', href)
                if match and match.group(1) in POST_MAP:
                    href = base + ('tech/go-basics.html' if match.group(1) == '148147918' else 'tech/csdn/' + match.group(1) + '.html') + ('#' + urlsplit(href).fragment if urlsplit(href).fragment else '')
                clean_attrs['href'] = href
        attr_string = ''.join(' ' + k + '="' + html.escape(v, quote=True) + '"' for k, v in clean_attrs.items())
        return '<' + tag + attr_string + '>' + ('' if tag in VOID else body + '</' + tag + '>')
    # A blank line ends Markdown's raw HTML block. Code line breaks are encoded
    # above, and empty layout lines are collapsed here. Keep headings on their
    # own lines so VitePress's local-search heading matcher stays bounded.
    body = render(tree.root)
    body = re.sub(r'(<h[1-6]\b)', r'\n\1', body)
    body = re.sub(r'(</h[1-6]>)', r'\1\n', body)
    return re.sub(r'(?:\r?\n[ \t]*){2,}', '\n', body).strip()


def category(post):
    values = [str(value).strip() for value in post.get('categories', []) if str(value).strip()]
    if values:
        return str(values[0]).strip()
    title = post['title']
    if re.search('考研|上岸|403', title):
        return '考研经历'
    if re.search('计专|计学|软专|软学|数据结构|链表|堆栈|排序|树|图.*总结', title):
        return '吉大数据结构复习'
    if '计算机网络' in title:
        return '吉大计算机网络复试'
    if '操作系统' in title:
        return '吉大操作系统复试'
    if '分布' in title:
        return '分布式与人工智能考试复习'
    if re.search('redis', title, re.I):
        return 'Redis'
    if re.search('python|pytorch|numpy|机器学习', title, re.I):
        return 'Python机器学习入门'
    if re.search('java|collection|stream|泛型|面向对象|枚举|IO流|Utils', title, re.I):
        return 'JavaSE'
    return '工程工具与算法'


def process_capture(data):
    post_id = data['id']
    update_status(post_id, state='downloading', title=data['title'])
    try:
        tree = Tree()
        tree.feed(data['html'])
        nodes = list(article_images(tree.root))
        urls = list(dict.fromkeys(image_url(n, data['url']) for n in nodes if image_url(n, data['url'])))
        missing = [n.attrs.get('alt') or '未命名图片' for n in nodes if not image_url(n, data['url']) and not n.attrs.get('src', '').startswith('data:')]
        image_map, failures = {}, []
        for url in urls:
            try:
                image_map[url] = download_image(url, data['url'])
            except Exception as error:
                failures.append({'url': url, 'error': str(error)})
        if failures:
            update_status(post_id, state='images_failed', image_count=len(urls), saved_images=len(image_map), failures=failures)
            return
        body = clean_html(data['html'], data['url'], image_map)
        title = data['title']
        group = category(data)
        if post_id == '148147918' and (ROOT / 'docs/tech/go-basics.md').exists():
            # Preserve the corrected article that is already online.
            path = ROOT / 'docs/tech/go-basics.md'
        else:
            path = DOCS / (post_id + '.md')
            front = ['---', 'title: ' + json.dumps(title, ensure_ascii=False), 'customTag: ' + json.dumps('tech>' + group, ensure_ascii=False), 'source: ' + json.dumps(data['url']), 'date: ' + json.dumps(data.get('date', '')), '---', '', '# ' + html.escape(title), '', '> 原文：[CSDN · Phil_jida](' + data['url'] + ')', '', '<div v-pre class="csdn-article">', body, '</div>', '', '---', '', '本文由作者的 CSDN 博客迁移，保留原文内容及 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可声明。', '']
            path.write_text('\n'.join(front), encoding='utf8')
        update_status(post_id, state='complete', image_count=len(urls), saved_images=len(image_map), path=str(path.relative_to(ROOT)), category=group, missing_source_images=missing, failures=[])
        print('Saved:', post_id, title, '(' + str(len(urls)) + ' images)', flush=True)
    except Exception as error:
        update_status(post_id, state='failed', error=str(error))
        print('Failed:', post_id, str(error), flush=True)


def finalize():
    incomplete = [p['id'] for p in POSTS if STATUS.get(p['id'], {}).get('state') != 'complete']
    if incomplete:
        raise ValueError('Cannot finalize: ' + str(len(incomplete)) + ' incomplete articles')
    sidebar_path = ROOT / '.vitepress/sidebar.config.json'
    sidebar = json.loads(sidebar_path.read_text())
    groups = {}
    for post in POSTS:
        state = STATUS[post['id']]
        group = 'Go' if post['id'] == '148147918' else state['category']
        link = '/tech/go-basics.md' if post['id'] == '148147918' else '/tech/csdn/' + post['id'] + '.md'
        title = 'Go 语言基础' if post['id'] == '148147918' else state['title']
        groups.setdefault(group, []).append({'text': title, 'link': link})
    existing = []
    for group in sidebar.get('/tech/', []):
        remaining = [i for i in group.get('items', []) if i.get('link') != '/tech/go-basics.md' and not i.get('link', '').startswith('/tech/csdn/')]
        if remaining:
            existing.append(dict(group, items=remaining))
    sidebar['/tech/'] = existing + [{'text': group, 'collapsed': True, 'items': items} for group, items in groups.items()]
    sidebar_path.write_text(json.dumps(sidebar, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
    lines = ['---', 'title: CSDN 博客归档', '---', '', '# CSDN 博客归档', '', '共 116 篇文章，按分类及原列表顺序整理。可获取的配图已保存到本站；原文缺失的图片保留了位置说明。', '']
    for group, items in groups.items():
        lines.extend(['## ' + group, ''])
        for item in items:
            label = item['text'].replace('[', '\\[').replace(']', '\\]').replace('|', '\\|')
            lines.append('- [' + label + '](' + item['link'] + ')')
        lines.append('')
    (DOCS / 'index.md').write_text('\n'.join(lines), encoding='utf8')
    missing = [{'id': post['id'], 'title': post['title'], 'source': 'https://blog.csdn.net/m0_46335449/article/details/' + post['id'], 'images': STATUS[post['id']]['missing_source_images']} for post in POSTS if STATUS[post['id']].get('missing_source_images')]
    report = {'article_count': len(POSTS), 'downloaded_image_references': sum(s.get('image_count', 0) for s in STATUS.values()), 'missing_source_image_count': sum(len(item['images']) for item in missing), 'missing_source_images': missing}
    atomic_json(ROOT / 'scripts/csdn-migration-report.json', report)
    tech = ROOT / 'docs/tech/index.md'
    content = tech.read_text()
    if './csdn/' not in content:
        tech.write_text(content + '\n## 博客归档\n\n- [CSDN 全部文章（116 篇）](./csdn/)\n', encoding='utf8')


def make_handler(port):
    class Handler(BaseHTTPRequestHandler):
        def respond(self, body, status=200, mime='text/html; charset=utf-8'):
            self.send_response(status)
            self.send_header('Content-Type', mime)
            self.send_header('Cache-Control', 'no-store')
            self.end_headers()
            self.wfile.write(body.encode())

        def do_GET(self):
            if self.path == '/status':
                with LOCK:
                    status = dict(STATUS)
                return self.respond(json.dumps(status, ensure_ascii=False), mime='application/json')
            if self.path == '/manifest':
                return self.respond(json.dumps(POSTS, ensure_ascii=False), mime='application/json')
            if self.path != '/' + TOKEN:
                return self.respond('Not found', 404)
            complete = sum(s.get('state') == 'complete' for s in STATUS.values())
            payload = '<!doctype html><meta charset="utf-8"><title>CSDN migration</title><h1>CSDN migration</h1><p>Completed ' + str(complete) + ' / 116</p><form method="post" action="/' + TOKEN + '"><label for="payload">Article capture JSON</label><textarea id="payload" name="payload"></textarea><button name="action" value="capture">Save article</button><button name="action" value="finalize">Finish archive</button></form>'
            self.respond(payload)

        def do_POST(self):
            if self.path != '/' + TOKEN or self.headers.get('Origin', 'http://127.0.0.1:' + str(port)) != 'http://127.0.0.1:' + str(port):
                return self.respond('Forbidden', 403)
            try:
                length = int(self.headers.get('Content-Length', 0))
                if not 0 < length <= 16 * 1024 * 1024:
                    raise ValueError('Invalid capture size')
                form = parse_qs(self.rfile.read(length).decode())
                if form.get('action') == ['finalize']:
                    finalize()
                    message = 'Archive finalized. Ready for build verification.'
                else:
                    data = json.loads(form['payload'][0])
                    post_id = str(data['id'])
                    if post_id not in POST_MAP or data.get('url') != 'https://blog.csdn.net/m0_46335449/article/details/' + post_id:
                        raise ValueError('Article not in verified manifest')
                    if not isinstance(data.get('html'), str) or not data['html'].strip():
                        raise ValueError('Article body is empty')
                    data['title'] = POST_MAP[post_id]['title']
                    atomic_json(CACHE / (post_id + '.json'), data)
                    update_status(post_id, state='queued', title=data['title'])
                    POOL.submit(process_capture, data)
                    message = 'Captured ' + post_id
                self.respond('<!doctype html><meta charset="utf-8"><title>Saved</title><p>' + html.escape(message) + '</p><a href="/' + TOKEN + '">Next article</a>')
            except Exception as error:
                self.respond(html.escape(str(error)), 400)
    return Handler


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=8766)
    parser.add_argument('--retry', action='store_true', help='Retry cached incomplete captures before accepting new ones')
    args = parser.parse_args()
    for directory in (CACHE, DOCS, IMAGES):
        directory.mkdir(parents=True, exist_ok=True)
    status_file = CACHE / 'status.json'
    if status_file.exists():
        STATUS.update(json.loads(status_file.read_text()))
    if args.retry:
        for path in CACHE.glob('*.json'):
            if path.stem in POST_MAP and STATUS.get(path.stem, {}).get('state') != 'complete':
                POOL.submit(process_capture, json.loads(path.read_text()))
    server = ThreadingHTTPServer(('127.0.0.1', args.port), make_handler(args.port))
    print('CSDN migration receiver is ready. Keep this terminal open.', flush=True)
    print('http://127.0.0.1:' + str(args.port) + '/' + TOKEN, flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('\nStopping receiver; waiting for current image downloads.', flush=True)
    finally:
        server.server_close()
        POOL.shutdown(wait=True)


if __name__ == '__main__':
    main()
