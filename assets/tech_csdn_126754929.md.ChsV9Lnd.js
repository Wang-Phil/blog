import{_ as n,o as a,c as t,a2 as r}from"./chunks/framework.DZ4hGonn.js";const h=JSON.parse('{"title":"堆栈队列基本操作","description":"","frontmatter":{"title":"堆栈队列基本操作","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/126754929","date":"2022-09-07 22:14:14"},"headers":[],"relativePath":"tech/csdn/126754929.md","filePath":"tech/csdn/126754929.md","lastUpdated":1797005230000}'),d={name:"tech/csdn/126754929.md"};function i(o,e,c,p,s,l){return a(),t("div",null,[...e[0]||(e[0]=[r(`<h1 id="堆栈队列基本操作" tabindex="-1">堆栈队列基本操作 <a class="header-anchor" href="#堆栈队列基本操作" aria-label="Permalink to &quot;堆栈队列基本操作&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/126754929" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>顺序栈基本操作</h3><h4><a id="t1"></a><a id="_1"></a>文件声明</h4><pre><code class="language-cpp">#include&lt;stdio.h&gt;
#include&lt;stdlib.h&gt;

#define MaxSize 50

//顺序栈定义
typedef struct{
    int data[MaxSize];  //存放栈中元素
    int top;            //栈顶指针
} SqStack;

//链栈定义
typedef struct Linknode{
    int data;
    struct Linknode *next;
}*LiStack;

</code></pre><h4><a id="t2"></a><a id="_22"></a>栈的初始化</h4><pre><code class="language-cpp">//栈的初始化
void InitStack(SqStack &amp;S){
    S.top =  -1;        //初始化栈顶指针
}
</code></pre><h4><a id="t3"></a><a id="_31"></a>判断栈是否为空</h4><pre><code class="language-cpp">//判断栈是否为空
bool StackEmpty(SqStack S){
    if(S.top == -1){
        return true;    //栈为空返回true
    }
    else return false;  //栈非空，返回false
}
</code></pre><h4><a id="t4"></a><a id="_42"></a>进栈</h4><pre><code class="language-cpp">//进栈
bool Push(SqStack &amp;S, int x){
    if(S.top = MaxSize - 1){
        return true;
    }
    else{
        S.data[++S.top] = x;    //指针+1，然后进栈
    }
}

</code></pre><h4><a id="t5"></a><a id="_56"></a>出栈</h4><pre><code class="language-cpp">bool Pop(SqStack &amp;S, int &amp;x){
    if(S.top == -1){
        return false;
    }
    else{
        x = S.data[S.top--];    //出栈后，指针减1
        return true;
    }
}
</code></pre><h4><a id="t6"></a><a id="_69"></a>读栈顶元素</h4><pre><code class="language-cpp">//读栈顶元素
bool GetTop(SqStack S, int &amp;x){
    if(S.top == -1){
        return false;
    }
    else{
        x = S.data[S.top];
    }
}
</code></pre><h3><a id="t7"></a><a id="_82"></a>循环队列基本操作</h3><h4><a id="t8"></a><a id="_83"></a>前面文件声明</h4><pre><code class="language-cpp">#include&lt;stdio.h&gt;
#include&lt;stdlib.h&gt;

#define MaxSize 50
//队列的顺序存储
typedef struct 
{
    int data[MaxSize];      //存放队列元素
    //队头指针允许删除，队尾指针允许插入
    int front, rear;        //队头指针和队尾指针
}SeQueue;

</code></pre><h4><a id="t9"></a><a id="_99"></a>判断队空，队满</h4><pre><code class="language-cpp">//顺序队列容易出现假溢出的情况，所以采用循环队列
/*循环队列区分队列满还是空

    1、牺牲一个存储单元
    2、结构体中增加一个数据元素size，存储队列中元素个数
    3、类型中，增加tag，tag=0，为空。若因删除导致队头和队尾相同，则为队空，若因插入导致队头与队尾相同，则为队蛮
*/

</code></pre><h4><a id="t10"></a><a id="_111"></a>初始化</h4><pre><code class="language-cpp">//初始化
void InitQueue(SeQueue &amp;Q){
    Q.rear = Q.front = 0;
}
</code></pre><h4><a id="t11"></a><a id="_119"></a>判断队是否为空</h4><pre><code class="language-cpp">//判队空
bool isEmpty(SeQueue Q){
    if(Q.rear == Q.front) return true;
    else return false;
}

</code></pre><h4><a id="t12"></a><a id="_129"></a>入队</h4><pre><code class="language-cpp">//入队
bool EnQueue(SeQueue &amp;Q, int x){
    //队满报错
    if((Q.rear+1)%MaxSize == Q.front){
        return false;
    }
    Q.data[Q.rear] = x;
    //队尾指针加1取模
    Q.rear = (Q.rear+1)%MaxSize;
    return true;
}
</code></pre><h4><a id="t13"></a><a id="_144"></a>出队</h4><pre><code class="language-cpp">//出队
bool Deqeue(SeQueue &amp;Q,int &amp;x){
    if(Q.rear == Q.front)  return false;
    x = Q.data[Q.front];
    Q.front = (Q.front+1)%MaxSize;
    return true;
}
</code></pre><h3><a id="t14"></a><a id="_155"></a>链栈基本操作</h3><h4><a id="t15"></a><a id="_156"></a>前面文件声明</h4><pre><code class="language-cpp">#include&lt;stdio.h&gt;
#include&lt;stdlib.h&gt;

#define MaxSize 50

//队列的链式存储，采用带头结点
typedef struct LinkNode{
    int data;
    struct LinkNode *next;
}LinkNode;
typedef struct{
    LinkNode *front,*rear;      //存放队列的队头和队尾
}LinkQueue;

</code></pre><h4><a id="t16"></a><a id="_175"></a>链队的初始化</h4><pre><code class="language-cpp">//链的初始化
void InitQueue(LinkQueue &amp;Q){
    Q.front=Q.rear=(LinkNode *)malloc(sizeof(LinkNode));        //建立头结点
    Q.front-&gt;next = NULL;                                       //初始为空
}
</code></pre><h4><a id="t17"></a><a id="_184"></a>判断队是否为空</h4><pre><code class="language-cpp">//判队空
bool IsEmpty(LinkQueue Q){
    if(Q.front == Q.rear) return true;
    else return false;
}
</code></pre><h4><a id="t18"></a><a id="_194"></a>入队</h4><pre><code class="language-cpp">//入队
void EnQueue(LinkQueue &amp;Q, int x){
    LinkNode *s = (LinkNode *)malloc(sizeof(LinkNode));
    //把节点插到队尾，然后移动队尾到s
    s-&gt;data = x;
    s -&gt; next = Q.rear-&gt;next;
    Q.rear -&gt; next = s;
    Q.rear = s;
}

</code></pre><h4><a id="t19"></a><a id="_208"></a>出队</h4><pre><code class="language-cpp">//出队
bool DeQueue(LinkQueue &amp;Q, int &amp;x){
    if(Q.front == Q.rear)  return false;        //如果队为空，报错
    //这里采用带头结点的链表，所以需要找到下一个节点，才是带值节点
    LinkNode *p = Q.front-&gt;next;
    x = p-&gt;data;
    Q.front -&gt;next = p-&gt;next;
    if(Q.rear == p){
        Q.rear = Q.front;      //如果原始队列中，只有一个元素，删除后变为空
    }
    free(p);
    return true;

}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const f=n(d,[["render",i]]);export{h as __pageData,f as default};
