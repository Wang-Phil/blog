#!/usr/bin/env python3
"""Check migrated article coverage, image files and sidebar destinations offline."""
import json
from html.parser import HTMLParser
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
POSTS = json.loads((ROOT / 'scripts/csdn-articles.json').read_text())
REPORT = json.loads((ROOT / 'scripts/csdn-migration-report.json').read_text())


class Images(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sources = []
        self.missing = 0

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == 'img':
            self.sources.append(attributes.get('src', ''))
        if 'csdn-missing-image' in attributes.get('class', '').split():
            self.missing += 1


def main():
    assert len(POSTS) == len({post['id'] for post in POSTS}) == 116
    image_files, missing, image_occurrences = set(), 0, 0
    for post in POSTS:
        article = ROOT / ('docs/tech/go-basics.md' if post['id'] == '148147918' else 'docs/tech/csdn/' + post['id'] + '.md')
        content = article.read_text(encoding='utf8')
        assert content.startswith('---\n'), str(article)
        assert 'https://blog.csdn.net/m0_46335449/article/details/' + post['id'] in content, str(article)
        assert '[truncated]' not in content, str(article)
        if post['id'] == '148147918':
            continue
        assert '<div v-pre class="csdn-article">' in content, str(article)
        raw_html = content.split('<div v-pre class="csdn-article">', 1)[1].rsplit('</div>', 1)[0]
        assert not re.search(r'\n[ \t]*\n', raw_html), 'Blank line splits the raw HTML block: ' + str(article)
        assert not re.search(r'<(?:script|iframe|button)\b|\son\w+=', content, re.I), str(article)
        parser = Images()
        parser.feed(content)
        missing += parser.missing
        image_occurrences += len(parser.sources)
        for source in parser.sources:
            assert source.startswith('../../public/images/csdn/'), (str(article), source)
            path = (article.parent / source).resolve()
            assert path.is_file() and path.stat().st_size, (str(article), source)
            image_files.add(path)
    sidebar = json.loads((ROOT / '.vitepress/sidebar.config.json').read_text())
    links = [item['link'] for group in sidebar['/tech/'] for item in group['items']]
    for post in POSTS:
        expected = '/tech/go-basics.md' if post['id'] == '148147918' else '/tech/csdn/' + post['id'] + '.md'
        assert links.count(expected) == 1, expected
    for link in links:
        assert (ROOT / 'docs' / link.lstrip('/')).is_file(), link
    assert missing == REPORT['missing_source_image_count'], (missing, REPORT)
    print('Verified: 116 articles, ' + str(len(image_files)) + ' local image files, ' + str(image_occurrences) + ' image placements.')
    print('Original CSDN pages lack source URLs for ' + str(missing) + ' images; placeholders are preserved.')


if __name__ == '__main__':
    main()
