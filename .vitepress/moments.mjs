import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'

export function buildMoments(root) {
  const src = resolve(root, 'moments')
  const out = resolve(root, 'docs/public/moments-data')
  mkdirSync(out, {recursive:true})
  const keep = new Set()
  const posts = (existsSync(src) ? readdirSync(src) : [])
    .filter(name => /^\d{13}-[a-f0-9-]{36}\.md$/.test(name)).sort().reverse().map(name => {
      const file = readFileSync(resolve(src,name))
      const id = name.slice(0,-3)
      const sha = createHash('sha1').update('blob '+file.length+'\0').update(file).digest('hex')
      const [header, ...lines] = file.toString().split('\n')
      const {title,tags,count} = JSON.parse(header.slice(5,-4))
      const photos = lines.splice(lines.length-count, count).map((line,i) => {
        const photo = id+'-'+sha+'-'+i+'.jpg'
        keep.add(photo)
        writeFileSync(resolve(out,photo), Buffer.from(line.match(/^!\[.*?\]\(data:image\/jpeg;base64,([\w+/=]+)\)$/)[1], 'base64'))
        return photo
      })
      return {id,sha,title,tags,photos,text:lines.join('\n').trim()}
    })
  for (const name of readdirSync(out)) {
    if (/^\d{13}-[a-f0-9-]{36}-[a-f0-9]{40}-\d.jpg$/.test(name) && !keep.has(name)) rmSync(resolve(out,name))
  }
  writeFileSync(resolve(out,'index.json'), JSON.stringify(posts))
}
