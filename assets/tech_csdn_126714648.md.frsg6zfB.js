import{_ as e,o as t,c as a,a2 as i}from"./chunks/framework.DZ4hGonn.js";const L=JSON.parse('{"title":"数据结构线性表基本操作","description":"","frontmatter":{"title":"数据结构线性表基本操作","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/126714648","date":"2022-09-05 22:51:17"},"headers":[],"relativePath":"tech/csdn/126714648.md","filePath":"tech/csdn/126714648.md","lastUpdated":1797005230000}'),l={name:"tech/csdn/126714648.md"};function r(d,n,c,s,h,o){return t(),a("div",null,[...n[0]||(n[0]=[i(`<h1 id="数据结构线性表基本操作" tabindex="-1">数据结构线性表基本操作 <a class="header-anchor" href="#数据结构线性表基本操作" aria-label="Permalink to &quot;数据结构线性表基本操作&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/126714648" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p></p><div class="toc"><h4><a id="t0"></a>数据结构线性表操作</h4><ul><li><a href="/blog/tech/csdn/126714648.html#_2">线性表的基本操作</a></li><li><ul><li><a href="/blog/tech/csdn/126714648.html#_3">库函数应用以及结构申明</a></li><li><a href="/blog/tech/csdn/126714648.html#_48">初始化</a></li><li><a href="/blog/tech/csdn/126714648.html#_61">求表长</a></li><li><a href="/blog/tech/csdn/126714648.html#_71">按值查找</a></li><li><a href="/blog/tech/csdn/126714648.html#_84">按位查找</a></li><li><a href="/blog/tech/csdn/126714648.html#_98">插入元素</a></li><li><a href="/blog/tech/csdn/126714648.html#_119">删除元素</a></li><li><a href="/blog/tech/csdn/126714648.html#_136">输出线性表</a></li><li><a href="/blog/tech/csdn/126714648.html#_148">判断是否为空</a></li><li><a href="/blog/tech/csdn/126714648.html#_162">销毁线性表</a></li></ul></li></ul></div><p></p><h2><a id="t1"></a><a id="_2"></a>线性表的基本操作</h2><h3><a id="t2"></a><a id="_3"></a>库函数应用以及结构申明</h3><pre><code class="language-cpp">#include&lt;stdio.h&gt;
#include&lt;stdlib.h&gt;
#define MaxSize 50
#define InitSize 10

//静态表示数组，无法动态申请内存
typedef struct 
{
   int data[MaxSize]; //主要包括数组以及表长
   int length;
}SqList;
/*

// 可以动态申请内存的表示方法
typedef struct 
{
    int *data;              //采用指针方式定义
    int maxSize;            //为了区分MaxSize,这里写成小写
    int length;
}SeqList;

void InitList(SeqList &amp;L){
    //用malloc申请连续的地址空间
    L.data = (int *)malloc(Sizeof(int)*InitSize);
    L.length = 0;
    L.maxSize = InitSize;
}

//增加动态数组内存
void IncreaseSize(SeqList &amp;L, int len){
    int *p = L.data;
    L.data = (int *)malloc(sizeof(int)*(L.maxSize+len));
    for(int i = 0; i &lt; L.length; i++){
        L.data[i] = p[i];       //给新申请的空间覆盖原来的值
    }
    L.maxSize =  L.maxSize+len;
    free(p);                   //释放原来的空间
}

*/
</code></pre><h3><a id="t3"></a><a id="_48"></a>初始化</h3><pre><code class="language-cpp">// 初始化线性表，表长置为0，数据元素也置为0
void InitList(SqList &amp;L){
    for(int i=0; i &lt; MaxSize; i++){
        L.data[i] = 0;
        L.length = 0;
    }
}

</code></pre><h3><a id="t4"></a><a id="_61"></a>求表长</h3><pre><code class="language-cpp">//求表长
int Length(SqList L){
    return L.length;
}

</code></pre><h3><a id="t5"></a><a id="_71"></a>按值查找</h3><pre><code class="language-cpp">//按值查找操作，根据值返回位序
int LocateElem(SqList L, int e){
    for(int i = 0; i &lt; L.length; i++){
        if （e = L.data[i]）
        return i+1;                         //找到直接返回位序，注意这里返回的是位序，不是下标
    }
    return 0;                               //未找到直接返回0
}
</code></pre><h3><a id="t6"></a><a id="_84"></a>按位查找</h3><pre><code class="language-cpp">//按位查找 获取第i个位置的元素
int GetElem(SqList L, int i){
    if(i &lt; 1 || i &gt; L.length){
        return 0;                           //下标范围不对返回0
    }
    else{
        return L.data[i-1];                 //返回该位置的值
    }
}
</code></pre><h3><a id="t7"></a><a id="_98"></a>插入元素</h3><pre><code class="language-cpp">//插入元素，在第i个位置插入元素e
bool ListInsert(SqList &amp;L, int i, int e){
    if(i &lt; 1 || i &gt; L.length+1){
        return false;                       //位置出错，返回false
    }
    if(L.length &gt;= MaxSize){
        return false;                       //当前空间已满，不能插入
    }
    for(int j = L.length; j &gt;= i; j--){     //将第i个元素以及之后的元素后移
        L.data[j] = L.data[j-1]; 
    }
    L.data[i-1] = e;
    L.length++;                             //长度加1
    return true;                            //插入成功
}

</code></pre><h3><a id="t8"></a><a id="_119"></a>删除元素</h3><pre><code class="language-cpp">//删除元素，删除表中的第i个元素，并返回给e
bool ListDelete(SqList &amp;L, int i,int &amp;e){
    if(i &lt; 1 || i &gt; L.length+1){
        return false;                       //位置出错，返回false
    }
    e = L.data[i-1];                
    for(int j = i; j &lt; L.length; j++){  //将第i个元素以及之后的元素前移
        L.data[j-1] = L.data[j]; 
    }
    L.length--;                             //长度减1
    return true;                            //插入成功
}
</code></pre><h3><a id="t9"></a><a id="_136"></a>输出线性表</h3><pre><code class="language-cpp">//输出线性表
void PrintList(SqList L){
    for(int i = 0; i &lt; L.length; i++){
        printf(&quot;线性表第%d个元素为%d\\n&quot;,i+1,L.data[i]);
    }
}

</code></pre><h3><a id="t10"></a><a id="_148"></a>判断是否为空</h3><pre><code class="language-cpp">//判读是否为空
bool Empty(SqList L){
    if(L.length == 0){
        return true;
    }
    else{
        return false;
    }
}
</code></pre><h3><a id="t11"></a><a id="_162"></a>销毁线性表</h3><pre><code class="language-cpp">//销毁线性表
bool DestoryList(SqList &amp;L){
    free(L.data);
    L.length = 0;
    return true;
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const g=e(l,[["render",r]]);export{L as __pageData,g as default};
