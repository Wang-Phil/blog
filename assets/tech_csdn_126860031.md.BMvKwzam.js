import{_ as n,o as p,c as t,a2 as a}from"./chunks/framework.DZ4hGonn.js";const g=JSON.parse('{"title":"二叉树以及二叉排序树的基本操作代码","description":"","frontmatter":{"title":"二叉树以及二叉排序树的基本操作代码","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/126860031","date":"2022-09-14 20:59:36"},"headers":[],"relativePath":"tech/csdn/126860031.md","filePath":"tech/csdn/126860031.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/126860031.md"};function d(i,e,c,l,s,h){return p(),t("div",null,[...e[0]||(e[0]=[a(`<h1 id="二叉树以及二叉排序树的基本操作代码" tabindex="-1">二叉树以及二叉排序树的基本操作代码 <a class="header-anchor" href="#二叉树以及二叉排序树的基本操作代码" aria-label="Permalink to &quot;二叉树以及二叉排序树的基本操作代码&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/126860031" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>二叉树的遍历操作代码</h3><h4><a id="t1"></a><a id="_2"></a>文件申明</h4><p>主要包括数据域和左右指针</p><pre><code class="language-cpp">#include&lt;iostream&gt;
#include&lt;string.h&gt;
#include&lt;stack&gt;
#include&lt;queue&gt;
using namespace std;
#define ElemType int

typedef struct BiTNode{
    ElemType data;                      //数据域   
    struct BiTNode  *lchild;
    struct BiTNode  *rchild;     //左右孩子指针
}BiTNode, *BiTree;
</code></pre><h4><a id="t2"></a><a id="visit_19"></a>visit函数</h4><pre><code class="language-cpp">void visit(BiTree T){
    printf(&quot;%d&quot;,T-&gt;data);

}
</code></pre><h4><a id="t3"></a><a id="_27"></a>二叉树的递归代码实现</h4><h5><a id="_28"></a>先序遍历</h5><pre><code class="language-cpp">//先序遍历
void PreOrder(BiTree T){
    if(T!=NULL){                    //序是指根节点在什么时候被访问
        visit(T);                   //先访问根节点，然后再访问左右子树
        PreOrder(T-&gt;lchild);
        PreOrder(T-&gt;rchild);
    }
}
</code></pre><h5><a id="_40"></a>中序遍历</h5><pre><code class="language-cpp">//中序遍历
void InOrder(BiTree T){
    if(T!=NULL){
        InOrder(T-&gt;lchild);       //先访问左子树，然后访问根节点，最后访问右子树
        visit(T);
        InOrder(T-&gt;rchild);
    }
}

</code></pre><h5><a id="_53"></a>后续遍历</h5><pre><code class="language-cpp">//后序遍历
void PostOrder(BiTree T){
    if(T!=NULL){
        PostOrder(T-&gt;lchild);      //先访问左子树，然后访问右子树，最后访问根节点
        PostOrder(T-&gt;rchild);
        visit(T);
    }
}
</code></pre><h4><a id="t4"></a><a id="_66"></a>二叉树遍历的非递归代码实现</h4><h5><a id="_67"></a>先序遍历</h5><p>第一种思路，采用深度优先遍历的方式</p><pre><code class="language-cpp">//前序非递归遍历
//不断访问左孩子，如果左孩子已经访问完，则说明已经到叶子节点
//然后取叶子节点的根节点，访问其右孩子，然后再循环判断其右孩子的子树是否有左孩子
//如果为空就不断出栈，然后输出
void PreOrder_2(BiTree T){              //深度优先遍历实现
    stack&lt;BiTree&gt; Stack;
    BiTree p = T;
    while(p || Stack.empty()){
        if(p){
            visit(p);                   //如果p节点非空，访问当前节点，并入栈
            Stack.push(p);
            p = p-&gt;lchild;              //一直访问，直到左孩子为空
        }
        else{
            p = Stack.top();            //如果为空，则出栈，然后直接转向根节点的右孩子，因为左孩子和根节点都已经访问完
            Stack.pop();
            p = p-&gt;rchild;
        }
    }
}
</code></pre><p>第二种方式，类似于层次遍历</p><pre><code class="language-cpp">void PreOrder_3(BiTree T){              //广度优先遍历实现
    stack&lt;BiTree&gt; stack;
    BiTree p = T;
    stack.push(p);
    while(p){                           //右孩子先入栈，然后左孩子后入栈
        p = stack.top();                //取栈顶元素
        visit(p);
        stack.pop();
        if(p -&gt;rchild != NULL)
            stack.push(p-&gt;rchild);
        if(p -&gt;lchild != NULL)
            stack.push(p-&gt;lchild);
    }
}
</code></pre><h5><a id="_110"></a>中序遍历</h5><pre><code class="language-cpp">//中序非递归遍历
//一直访问左孩子直到根节点
//出栈，然后访问栈顶元素，如果有右孩子就继续访问右孩子的左子树，没有右孩子就继续出栈遍历
void InOrder_2(BiTree T){
    stack&lt;BiTree&gt; Stack;
    BiTree p = T;
    while(p || Stack.empty()){
        if(p){
            Stack.push(p);              //如果p节点非空，访问当前节点，并入栈
            p = p-&gt;lchild;              //一直访问，直到左孩子为空
        }
        else{
            p = Stack.top();            //这里先输出叶子节点，也就是左孩子节点
            Stack.pop();
            visit(p);
            p = p-&gt;rchild;          
        }
    }
}
</code></pre><h5><a id="_133"></a>后序遍历</h5><p>第一种思路：采用辅助指针方式</p><pre><code class="language-cpp">//后序非递归遍历
//加入一个辅助指针判断是否是第一次访问
//整体思路如下：首先不断访问其左孩子节点，当访问到叶子节点时，需要判断栈顶元素右孩子节点是否被访问过，
//如果没有被访问过，则继续访问右子节点，如果访问过，则输出该根节点，然后并记录目前访问的节点
void PostOrder_2(BiTree T){
    stack&lt;BiTree&gt; Stack;
    BiTree p = T;
    BiTree r = NULL;
    while(p || Stack.empty()){
        if(p){
            Stack.push(p);              //如果p节点非空，访问当前节点，并入栈
            p = p-&gt;lchild;              //一直访问，直到左孩子为空
        }
        else{
            p = Stack.top();            //取出栈顶元素判断是否被访问过
            if(p-&gt;rchild &amp;&amp; p-&gt;rchild != r){    //未被访问过,则对其右子树进行访问
                p = p-&gt;rchild;
            }
            else{                       //已经访问过，则进行输出
                Stack.pop();            //将根节点弹出
                visit(p);
                r = p;                  //下次遍历的时候如果是其右子树，那么刚好已经访问过了，直接进行输出
                p = NULL;              //节点访问完后，重置p指针
            }
        }
    }
}
</code></pre><p>和第一种一样，添加一个标志位，作用类似于第一个的指针</p><pre><code class="language-cpp">typedef struct BiTNode{
    ElemType data;                      //数据域   
    struct BiTNode  *lchild;
    struct BiTNode  *rchild;     //左右孩子指针
    int flag;
}BiTNode, *BiTree;

//和2思路一致，在树的结构体中增加一个标志位，用于判断其右子树是否被访问过
void PostOrder_3(BiTree T){
    stack&lt;BiTree&gt; Stack;
    BiTree p = T;
    BiTree r = NULL;
    while(p || Stack.empty()){
        if(p){
            Stack.push(p);              //如果p节点非空，访问当前节点，并入栈
            p = p-&gt;lchild;              //一直访问，直到左孩子为空
        }
        else{
            p = Stack.top();            //取出栈顶元素判断是否被访问过
            if(p-&gt;rchild &amp;&amp; T-&gt;flag == 0){    //未被访问过,则对其右子树进行访问
                p = p-&gt;rchild;
                p-&gt;flag = 1;
            }
            else{                       //已经访问过，则进行输出
                Stack.pop();            //将根节点弹出
                visit(p);
            }
        }
    }
}
</code></pre><p>第三种实现方式，修改先序遍历，（左右根）—&gt;(右左根）<br> 然后用另外一个栈保存，遍历完之后再输出就得到（右左根）</p><pre><code class="language-cpp">//先对其进行先序遍历，不过需要修改一下访问次序，先访问其右子树后在访问左子树
//然后在访问的时候加入另外一个栈中，这样得到的序列为根右左，最后对其进行出栈，得到左右根
void PostOrder_4(BiTree T){              
    stack&lt;BiTree&gt; stack1;
    stack&lt;BiTree&gt; stack2;
    BiTree p = T;
    stack1.push(p);
    while(p){                           //右孩子先入栈，然后左孩子后入栈
        p = stack1.top();                //取栈顶元素
        visit(p);
        stack2.push(p);                 //将遍历得到的序列加入第二个栈中
        stack1.pop();
        if(p -&gt;rchild != NULL)
            stack1.push(p-&gt;lchild);
        if(p -&gt;lchild != NULL)
            stack1.push(p-&gt;rchild);
    }
    while(stack2.empty()){              //再出栈
        visit(stack2.top());
        stack2.pop();
    }
}
</code></pre><h4><a id="t5"></a><a id="_227"></a>层次遍历</h4><p>需要采用辅助队列方式实现</p><pre><code class="language-cpp">//层次遍历
//需要一个辅助队列实现，首先访问根节点，入队
//出队，访问其左右子树，并将其入队,再次访问队头
void LeverOrder(BiTree T){
    queue&lt;BiTree&gt; Treeqe;           //树队列
    BiTree p;
    Treeqe.push(T);                 //根节点入队
    while(T){
        p = Treeqe.front();
        visit(p);                   //访问出队节点
        Treeqe.pop();
        if(p-&gt;lchild){              //左子树不为空，访问左子树
            Treeqe.push(p-&gt;lchild);
        }
        if(p-&gt;rchild){              //右子树不为空，访问右子树
            Treeqe.push(p-&gt;rchild);
        }
    }
}
</code></pre><h3><a id="t6"></a><a id="_251"></a>中序二叉排序树基本操作</h3><h4><a id="t7"></a><a id="_252"></a>文件申明</h4><pre><code class="language-cpp">#include&lt;iostream&gt;
using namespace std;
#define ElemType int



//线索二叉树，利用叶子结点的两个空指针找到前驱节点和后继节点

/* 增加两个标志域
ltag = 0  lchild指向结点的左孩子
ltag = 1  lchild指向结点的前驱节点

rtag = 0  rchild指向结点的右孩子
rtag = 1  rchild指向结点的后驱节点
*/

typedef struct ThreadNode{
    ElemType data;
    struct ThreadNode *lchild,*rchild;
    int ltag,rtag;
}ThreadNode,*ThreadTree;
</code></pre><h4><a id="t8"></a><a id="_278"></a>中序实现二叉排序树的线索化</h4><pre><code class="language-cpp">//中序遍历实现二叉树线索化
//pre为p的前驱节点
//在中序遍历的过程中，如果p的左指针为空，则指向pre
//如果pre的右子树为空，则指向p
void InThread(ThreadTree &amp;p, ThreadTree &amp;pre){
    if(p!=NULL){
        InThread(p-&gt;lchild,pre);  //递归，线索化左子树
        if(p-&gt;lchild == NULL){  //左子树为空，建立线索前驱
            p-&gt;lchild = pre;
            p-&gt;ltag = 1;
        }
        if(pre!=NULL  &amp;&amp; pre-&gt;rchild == NULL){      //右子树为空，建立后继线索
            pre-&gt;rchild = p;
            pre-&gt;rtag = 1;
        }
        pre = p;
        InThread(p-&gt;rchild,pre);   //递归，线索化右子树
    }
}

void CreateInThread(ThreadTree T){
    ThreadTree pre = NULL;
    if(T != NULL){
        InThread(T,pre);
        pre-&gt;rchild = NULL;
        pre-&gt;rtag = 1;
    }
}
</code></pre><h4><a id="t9"></a><a id="_310"></a>求中序线索二叉树下的第一个节点</h4><pre><code class="language-cpp">//求中序线索二叉树下的第一个节点
ThreadNode *FirstNode(ThreadNode *p){       
    if(p-&gt;rtag == 0) p = p-&gt;lchild;     //最左下节点
    return p;
}

</code></pre><h4><a id="t10"></a><a id="p_320"></a>求中序线索二叉树结点p在中序序列下的后继</h4><pre><code class="language-cpp">//求中序线索二叉树结点p在中序序列下的后继
ThreadNode *NextNode(ThreadNode *p){
    //如果右子树不为空，则下一个节点就是右子树的最左下节点
    if(p-&gt;rtag == 0) return FirstNode(p-&gt;rchild);
    //如果为空，直接返回线索后继
    else{
        return p-&gt;rchild;
    }
}

</code></pre><h4><a id="t11"></a><a id="_335"></a>求中序线索二叉树最后一个节点</h4><pre><code class="language-cpp">//求中序线索二叉树最后一个节点
ThreadNode *LastNode(ThreadNode *p){
    //最右下节点，为最后一个节点
    if(p-&gt;rtag == 0){           //最右下节点
        p = p-&gt;rchild;
    }
    return p;
}
</code></pre><h4><a id="t12"></a><a id="p_347"></a>求中序线索二叉树的结点p的前驱</h4><pre><code class="language-cpp">//求中序线索二叉树的结点p的前驱
ThreadNode *FrontNode(ThreadNode *p){
    //如果左子树不为空，则下一个节点就是左子树的最右下节点
    if(p-&gt;lchild == 0) return LastNode(p-&gt;lchild);
    //如果为空，直接返回线索前驱
    else{
        return p-&gt;lchild;
    }
}
</code></pre><h4><a id="t13"></a><a id="_360"></a>不含头结点的中序线索二叉树的中序遍历</h4><pre><code class="language-cpp">//不含头结点的中序线索二叉树的中序遍历
void InOrder(ThreadNode *T){
    for(ThreadNode *p=FirstNode(T); p!=NULL; p = NextNode(p))
    printf(&quot;%d\\n&quot;,p-&gt;data);
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const T=n(r,[["render",d]]);export{g as __pageData,T as default};
