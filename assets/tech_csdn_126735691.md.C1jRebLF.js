import{_ as t,o as n,c as a,a2 as i}from"./chunks/framework.DZ4hGonn.js";const g=JSON.parse('{"title":"链表基本操作","description":"","frontmatter":{"title":"链表基本操作","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/126735691","date":"2022-09-06 22:49:03"},"headers":[],"relativePath":"tech/csdn/126735691.md","filePath":"tech/csdn/126735691.md","lastUpdated":1797005230000}'),d={name:"tech/csdn/126735691.md"};function s(o,e,p,L,r,c){return n(),a("div",null,[...e[0]||(e[0]=[i(`<h1 id="链表基本操作" tabindex="-1">链表基本操作 <a class="header-anchor" href="#链表基本操作" aria-label="Permalink to &quot;链表基本操作&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/126735691" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>结构体申明</h3><pre><code class="language-cpp">#include&lt;stdio.h&gt;
#include&lt;stdlib.h&gt;


//数据结构定义，LNode一般是指单个节点，LinkList指的是所有节点
typedef struct LNode{
    int data;
    struct LNode *next;
}LNode, *LinkList;
</code></pre><h3><a id="t1"></a><a id="_13"></a>头插法建立单链表</h3><pre><code class="language-cpp">//采用头插法建立单链表，逆向建立单链表
LinkList List_HeadInsert(LinkList &amp;L){
    LNode *s;                               //s节点存放需要插入的节点
    int x;                                  
    L = (LinkList)malloc(sizeof(LNode));    //初始化头结点
    L-&gt;next = NULL;
    scanf(&quot;%d&quot;,&amp;x);
    while(x!=9999){                         //输入9999代表结束
        s = (LNode *)malloc(sizeof(LNode)); //创建新的节点(指针节点)
        s -&gt; data = x;                      //插入新的节点
        s -&gt; next = L -&gt; next;
        L -&gt; next = s;
        scanf(&quot;%d&quot;,&amp;x);                     //再次循环获取需要插入节点的值     
    }
    return L;
}
</code></pre><h3><a id="t2"></a><a id="_33"></a>尾插法建立单链表</h3><pre><code class="language-cpp">//采用尾插法建立单链表，正向建立单链表
LinkList List_TailInsert(LinkList &amp;L){
    LNode *s,*r = L;
    int x;
    L = (LinkList)malloc(sizeof(LNode));    //初始化头结点
    L-&gt;next = NULL;
    scanf(&quot;%d&quot;,&amp;x);
    while(x!=9999){                         //输入9999代表结束
        s = (LNode *)malloc(sizeof(LNode)); //创建新的节点(指针节点)
        s -&gt; data = x;                      //插入新的节点
        r  = s;                      
        r = s;                              //r指向s，再次回到链表尾端
        scanf(&quot;%d&quot;,&amp;x);                     //再次循环获取需要插入节点的值     
    }
    r -&gt; next = NULL;
    return L;
}
</code></pre><h3><a id="t3"></a><a id="_54"></a>按序号查找元素</h3><pre><code class="language-cpp">//按序号查找结点值
LNode *GetElem(LinkList L, int i){
    int j = 1;
    LNode *p = L-&gt;next;                     //这里是带头结点的链表表示方法
    if(i == 0) return L;                    //i=0，返回头结点  
    if(i &lt; 1) return NULL;                  //i不在取值范围，返回NULL
    while(p &amp;&amp; j &lt; i){                      //保证p不为空，且未到所找的第i个节点
        p = p-&gt;next;
        j++;
    }
    return p;
}

</code></pre><h3><a id="t4"></a><a id="_71"></a>按值查找</h3><pre><code class="language-cpp">//按值查找
LNode *LocateElem(LinkList L, int value){
    LNode *p = L-&gt;next;
    while(p &amp;&amp; p -&gt; data != value){        //从第一个节点查找data域为e的节点
        p = p-&gt;next;            
    }
    return p;               
}

</code></pre><h3><a id="t5"></a><a id="i_84"></a>插入单链表第i个位置</h3><pre><code class="language-cpp">//插入单链表第i个位置节点
void InsertLNode(LinkList &amp;L,int i,int value){
    LNode *s = (LNode *)malloc(sizeof(LNode));  //创建新的节点(指针节点)
    LNode *p = GetElem(L,i-1);
    s -&gt; data = value;                          //插入新的节点
    s -&gt;next = p-&gt;next;
    p -&gt;next = s;
}
</code></pre><h3><a id="t6"></a><a id="_96"></a>前插操作</h3><pre><code class="language-cpp">//前插操作，交换数据域即可
void FrontInsertLNode(LinkList &amp;L,int i,int value){
    LNode *s = (LNode *)malloc(sizeof(LNode));  //创建新的节点(指针节点)
    LNode *p = GetElem(L,i-1);
    s -&gt; data = value;                          //插入新的节点
    s -&gt;next = p-&gt;next;
    p -&gt;next = s;
    //交换数据域
    int temp = s-&gt;data;
    s-&gt;data = p-&gt;data;
    p-&gt;data = s-&gt;data;
}
</code></pre><h3><a id="t7"></a><a id="i_112"></a>删除第i个节点</h3><pre><code class="language-cpp">//删除第i个节点
void DeleteILNode(LinkList &amp;L, int i){
    LNode *p = GetElem(L, i-1);
    LNode *q = p-&gt;next;
    p -&gt; next = q-&gt;next;
    free(q);
}
</code></pre><h3><a id="t8"></a><a id="_123"></a>删除指定节点</h3><pre><code class="language-cpp">//删除指定节点，时间复杂度为O(1)
void DeletePointedLNode(LinkList &amp;p){
    LNode *q = p-&gt;next;                 //直接将后一个节点值赋给前一个节点
    p-&gt;data = q-&gt;data;
    p-&gt;next = q-&gt;next;                  //然后删除后一个节点即可
    free(q);
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const u=t(d,[["render",s]]);export{g as __pageData,u as default};
