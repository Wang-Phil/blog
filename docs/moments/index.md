---
title: 随想
sidebar: false
aside: false
---

<script setup>
import { ref, computed, onMounted } from 'vue'
import { withBase } from 'vitepress'
const base = withBase('/moments-data/')
const posts = ref([]), term = ref(''), state = ref('正在加载…')
const visible = computed(() => posts.value.filter(p => [p.title,p.text,...p.tags].join(' ').toLowerCase().includes(term.value.trim().toLowerCase())))
const date = id => new Date(Number(id.slice(0,13))).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',hour12:false,dateStyle:'long',timeStyle:'short'})
onMounted(async () => {
  try {
    const r = await fetch(base+'index.json',{cache:'no-store'})
    if(!r.ok) throw Error()
    posts.value = await r.json()
    state.value = posts.value.length ? '没有匹配的随想' : '还没有随想。'
  } catch {state.value='加载失败，请刷新重试。'}
})
</script>

# 随想

<section class="journal">
  <input v-model="term" type="search" placeholder="搜索随想或标签" aria-label="搜索随想或标签">
  <p v-if="!visible.length">{{ state }}</p>
  <article v-for="p in visible" :key="p.id">
    <time>{{ date(p.id) }}</time>
    <h3 v-if="p.title">{{ p.title }}</h3>
    <p>{{ p.text }}</p>
    <div class="photos">
      <a v-for="img in p.photos" :key="img" :href="base+img" target="_blank" rel="noopener"><img :src="base+img" loading="lazy" alt="查看随想配图"></a>
    </div>
    <button v-for="t in p.tags" :key="t" @click="term=term===t?'':t">#{{ t }}</button>
  </article>
</section>

<style scoped>
.journal{margin:24px 0;overflow-wrap:anywhere}
.journal input{width:100%;padding:12px 16px;background:var(--vp-c-bg-soft);border-radius:12px}
.journal article{border-bottom:1px solid var(--vp-c-divider);padding:32px 0}
.journal time{font-size:13px;color:var(--vp-c-text-2)}
.journal p{white-space:pre-wrap;line-height:1.9}
.journal h3{margin-top:12px}
.journal button{color:var(--vp-c-brand-1);margin:12px 16px 0 0}
.photos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.photos a:only-child{grid-column:span 3;max-width:480px}
.photos img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px}
.photos a:only-child img{aspect-ratio:auto}
</style>
