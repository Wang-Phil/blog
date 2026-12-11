import{_ as n,o as e,c as r,a2 as p}from"./chunks/framework.DZ4hGonn.js";const x=JSON.parse('{"title":"13 计学","description":"","frontmatter":{"title":"13 计学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127504774","date":"2022-10-24 23:43:45"},"headers":[],"relativePath":"tech/csdn/127504774.md","filePath":"tech/csdn/127504774.md","lastUpdated":1797005230000}'),o={name:"tech/csdn/127504774.md"};function a(l,t,s,i,g,c){return e(),r("div",null,[...t[0]||(t[0]=[p(`<h1 id="_13-计学" tabindex="-1">13 计学 <a class="header-anchor" href="#_13-计学" aria-label="Permalink to &quot;13 计学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127504774" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>第一题算法题</h4><p>1、设多项式f(x)=a1xc1+a2xc2+…<br>      g(x)=b1xt1+b2xt2+…<br> 且并非按照x的方幂递增有序。试给出算法，判定是否有：g(x)=f’(x)。并给出算法的时间复杂度。注：f’(x)表示函数f(x)的导数。设多项式中结点的结构定义为|coef|exp|next|，其中coef表示x的系数，exp表示x的幂，next是指向下一项的指针。</p><p><strong>思路：</strong></p><ol><li>对链表按照方幂进行排序</li><li>进行比较，如果fx的前几项方幂都为0，不用比较，移动指针</li><li>当fx的方幂不为0时，两个指针一起一定，判断exp与coef是否满足导数的关系</li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct node{
	int coef;		//系数 
	int exp;		//方幂 
	struct node *next;
}*list;

/* 1、首先对两个链表按照x的方幂对其进行递增排序。
	2、然后依次比较是否符合导数的条件 
*/

//1、排序算法 ，对head的单链表进行递增排序 
list Sort(list head){
	struct node *newhead = (struct node *)malloc(sizeof(struct node));			//新建头结点
	newhead -&gt; next = NULL; 
	node *pre  = newhead, *p = head;
	while(p != NULL){
		node *temp = p-&gt;next;			//保存p的后继
		while(pre-&gt;next != NULL &amp;&amp; pre-&gt;next-&gt;exp &lt; p-&gt;exp)		//找到p插入的位置，这里是next，需要找到大于p的前一个节点，所以用next 
			pre = pre-&gt;next; 
			
		//插入 
		p-&gt;next = pre-&gt;next;
		pre-&gt;next = p;
		
		//再次比较
		p = temp;
		pre = newhead; 
	} 
	return newhead;
} 

//2、比较是否为导数算法
bool isequal(list f, list g){
	node *p = Sort(f), *q = Sort(g);     //首先对两个链表的方幂进行排序 
	
	while(p-&gt;exp == 0) p = p-&gt;next; 		//如果fx第一项为常数，导数为0，不用进行比较
	while(p != NULL &amp;&amp; q != NULL){
		if(p-&gt;exp -1 != q-&gt;exp || p-&gt;exp*p-&gt;coef != q-&gt;coef){	//系数不对或者方幂不对 
			return false;
		}
		p = p-&gt;next;		//继续往下比较 
		q = q-&gt;next; 
	} 
	if(p == NULL &amp;&amp; q == NULL){		//同时结束 
		return true;
	} 	
	return false;				//项不同，则说明不为gx不为fx的导数 
} 
</code></pre><h4><a id="t1"></a><a id="_63"></a>第二题算法题</h4><p>2.二叉查找树中结点结构由下述3个域构成。<br> key:给出结点数据项之值；<br> left:给出本结点的左子结点地址；<br> right:给出本结点的右子结点地址。<br> 设key域为正整数。<br> 该二叉树根结点地址为root。<br> (1)编写算法，找出该二叉树先根序列的最后一个结点，要求不使用递归，不使用栈。<br> (2)编写算法，将key域之值大于等于给定值x的结点全部删除。</p><p><strong>第一小问思路：</strong></p><p>最右下节点为最后一个遍历的节点。先遍历右子树，再遍历左子树，如果左右子树为空，便是最后一个遍历到的节点</p><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct tnode{
	int val;
	struct tnode *left, *right;
}*tree; 

//思路：最右下节点为最后遍历到的节点，如果有右孩子则遍历右孩子，无右孩子才遍历左孩子 
struct tnode* PreOrderLast(tree root){
	if(root == NULL) return NULL;
	tnode *p = root;
	while(1){
		if(p-&gt;right != NULL){		//先遍历右子树 
			p  = p-&gt;right;
		}
		else if(p-&gt;left != NULL){	//右子树为空时才遍历左子树 
			p = p-&gt;left;
		}
		else{						//左右子树为空，说明为叶子结点，为先序最后一个节点 
			break;
		}
	} 
	return p;
}
</code></pre><p><strong>第二小问思路</strong></p><ol><li>采用中序的反向遍历算法，从最大的数往较小的数进行比较。</li><li>如果当前节点值大于x<br> 如果是左子树为空<br> （1）为根节点，直接返回null并释放节点（全部节点都大于x）<br> （2）不为根节点，出栈，将其父节点的右指针置为空，然后对其父节点进行比较<br> 如果左子树非空<br> （1）为根节点，则根节点转换为左子树，然后释放节点，并继续遍历根节点<br> （2）不为根节点，出栈，将其父节点的右指针指向当前节点的左子树，然后释放当前节点，并继续遍历当前的父节点</li><li>如果当前节点值小于x，直接结束，因为每次比较都是比较整棵树最大的值，最大的值已经比x小，便无须继续比较了</li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">/* 思路

1、采用反向的非递归中序遍历算法
访问结点值大于x，直接删除该节点，同时需要保持二叉排序树的性质
如果被删除节点无左孩子，右孩子节点必定大于x，直接删除
如果被删除节点有左孩子，则需要修改被删除节点的父节点的右指针指向p的左孩子 

*/ 
 
struct tnode *DeleteBST(tree root, int x){
	tree stack[maxsize];
	int top = -1;
	struct tnode *p = root, *q = NULL; 			//p为工作指针，q为p的父节点
	while(p != NULL &amp;&amp; top != -1){
		if(p != NULL){
			stack[++top] = p;
			p = p-&gt;right;					//反向遍历 
		}
		else{
			p = stack[top--];
			if(p-&gt;val &gt;= x){
				if(p-&gt;left == NULL){
					if(p ==root){			//如果p节点为根节点，释放p并返回null 
						root = NULL;
						free(p);
						return NULL;
					}
					else{
						free(p);			//不是根节点，直接删除，然后其父节点的右子树置为空 
						p = stack[top--];
						p = p-&gt;right;
					} 
				}
				else{
					if(p == root){			//如果是根节点，需要对其左子树进行判断 
						root = p-&gt;left;
						free(p);
						p = root;
					}
					else{					//如果左子树不为空，则需要对其左子树进行判断 
						q = stack[top--];
						q-&gt;right = p-&gt;left;		//其父指针要指向p节点的左孩子 
						free(p);
						p = q;					//然后对其父节点进行判断 
					}
				}
			}
			else{							//如果遇见了小于x的节点，直接结束
				top = -1;
				p = NULL;
			}
		} 
	}
	return root; 
} 


//递归算法（不是很懂）
struct tnode *trimBST(tree root, int x){
	if(root == NULL) return NULL;
	if(root-&gt;val &gt;= x) return trimBST(root-&gt;left, x);
	root-&gt;right = trimBST(root-&gt;right, x);
	return root;
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const f=n(o,[["render",a]]);export{x as __pageData,f as default};
