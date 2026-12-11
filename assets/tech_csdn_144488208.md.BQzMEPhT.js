import{_ as e,o as a,c as s,a2 as l}from"./chunks/framework.DZ4hGonn.js";const h=JSON.parse('{"title":"Utils 的一些总结","description":"","frontmatter":{"title":"Utils 的一些总结","customTag":"tech>Java集合","source":"https://blog.csdn.net/m0_46335449/article/details/144488208","date":"2026-11-15 12:05:44"},"headers":[],"relativePath":"tech/csdn/144488208.md","filePath":"tech/csdn/144488208.md","lastUpdated":1797005230000}'),n={name:"tech/csdn/144488208.md"};function i(c,t,o,r,d,p){return a(),s("div",null,[...t[0]||(t[0]=[l(`<h1 id="utils-的一些总结" tabindex="-1">Utils 的一些总结 <a class="header-anchor" href="#utils-的一些总结" aria-label="Permalink to &quot;Utils 的一些总结&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/144488208" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="Utils__0"></a>Utils 的一些总结</h2><blockquote><p>在实际生产中，很少用等于号，一些判空的操作，也需要总结一下。</p></blockquote><h3><a id="1_4"></a>1.判空</h3><p>集合判空,先判断是否为null，然后再判断是否为空。</p><pre><code class="language-java">//传入对象
Objects.isNull();
Objects.nonNull();

//传入的是集合
CollectionUtils.isEmpty();
CollectionUtils.isNotEmpty();

//传入的是对象
ObjectUtils.isEmpty();
ObjectUtils.isNotEmpty();

//传入的是字符串
StringUtils.isEmpty();
StringUtils.isNotEmpty();

</code></pre><h3><a id="2__27"></a>2. 判断是否相等</h3><pre><code class="language-java">//传入Object就行
Objects.equals();
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const m=e(n,[["render",i]]);export{h as __pageData,m as default};
