import{_ as n,o as e,c as r,a2 as s}from"./chunks/framework.DZ4hGonn.js";const a="/blog/assets/1339c5802694c4bfe685fea5.Bh8GHr1b.png",u=JSON.parse('{"title":"16 计学","description":"","frontmatter":{"title":"16 计学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127437337","date":"2022-10-20 23:37:59"},"headers":[],"relativePath":"tech/csdn/127437337.md","filePath":"tech/csdn/127437337.md","lastUpdated":1797005230000}'),o={name:"tech/csdn/127437337.md"};function i(c,t,l,p,d,f){return e(),r("div",null,[...t[0]||(t[0]=[s(`<h1 id="_16-计学" tabindex="-1">16 计学 <a class="header-anchor" href="#_16-计学" aria-label="Permalink to &quot;16 计学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127437337" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>算法题第一题</h4><p>1、带头结点单链表，节点为data和link，给出头指针list。设计高效算法，查出链表中倒数第k个位置上的节点，查找成功，输出data域的值返回1，否则返回0</p><p>**思路：**王道原题，双指针应用，一个指针先走k步，然后两个一起走，当第一个节点走到了最后，那么第二个节点所指的节点就是倒数第k个元素<br><strong>代码：</strong></p><pre><code class="language-cpp">//算法思路：双指针，一个指针先走k步，走完 k步后第二个指针开始走，当第一个指针走到头的时候，第二个指针就是倒数第k个数
typedef struct node{
	int data;
	struct node *link;
}*list;

int findk(list list, int k){
	struct node *first = list,  *second = list;
	int i = 0;
	
	while(i &lt; k &amp;&amp; first-&gt;link != NULL){		//第一个指针先走k步 
		first = first-&gt;link; 
		i++;
	}
	
	if(i &lt; k){									//整个链表长度小于k，直接返回0 
		return 0;
	}
	else{
		while(first != NULL){					//第一个指针走到头，第二个指针就是倒数第k个数 
			first = first-&gt;link;
			second = second-&gt;link;
		}
		printf(&quot;%d&quot;, second-&gt;data);
		return 1; 
	} 
} 
</code></pre><h4><a id="t1"></a><a id="_35"></a>算法题第二题</h4><p>2、.一颗以r为根的二叉树可以用以下规则表示成一个由0,1,2组成的字符序列，称之为”二叉树序列S”：<br> S=0，如果r没有子结点<br> S=1S1，如果r有一个子结点，S1为其子树的二叉树序列<br> S=2S1S2，如果r有两个子结点，S1和S2分别表示其两个子树的二叉树序列。<br> 例如，下图所示的二叉树可以用二叉树序列S=21200110来表示。<br><img src="`+a+`" alt="在这里插入图片描述" loading="lazy"><br> 对于任意给定的二叉树序列S，试编写非递归算法构造序列S对应的一颗二叉树。</p><p><strong>思路</strong><br> 非递归的先序遍历（深度优先的非递归实现），根据S的值创建左右子树，然后将节点入栈，继续创建其孩子的左右子树<br><strong>代码：</strong></p><pre><code class="language-cpp">
typedef struct tnode{
	int val;
	struct tnode *left, *right; 
}*tree;

tree Create(int A[], int n){
	if(n == 0) return 0;
	struct tnode *root = (struct tnode *)malloc(sizeof(struct tnode));
	tnode *p = root;
	tree stack[maxsize];
	int top = -1, i = 0;
	
	while(p != NULL || top != -1){
		if(p != NULL){
			if(A[i] == 0){		//一直创建p节点的左右孩子，直到p为空 
				p-&gt;left = NULL;
				p-&gt;right = NULL;
			}
			else if(A[i] == 1){
				struct tnode *temp = (struct tnode *)malloc(sizeof(struct tnode));
				p-&gt;left = temp;
				p-&gt;right = NULL;
			}
			else{
				struct tnode *temp1 = (struct tnode *)malloc(sizeof(struct tnode));
				struct tnode *temp2 = (struct tnode *)malloc(sizeof(struct tnode));
				p-&gt;left = temp1;
				p-&gt;right = temp2;
			}
			stack[++top] = p;		//入栈并访问左孩子 
			p = p-&gt;left;
			i++;
		}
		else{
			p = stack[top--];			//当前p为空时，说明其根节点已经被访问过，现在访问其右子树节点 
			p = p-&gt;right;
		}
	} 
	return root;
	
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const _=n(o,[["render",i]]);export{u as __pageData,_ as default};
