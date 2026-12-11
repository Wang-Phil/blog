import{_ as t,o as n,c as a,a2 as i}from"./chunks/framework.DZ4hGonn.js";const g=JSON.parse('{"title":"双链表基本操作","description":"","frontmatter":{"title":"双链表基本操作","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/126735763","date":"2022-09-06 22:51:38"},"headers":[],"relativePath":"tech/csdn/126735763.md","filePath":"tech/csdn/126735763.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/126735763.md"};function d(o,e,p,s,c,l){return n(),a("div",null,[...e[0]||(e[0]=[i(`<h1 id="双链表基本操作" tabindex="-1">双链表基本操作 <a class="header-anchor" href="#双链表基本操作" aria-label="Permalink to &quot;双链表基本操作&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/126735763" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>结构体申明</h3><pre><code class="language-cpp">#include&lt;stdio.h&gt;
#include&lt;stdlib.h&gt;


//数据结构定义，LNode一般是指单个节点，LinkList指的是所有节点
typedef struct DNode{
    int data;
    struct DNode *prior, *next;      //前驱和后驱指针
}DNode, *DLinkList;
</code></pre><h3><a id="t1"></a><a id="_13"></a>按值查找</h3><pre><code class="language-cpp">//按序号查找结点值
DNode *GetDElem(DLinkList &amp;L, int i){
    int j = 1;
    DNode *p = L-&gt;next;                     //这里是带头结点的链表表示方法
    if(i == 0) return L;                    //i=0，返回头结点  
    if(i &lt; 1) return NULL;                  //i不在取值范围，返回NULL
    while(p &amp;&amp; j &lt; i){                      //保证p不为空，且未到所找的第i个节点
        p = p-&gt;next;
        j++;
    }
    return p;
}
</code></pre><h3><a id="t2"></a><a id="_29"></a>插入与删除与单链表不同，按值查找，按位查找操作基本相同。所以这里只写插入与删除</h3><h3><a id="t3"></a><a id="_30"></a>插入</h3><pre><code class="language-cpp">//双链表的插入操作,在第i个节点里面插入
void InsertDNode(DLinkList &amp;L,int i,int value){
    DNode *p = GetDElem(L,i-1);
    DNode *q = (DNode *)malloc(sizeof(DNode));
    q-&gt;data = value;
    p-&gt;next-&gt;prior = q;                 //先进行prior指针的修改
    q-&gt;prior = p;
    q-&gt;next = p-&gt;next;
    p-&gt;next = q;

}
</code></pre><h3><a id="t4"></a><a id="_45"></a>删除</h3><pre><code class="language-cpp">//删除指定节点，删除p后面的节点
void DeletePointedDNode(DLinkList &amp;p){
    DNode *q = p-&gt;next;                 
    p-&gt;next = q-&gt;next;
    q-&gt;next-&gt;prior = p;                  
    free(q);
}

</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const h=t(r,[["render",d]]);export{g as __pageData,h as default};
