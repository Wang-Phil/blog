import{_ as n,o as e,c as r,a2 as o}from"./chunks/framework.DZ4hGonn.js";const d=JSON.parse('{"title":"树大总结（王道+红皮书）","description":"","frontmatter":{"title":"树大总结（王道+红皮书）","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/128167020","date":"2022-12-20 22:01:52"},"headers":[],"relativePath":"tech/csdn/128167020.md","filePath":"tech/csdn/128167020.md","lastUpdated":1797005230000}'),i={name:"tech/csdn/128167020.md"};function a(l,t,p,g,s,h){return e(),r("div",null,[...t[0]||(t[0]=[o(`<h1 id="树大总结-王道-红皮书" tabindex="-1">树大总结（王道+红皮书） <a class="header-anchor" href="#树大总结-王道-红皮书" aria-label="Permalink to &quot;树大总结（王道+红皮书）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/128167020" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p></p><div class="toc"><h4><a id="t0"></a>文章目录</h4><ul><li><a href="/blog/tech/csdn/128167020.html#_1">树算法总结（红皮书+王道）</a></li><li><ul><li><a href="/blog/tech/csdn/128167020.html#_3">遍历算法</a></li><li><ul><li><a href="/blog/tech/csdn/128167020.html#_5">先序遍历</a></li><li><ul><li><a href="/blog/tech/csdn/128167020.html#1_x_60">应用1 删除以x为根的子树，不包含节点本身（从上往下找）</a></li><li><a href="/blog/tech/csdn/128167020.html#2__T1T2_91">应用2 判断二叉树是否相似，相似是指T1,T2都是空的二叉树或者都只有一个节点（从上往下比较）</a></li><li><a href="/blog/tech/csdn/128167020.html#3__09_109">应用3 判断二叉树是否对称（自上而下判断）</a></li><li><a href="/blog/tech/csdn/128167020.html#4___131">应用4 判断二叉树是否存在平衡节点（自上而下判断）</a></li><li><a href="/blog/tech/csdn/128167020.html#5___154">应用5 利用二叉树序列构造树（题目所给的条件就是自上而下构建）</a></li></ul></li><li><a href="/blog/tech/csdn/128167020.html#_203">中序遍历</a></li><li><ul><li><a href="/blog/tech/csdn/128167020.html#1__238">应用1 给定的表达式树，转化为等价的中缀表达式输出</a></li></ul></li><li><a href="/blog/tech/csdn/128167020.html#_260">后序遍历</a></li><li><ul><li><a href="/blog/tech/csdn/128167020.html#1__334">应用1 计算双分支节点个数（从下往上找）</a></li><li><a href="/blog/tech/csdn/128167020.html#2___352">应用2 交换所有左右子树 （从下往上交换）</a></li><li><a href="/blog/tech/csdn/128167020.html#3___370">应用3 利用中序和先序序列构建二叉树,二叉树节点值各不相同 （从下往上建立）</a></li><li><a href="/blog/tech/csdn/128167020.html#4_x_401">应用4 查找节点值x的祖先节点</a></li><li><a href="/blog/tech/csdn/128167020.html#5_pq_437">应用5 查找节点p和q的公共祖先</a></li><li><ul><li><a href="/blog/tech/csdn/128167020.html#_439">递归实现</a></li><li><a href="/blog/tech/csdn/128167020.html#_465">非递归实现</a></li></ul></li><li><a href="/blog/tech/csdn/128167020.html#6_head_513">应用6 将二叉树的叶节点从左往右连成一个单链表，表头指针为head，链接是用叶节点的右指针域存放单链表指针</a></li><li><a href="/blog/tech/csdn/128167020.html#7__t_539">应用7 一个根为t的节点，后序遍历找到这颗树的最后一个节点</a></li></ul></li><li><a href="/blog/tech/csdn/128167020.html#_559">层次遍历</a></li><li><ul><li><a href="/blog/tech/csdn/128167020.html#_561">基础算法</a></li><li><a href="/blog/tech/csdn/128167020.html#1__582">应用1 从下而上，从左而右的层次遍历</a></li><li><a href="/blog/tech/csdn/128167020.html#2__619">应用2 层次遍历判断是否是完全二叉树</a></li><li><a href="/blog/tech/csdn/128167020.html#3__650">应用3 层次遍历求树的宽度</a></li><li><a href="/blog/tech/csdn/128167020.html#4__672">应用4 统计二叉树各层独生叶节点（既是叶节点又无兄弟节点的数目）</a></li></ul></li></ul></li><li><a href="/blog/tech/csdn/128167020.html#_733">求树高</a></li><li><ul><li><a href="/blog/tech/csdn/128167020.html#_735">递归求树高</a></li><li><a href="/blog/tech/csdn/128167020.html#_748">非递归求树高</a></li><li><a href="/blog/tech/csdn/128167020.html#1__776">应用1 判断是否是平衡二叉树</a></li></ul></li><li><a href="/blog/tech/csdn/128167020.html#_797">二叉查找树</a></li><li><ul><li><a href="/blog/tech/csdn/128167020.html#1__799">应用1 判断一棵树是否为二叉查找树</a></li><li><a href="/blog/tech/csdn/128167020.html#2__827">应用2 编写算法实现删除二叉查找数中的指定节点</a></li><li><a href="/blog/tech/csdn/128167020.html#3___876">应用3 二叉查找树，关键字均不同，编写非递归算法，按**递减次序**打印所有左子树非空，右子树为空的节点的关键字</a></li><li><a href="/blog/tech/csdn/128167020.html#4_knk1logn_904">应用4 求二叉树第k小元素，关键字（n&gt;=k&gt;=1），要求时间复杂度不超过logn</a></li><li><a href="/blog/tech/csdn/128167020.html#2pre_956">2、一个满二叉树中所有节点均不同，已知先序遍历pre，求后序遍历</a></li><li><a href="/blog/tech/csdn/128167020.html#3L1n_R1n_n_LiRii0uv_982">3、假定用两个一维数组L[1:n] 和R[1:n] 作为有n个节点二叉树的存储结构 L[i]和R[i]分别表示节点i的左孩子和右孩子，0表示为空，试写一个算法表示u是否为节点v的子孙</a></li></ul></li></ul></li></ul></div><p></p><h2><a id="t1"></a><a id="_1"></a>树算法总结（红皮书+王道）</h2><h3><a id="t2"></a><a id="_3"></a>遍历算法</h3><h4><a id="t3"></a><a id="_5"></a>先序遍历</h4><p>从上往下找，也适用于一些算法</p><p><strong>递归算法：</strong></p><pre><code class="language-c">void PreOrder(tree root){
	if(root!=NULL){
		printf(&quot;%d &quot;,root-&gt;data);
		PreOrder(root-&gt;left);
		PreOrder(root-&gt;right);
	}
} 
</code></pre><p><strong>非递归算法1：</strong>（类似于深度的非递归）</p><pre><code class="language-c">void PreOrder_2(tree root){
	tree stack[maxsize];
	int top = -1;
	tree p = root;
	
	while(p || top != -1){
		if(p){
			printf(&quot;%d &quot;, p-&gt;data);		//一直遍历左子树
			stack[++top] =  p;
			p = p-&gt;left;	
		}
		else{							//左子树不存在遍历右子树
			p = stack[top--];
			p = p-&gt;right;
		}
	}
} 
</code></pre><p><strong>非递归算法2:</strong>(类似于层次的非递归)</p><pre><code class="language-c">void PreOrder_3(tree root){	
	tree stack[maxsize];
	int top = -1;
	tree p = root;
	stack[++top] = p;
	while(p || top != -1){
		p = stack[top--];
		printf(&quot;%d &quot;, p-&gt;data);			
		if(p-&gt;right) stack[++top] = p-&gt;right;		//先访问右子树，入栈，出栈的顺序就是左子树、然后右子树 
		if(p-&gt;left)  stack[++top] = p-&gt;left;
	}
}
</code></pre><h5><a id="1_x_60"></a>应用1 删除以x为根的子树，不包含节点本身（从上往下找）</h5><p><strong>思路：</strong> 从上往下找，找到节点值为x的，然后删除其左右子树</p><p><strong>代码：</strong></p><pre><code class="language-c">void Release(tree root){//释放以root为根的所有节点 
	if(root){
		Release(root-&gt;left);
		Release(root-&gt;right);
		free(root);
	}
} 

void Del_X(tree root, int x){//先序递归遍历 
	if(root == NULL) return;
	if(root-&gt;data == x){
			Release(root-&gt;left);			//删除其节点的子树 
			Release(root-&gt;right);
			root-&gt;left = NULL;			//不要忘了加后面的指针为空 
			root-&gt;right = NULL;
			return;
		}
	else{
		Del_X(root-&gt;left,x);
		Del_X(root-&gt;right,x);
	}	
}
</code></pre><h5><a id="2__T1T2_91"></a>应用2 判断<span class="words-blog hl-git-1">二叉树</span>是否相似，相似是指T1,T2都是空的二叉树或者都只有一个节点（从上往下比较）</h5><p><strong>思路：</strong> 利用先序遍历的递归实现，从上往下比较</p><p><strong>代码：</strong></p><pre><code class="language-c">int IsSimilar(tree t1, tree t2){
	if(t1==NULL &amp;&amp; t2 == NULL) return 1;			//都不空，相似 
	else if(t1==NULL || t2 == NULL) return 0;		//有一个为空，不相似 
	else{
		int left =  IsSimilar(t1-&gt;left,t2-&gt;left);
		int right = IsSimilar(t1-&gt;right,t2-&gt;right);
		return left &amp;&amp; right;
	}
}
</code></pre><h5><a id="3_%09_109"></a>应用3 判断二叉树是否对称（自上而下判断）</h5><p><strong>思路：利用先序遍历的递归实现，从上往下比较</strong></p><p><strong>代码：</strong></p><pre><code class="language-c">int IsSymmetry(tree t1, tree t2){
	if(t1==NULL &amp;&amp; t2 == NULL) return true;				//都为空，对称 
	else if(t1==NULL || t2==NULL) return false;			//一个为空，不对称 
	else if(t1-&gt;data != t2-&gt;data) return false;			//都不空，但是值不同，不对称
	else{												//左右节点都不为空，继续递归判断对称 
		return 	IsSymmetry(t1-&gt;left,t2-&gt;right) &amp;&amp; IsSymmetry(t1-&gt;right, t2-&gt;left);
	} 		//这里需要注意对称是指最左和最右对称，里面一层的左右子树对称，注意递归的里面的写法 
} 

int JudgeSymmetry(tree t1){
	if(t1==NULL) return 1;
	return IsSymmetry(t1-&gt;left, t1-&gt;right);
} 
</code></pre><h5><a id="4___131"></a>应用4 判断二叉树是否存在平衡节点（自上而下判断）</h5><p>若二叉树中的某个节点其左子树所有节点之和与右子树节点之和相等，称为平衡节点</p><p><strong>思路：两个递归，一个计算节点值之和，一个判断是否有平衡节点</strong></p><p><strong>代码：</strong></p><pre><code class="language-c">int ChildSum(tree root){		//计算孩子节点和 
	if(root == NULL) return 0;
	return ChildSum(root-&gt;left)+ChildSum(root-&gt;right)+root-&gt;data; 
} 
int IsHaveAVLNode(tree root){	//判断是否存在平衡节点 
	if(root==NULL) return false;		//如果为空，返回0 
	if(root-&gt;left != NULL &amp;&amp; root-&gt;right!= NULL){		//返回true的条件是，左右子树不为空且结点值相同 
		if(ChildSum(root-&gt;left) == ChildSum(root-&gt;right))
			return true; 
	}
	return IsHaveAVLNode(root-&gt;left) || IsHaveAVLNode(root-&gt;right); 
} 
</code></pre><h5><a id="5___154"></a>应用5 利用二叉树序列构造树（题目所给的条件就是自上而下构建）</h5><p>一颗以r为根的二叉树可以用以下规则表示成一个由0,1,2组成的字符序列，称之为”二叉树序列S”：<br> S=0，如果r没有子结点<br> S=1S1，如果r有一个子结点，S1为其子树的二叉树序列<br> S=2S1S2，如果r有两个子结点，S1和S2分别表示其两个子树的二叉树序列。</p><p><strong>思路：题目所给的条件就是自上而下构建</strong></p><p><strong>代码：</strong></p><pre><code class="language-c">tree PreCreateTree(int A[], int n){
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
</code></pre><h4><a id="t4"></a><a id="_203"></a>中序遍历</h4><p><strong>递归算法</strong></p><pre><code class="language-c">void InOrder(tree root){
	if(root!=NULL){
		InOrder(root-&gt;left);
		printf(&quot;%d &quot;,root-&gt;data);
		InOrder(root-&gt;right);
	}
}
</code></pre><p><strong>非递归算法</strong></p><pre><code class="language-c">void InOrder_2(tree root){
	tree stack[maxsize];
	int top = -1;
	tree p = root;
	while(p || top != -1){
		if(p){
			stack[++top] = p;					//左子树入栈，先不访问 
			p = p-&gt;left;
		}
		else{
			p = stack[top--];					//出栈后，再访问，访问完转右子树 
			printf(&quot;%d &quot;, p-&gt;data);
			p = p-&gt;right;
		}
	}
} 
</code></pre><h5><a id="1__238"></a>应用1 给定的<span class="words-blog hl-git-1">表达式</span>树，转化为等价的中缀表达式输出</h5><p><strong>思路：</strong> 中序遍历的结果就是中缀表达式，注意加括号</p><pre><code class="language-c">void BtreeToExp(tree bt, int deep){
    if(bt == NULL) return;
    else if(bt -&gt;left == NULL &amp;&amp; bt-&gt;right == NULL){
        printf(&quot;%d&quot;,bt-&gt;data);
    }
    else{
        if(deep&gt;1) printf(&quot;(&quot;);
        BtreeToExp(bt-&gt;left, deep+1);
        printf(&quot;%d&quot;,bt-&gt;data);
        BtreeToExp(bt-&gt;right,deep+1);
        if(deep&gt;1) printf(&quot;)&quot;);
    }
}
</code></pre><h4><a id="t5"></a><a id="_260"></a>后序遍历</h4><p><strong>很重要，因为它是从先访问了左右子树然后根节点往上遍历的一个典型代表，可以运用到很多方面</strong></p><p><strong>递归算法</strong></p><pre><code class="language-c">void PostOrder(tree root){
	if(root!=NULL){
		PostOrder(root-&gt;left);
		PostOrder(root-&gt;right);
		printf(&quot;%d &quot;,root-&gt;data);	
	}
} 
</code></pre><p><strong>非递归算法1</strong></p><pre><code class="language-c">void PostOrder_2(tree root){
	tree stack[maxsize];
	int top = -1;
	tree p = root,r;							//添加标志位r，判断右子树是否访问 
	
	while(p || top!=-1){
		if(p){
			stack[++top] = p;					//左子树入栈 
			p = p-&gt;left;
		}
		else{
			p = stack[top];						//先取栈顶，不出栈 
			if(p-&gt;right &amp;&amp; p-&gt;right != r){
				p = p-&gt;right;					//右子树未被访问，那先访问右子树 
			}
			else{								//访问过了，那就出栈 
				top--;
				printf(&quot;%d &quot;,p-&gt;data);			//访问 
				r = p;							//标记前一个节点 
				p = NULL;						//已经访问过，置空 
			}
		}
	}
} 
</code></pre><p><strong>非递归算法2</strong>（基于先序遍历）</p><p>思路：先序遍历：根左右 ===&gt; 先访问右子树，再访问左子树，得到 根右左 ===&gt; 入栈，再出栈，得到 左右根（后序遍历结果）</p><pre><code class="language-c">void PostOrder_3(tree root){		//先序遍历的改装，两个栈 
	tree stack1[maxsize];			//栈1用来先序遍历的非递归遍历 
	tree stack2[maxsize];			//栈2保存后序遍历的结果	
	int top1 = -1, top2 = -1;
	tree p = root;
	
	while(top1!=-1 || p){	
		if(p){
			stack1[++top1] = p;		
			stack2[++top2] = p;		
			p = p-&gt;right;			//先访问右子树
		}
		else{
			p = stack1[top1--];
			p = p-&gt;left;			//再访问左子树
		}
	}
	while(top2!=-1){
		printf(&quot;%d &quot;, stack2[top2--]-&gt;data);
	}
} 

</code></pre><h5><a id="1__334"></a>应用1 计算双分支节点个数（从下往上找）</h5><p><strong>思路：</strong> 递归遍历，如果当前节点为双分支节点，返回左子树双分支节点和右子树双分支节点个数+1，否则不加1</p><p><strong>代码：</strong></p><pre><code class="language-c">int DsonNodes(tree root){
	if(root == NULL) return 0;
	if(root-&gt;left != NULL &amp;&amp; root-&gt;right != NULL){//双分支节点
		return DsonNodes(root-&gt;left)+DsonNodes(root-&gt;right)+1;
	}
	else{//不是双分支节点
		return DsonNodes(root-&gt;left)+DsonNodes(root-&gt;right);
	}
}
</code></pre><h5><a id="2___352"></a>应用2 交换所有左右子树 （从下往上交换）</h5><p><strong>思路：</strong> 递归遍历，到下一层为根节点的时候，交换左右子树</p><p><strong>代码：</strong></p><pre><code class="language-c">void SwapTree(tree root){
	if(root){			//从下往上交换
		SwapTree(root-&gt;left);
		SwapTree(root-&gt;right);
		tree t = root-&gt;left;
		root-&gt;left = root-&gt;right;
		root-&gt;left = t;
	}
}
</code></pre><h5><a id="3___370"></a>应用3 利用中序和先序序列构建二叉树,二叉树节点值各不相同 （从下往上建立）</h5><p><strong>思路：</strong> 找到根节点位置，划分左右子树，然后递归建立左右子树，注意下标对应关系</p><p><strong>代码：</strong></p><pre><code class="language-c">tree PreInCreate(int pre[], int in[], int f1, int e1, int f2, int e2){
	//f1 e1 为先序的起始和终止位置 f2 e2 为中序的起始和终止位置 
	tree root =  (struct tnode *)malloc(sizeof(struct tnode));
	root-&gt;data = pre[f1];
	int pos=f2;
	while(in[pos] != pre[f1]) pos++;			//找到根节点位置
	int llen = pos - f2;						//左子树长度 
	int rlen = e2 - pos;						//右子树长度
	if(llen){									//左子树不为空，递归建立左子树 
		root-&gt;left = PreInCreate(pre,in,f1+1,f1+llen,f2,f2+llen-1);
	} 
	else{										//左子树为空 
		root-&gt;left = NULL;
	}
	if(rlen){									//右子树不为空，递归建立左子树 
		root-&gt;right = PreInCreate(pre,in,e1-rlen+1,e1,e2-rlen+1,e2);
	}
	else{										//右子树为空
		root-&gt;right = NULL;
	}
	return root; 								//返回结果 
}
</code></pre><h5><a id="4_x_401"></a>应用4 查找节点值x的祖先节点</h5><p><strong>思路：</strong> 后序非递归遍历查找到x节点时，栈中保存的节点就是x的祖先节点</p><p><strong>代码：</strong></p><pre><code class="language-c">void SearchAncestor(tree root, int x){
	tree stack[maxsize];
	int top = -1;
	tree p = root,r=NULL;
	while(p || top != -1){
		if(p){
			stack[++top] = p;
			p = p-&gt;left;
		}
		else{
			p = stack[top];
			if(p-&gt;right &amp;&amp; p-&gt;right != r){
				p = p-&gt;right;
			}
			else{
				if(p-&gt;data == x) break;		//找到了 
				top--;
				r = p;
				p = NULL;
			}
		}
	}
	printf(&quot;%d的祖先节点有：&quot;,x); 
	while(top!=-1){
		printf(&quot;%d &quot;, stack[top--]-&gt;data);
	} 
} 
</code></pre><h5><a id="5_pq_437"></a>应用5 查找节点p和q的公共祖先</h5><h6><a id="_439"></a>递归实现</h6><p><strong>思路：</strong></p><p>主要是多种递归情况的考虑：<br> 递归结束标志：<br> 1、如果root为空，直接返回root<br> 2、如果root为p或者q找到了其中一个节点的祖先节点，返回root</p><p>返回值：<br> 1、左右子树均不为空，说明p和q分布在root的两侧且均找到了，返回root<br> 2、左右子树其中一个为空，说明那个空的树既没有找到p，也没有找到q，所以不用继续找了，直接返回另外一个值</p><p><strong>代码：</strong></p><pre><code class="language-c">void SearchPQAncestor(tree root, tree p, tree q){
	if(!root || root == p || root == q) return root;	//为空，或找到一个都返回其本身 
	tree left = SearchPQAncestor(root-&gt;left,p,q);
	tree right = SearchPQAncestor(root-&gt;right,p,q);
	if(left == NULL) return right;						//左子树没找到，右子树继续找 
	if(right == NULL) return left;						//右子树没找到，左子树找 
	return root;			    						//左右子树都找到了，那说明肯定找到了 
} 
</code></pre><h6><a id="_465"></a>非递归实现</h6><p>思路：后序非递归遍历</p><p>代码：</p><pre><code class="language-c">tree SearchPQAncestor_2(tree root, tree p, tree q){
	tree stack1[maxsize];
	tree stack2[maxsize];
	int top1 = -1, top2 = -1;
	tree m = root,r;
	while(top1 != -1 || m){
		if(m){
			stack1[++top1] = m;
			m = m-&gt;left;
		}
		else{
			m = stack1[top1];
			if(m-&gt;right &amp;&amp; m-&gt;right != r){		//未被访问过，转为右子树，继续访问 
				m = m-&gt;right;
			}
			else{//栈中元素已经访问过，出栈
				//这个是基于p在q的左侧的前提下，有缺陷，暂时先这样了，可能找的不是最近的公共祖先节点 
				if(stack1[top1] == p){					//如果栈顶为p，那么栈中元素全部为p的祖先 
					for(int i = 0; i &lt;= top1; i++){
						stack2[i] = stack1[i];			//栈2保存p的祖先节点 
					}
					top2 = top1;
				}
				if(stack2[top1] == q){					//如果栈2中找到了q，那么栈2中全部元素为q的祖先，因为栈2是由栈1过来的，找到，那么必然有pq的公共祖先在栈中
					for(int i = top2; i &gt;= 0; i--){
						for(int j = top1; j &gt;= 0; j--){
							if(stack2[i] == stack1[j]){
								return stack2[i];
							} 
						}
					} 	
				} 
				top1--;									//继续找 
				r = m;
				m = NULL; 
			}
		}
	}	    		
} 
</code></pre><h5><a id="6_head_513"></a>应用6 将二叉树的叶节点从左往右连成一个单链表，表头指针为head，链接是用叶节点的右指针域存放单链表指针</h5><p><strong>思路：</strong> 后序递归算法改写，递归出口如果是叶子节点，接链，不是就继续遍历，最后返回head</p><p><strong>代码：</strong></p><pre><code class="language-c">tree p = NULL,head;
tree PreOrderLeafList(tree root){
	if(root-&gt;left == NULL &amp;&amp; root-&gt;right == NULL){//是叶子节点 
		if(p == NULL){		//如果是第一个节点 
			head = root;
			p = head;
		}
		else{
			p-&gt;right = root;	//尾插法 
			p = p-&gt;right;
			
		} 
	}
	PreOrderLeafList(root-&gt;left);
    PreOrderLeafList(root-&gt;right);
    return head;				//后序递归遍历实现 
} 
</code></pre><h5><a id="7__t_539"></a>应用7 一个根为t的节点，后序遍历找到这颗树的最后一个节点</h5><p><strong>思路：</strong> 后序遍历的最后一个叶子结点，就是最后一个节点</p><p><strong>代码：</strong></p><pre><code class="language-c">void FindLastNode(tree root, tree &amp;last){
	if(root){
		FindLastNode(root-&gt;left,last);
		FindLastNode(root-&gt;right,last);
		if(root-&gt;left==NULL &amp;&amp; root-&gt;right==NULL){
			last = root;
		}
	}
} 
</code></pre><h4><a id="t6"></a><a id="_559"></a>层次遍历</h4><h5><a id="_561"></a><span class="new-words-blog"> 基础算法 </span></h5><p><strong>思路：</strong> 队列，不断的出队，入队访问</p><p><strong>代码：</strong></p><pre><code class="language-c">void BFS_Tree(tree root){
	tree queue[maxsize];
	int front = -1, rear = -1;
	tree q;
	queue[++rear] = root;
	while(rear != front){
		q = queue[++front];
		printf(&quot;%d &quot;,q-&gt;data);
		if(q-&gt;left) queue[++rear] = q-&gt;left;
		if(q-&gt;right) queue[++rear] = q-&gt;right;
	}
} 
</code></pre><h5><a id="1__582"></a>应用1 从下而上，从左而右的层次遍历</h5><p>二叉树自下而上，从右往左的层次遍历算法 这个比较简单，直接层次遍历入栈，然后出栈便得到了<br> 变形 ：二叉树自下而上，自左而右的层次遍历算法</p><p><strong>思路：</strong> <strong>按层遍历</strong>，是利用两个栈，<strong>每一层的节点入栈后，然后出栈入另外一个栈2</strong>，栈2最后出栈便是最后的结果</p><p><strong>代码：</strong></p><pre><code class="language-c">void InvertLevel_2(tree root){
	tree stack1[maxsize];			//栈1保存每一层的节点 
	tree stack2[maxsize];			//栈2保存最后的结果 
	int top1 = -1, top2  = -1;
	tree queue[maxsize];			//队列用于层次遍历 
	int front = -1, rear = -1;
	
	tree p = root;
	queue[++rear] = p;
	while(rear != front){
		int n = rear - front;			//每一层的个数 
		for(int i = 0; i &lt; n; i++){		//先访问每一层的节点 
			p = queue[++front];
			stack1[++top1] = p;			//每一层的节点入栈1 
			if(p-&gt;left) queue[++rear] = p-&gt;left;
			if(p-&gt;right) queue[++rear] = p-&gt;right;
		}
		while(top1!=-1){				//栈2得到从右到左的每一层节点个数，出栈便是从左到右 
			stack2[++top2] = stack1[top1--];
		}
	}
	while(top2!=-1){
		printf(&quot;%d &quot;,stack2[top2--]-&gt;data);
	}
} 
</code></pre><h5><a id="2__619"></a>应用2 层次遍历判断是否是完全二叉树</h5><p><strong>思路：</strong> 层次遍历，无需判断左子树还是右子树是否为空，直接入队列，然后不断出队，出队元素如果是空，继续判断后序节点是否为空，出现了不为空，就不是完全二叉树</p><p><strong>代码：</strong></p><pre><code class="language-c">bool IsComlepteTree(tree root){
	tree queue[maxsize];
	int front = -1, rear = -1;
	tree p = root;
	queue[++rear] = p;
	while(rear != front){
		p = queue[++front];
		if(p){			//不为空，则将左右节点入队列 
			queue[++rear] = p-&gt;left;
			queue[++rear] = p-&gt;right;
		}
		else{			//为空，判断后序节点 
			while(rear!=front){
				p = queue[++front];
				if(p){	//存在不为空的节点，说明不是完全二叉树 
					return 0;
				}
			}	
		}
	}
	return 1; 
}
</code></pre><h5><a id="3__650"></a>应用3 层次遍历求树的宽度</h5><pre><code class="language-c">int WidthTree(tree root){//按层的层比遍历，统计每层节点个数
	tree queue[maxsize];
	int front = -1, rear = -1;
	tree p = root;
	int maxwidth = 0,width;
	queue[++rear] = p;
	while(rear != front){
		int n = rear - front;
		if(n &gt; maxwidth) maxwidth = n;
		for(int i =0; i &lt; n; i++){
			p = queue[++front];
			if(p-&gt;left) queue[++rear] = p-&gt;left;
			if(p-&gt;right) queue[++rear] = p-&gt;right;
		}
	}
	return maxwidth;
} 
</code></pre><h5><a id="4__672"></a>应用4 统计二叉树各层独生叶节点（既是叶节点又无兄弟节点的数目）</h5><p>要求：编写函数LeafBrotherInEachLevel(root)，输出以root为根的二叉树<strong>各层</strong>的独生叶节点的数目</p><p><strong>思路：</strong> 这里需要注意是输出各层的节点个数，而不只是单纯的统计。因为是各层，所以很容易想到树的<strong>层次遍历算法</strong><br> <strong>具体操作：</strong></p><ol><li>层边遍历采用<strong>每一层每一层的遍历</strong>，先统计每层的个数，然后直接一层遍历，而不是单个节点进行遍历</li><li>在判断了左孩子为空右孩子不为空的时候，还得<strong>继续判断左孩子的左孩子，与左孩子的右孩子都为空</strong>，才能确定这是一个独生叶节点</li></ol><p><strong>代码：</strong></p><pre><code class="language-c">void LeafBrotherInEachLevel(tree root){
	//层次遍历
	if(root == NULL){
		printf(&quot;0 层 0 个独生节点\\n&quot;);
		return;
	} 
	if(root-&gt;left== NULL &amp;&amp; root-&gt;right == NULL){
		printf(&quot;0 层 1 个独生节点\\n&quot;);
		return;
	}
	printf(&quot;0 层 0 个独生节点\\n&quot;);
	
	tree queue[maxsize];
	int front = -1, rear = -1;
	int level = 1;
	queue[++rear] = root;
	
	while(front != rear){
		int n = rear - front;   //表示该层的节点个数
		
		int count = 0; 			//当前层独生节点个数
		for(int i = 0; i &lt; n; i++){
			tnode *p = queue[++front];
			if(p-&gt;left != NULL &amp;&amp; p-&gt;right == NULL){//左孩子为独生节点 
				if(p-&gt;left-&gt;left == NULL &amp;&amp; p-&gt;left-&gt;right == NULL) 
					count++;
			}
			if(p-&gt;left == NULL &amp;&amp; p-&gt;right != NULL){//右孩子为独生节点 
				if(p-&gt;right-&gt;left == NULL &amp;&amp; p-&gt;right-&gt;right == NULL) 
					count++;
			}
			if(p-&gt;left != NULL){//左右孩子入队列 
				queue[++rear] = p-&gt;left;
			} 
			if(p-&gt;right != NULL){//左右孩子入队列 
				queue[++rear] = p-&gt;right;
			}
		} 
		if(rear != front){
			printf(&quot;%d 层 %d 个独生节点\\n&quot;,level++, count);
		}
	} 	
}
 	
</code></pre><h3><a id="t7"></a><a id="_733"></a>求树高</h3><h4><a id="t8"></a><a id="_735"></a>递归求树高</h4><p><strong>代码：</strong></p><pre><code class="language-c">int HighTree(tree root){//后序遍历得到树高
	if(root == NULL) return 0;
	int l = HighTree(root-&gt;left);
	int r = HighTree(root-&gt;right);
	return l &gt; r ? l+1 : r+1; 
} 
</code></pre><h4><a id="t9"></a><a id="_748"></a>非递归求树高</h4><p><strong>思路：按层遍历的层次遍历</strong></p><p><strong>代码：</strong></p><pre><code class="language-c">int HighTree_2(tree root){
	tree queue[maxsize];
	int front = -1, rear = -1;
	tree p = root;
	int level = 0;
	queue[++rear] = p;
	while(rear != front){
		int n = rear - front;				//每层节点个数
		level++;
		for(int i =0; i &lt; n; i++){			//遍历
			p = queue[++front];
			if(p-&gt;left) queue[++rear] = p-&gt;left;
			if(p-&gt;right) queue[++rear] = p-&gt;right;
		}
	}
	return level;
} 
</code></pre><h4><a id="t10"></a><a id="1__776"></a>应用1 判断是否是平衡二叉树</h4><p>**思路：**求树高的过程中，判断是否为完全二叉树，赋值为-1保存结果</p><pre><code class="language-c">int AVLHigh(tree root){
	if(root == NULL) return 0;
	int l = HighTree(root-&gt;left);
	int r = HighTree(root-&gt;right);
	if(l == -1 || r == -1 || abs(l-r)&gt;1){	//不是完全二叉树
		return -1;
	}
	return l &gt; r ? l+1 : r+1; 
} 

bool Is_AVL(tree root){
	if(AVLHigh(root)&gt;=0) return true;
	else return false;
}
</code></pre><h3><a id="t11"></a><a id="_797"></a>二叉查找树</h3><h4><a id="t12"></a><a id="1__799"></a>应用1 判断一棵树是否为二叉查找树</h4><p><strong>思路：</strong> 利用二叉树的中序遍历为一个递增序列，<span class="words-blog hl-git-1">全局变量</span>保存前一个节点，利用中序递归遍历，进行比较</p><p><strong>代码：</strong></p><pre><code class="language-c">int pre1 = -10000; 
bool IsBSTree(tree root){
    //利用二叉排序树的中序遍历为一个递增序列
    int b1,b2;
    if(root == NULL){
        return 1;
    }
    else{		
        int l = IsBSTree(root-&gt;left);			//判断左子树 
        if(l == 0 || pre1 &gt;= root-&gt;data){
            return 0;							//如果左子树为空，或者左子树的值大于当前值，不满足二叉树排序树性质 
        }
        pre1 = root-&gt;data;						//保存中序遍历当前结点值，用于后序比较 
        int r = IsBSTree(root-&gt;right);		//判断右子树 
        return r;
    }
}
</code></pre><h4><a id="t13"></a><a id="2__827"></a>应用2 编写算法实现删除二叉查找数中的指定节点</h4><p>使得该节点删除后，树仍然满足二叉查找数的性质，并画出删除节点p之后的结果</p><p><strong>思路：</strong><br> 算法实现<br> 在二叉排序树的查找递归中实现，先实现两个函数，找到直接前驱与后继<br> 如果删除的节点为叶子节点，直接删除，不影响二叉排序树的性质<br> 如果删除的节点存在右子树，直接找右子树的最左下节点进行替换（直接后继）<br> 如果删除的节点无右子树，直接找左子树的最右下节点进行替换（直接前驱）</p><p><strong>代码：</strong></p><pre><code class="language-c">int NextSuccessor(tree root){		//最左下节点 后继节点
	while(root-&gt;left != NULL){
		root = root-&gt;left;
	}
	return root-&gt;data; 
} 

int PreSuccessor(tree root){	//最右下节点 前驱节点
	while(root-&gt;right){
		root = root-&gt;right;
	}
	return root-&gt;data;
} 


tree DelFindTreeNode(tree root, int v){//递归实现 
	if(root == NULL) return NULL;
	else if(root-&gt;data &gt; v) root-&gt;left  = DelFindTreeNode(root-&gt;left,v);
	else if(root-&gt;data &lt; v) root-&gt;right = DelFindTreeNode(root-&gt;right,v);
	else{
		if(root-&gt;left == NULL &amp;&amp; root-&gt;right == NULL) 	//叶子节点 
			root = NULL;
		else if(root-&gt;right != NULL){	//存在右子树 
			root-&gt;data  = NextSuccessor(root-&gt;right);
			root-&gt;right = DelFindTreeNode(root-&gt;right, root-&gt;data);
		}
		else{							//存在左子树 
			root-&gt;data  = NextSuccessor(root-&gt;left);
			root-&gt;left  = DelFindTreeNode(root-&gt;left, root-&gt;data);
		}
	}
	return root;
}
</code></pre><h4><a id="t14"></a><a id="3___876"></a>应用3 二叉查找树，<span class="words-blog hl-git-1">关键字</span>均不同，编写非递归算法，按<strong>递减次序</strong>打印所有左子树非空，右子树为空的节点的关键字</h4><p><strong>思路：</strong> 二叉排序树的性质：<strong>中序遍历下是递增序列</strong>，因为是要求递减，而且只需要判断右子树为空的情况，那么只需要对中序遍历做一个变形，<strong>从先访问左子树变为先访问右子树即可得到递减序列</strong></p><p><strong>代码：</strong></p><pre><code class="language-c">//非递归中序遍历的实现 
void OutDFindTree(tree root){
	int top = -1;
	tree stack[maxsize];
	tnode *p = root;
	while(p != NULL || top != -1){
		if(p){
			stack[++top] = p;
			p = p-&gt;right;				//这里先访问右子树 
		}
		else{
			p = stack[top--];
			if(p-&gt;left != NULL &amp;&amp; p-&gt;right == NULL){
				printf(&quot;%d &quot;, p-&gt;data);
			}
			p = p-&gt;left;			//然后再访问左子树 
		}
	}
}
</code></pre><h4><a id="t15"></a><a id="4_knk1logn_904"></a>应用4 求二叉树第k小元素，关键字（n&gt;=k&gt;=1），要求<span class="new-words-blog"> 时间复杂度 <i alt="时间复杂度" class="words-blog-icon"></i></span>不超过logn</h4><p><strong>思路：</strong></p><ul><li><p>注意到题目已经给了每个树节点多了一个孩子节点的个数</p></li><li><p>这里只需要判断三种情况</p><ul><li>左子树个数刚好是k-1个，那么根节点就是要找的节点</li><li>左子树个数大于k个，那么继续在左子树找第k小元素</li><li>左子树个数小于k-1个，那么需要在右子树找，第 k -（左子树+根节点个数）大的节点</li></ul></li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">int Search_ksmall(node *root, int k){
	if(root == NULL) return 0;				//递归出口
	int leftnum = root-&gt;left-&gt;n;			//得到以root为根节点的左子树孩子节点个数
	if(k == leftnum + 1) return root-&gt;data;	//如果左子树个数为k-1，直接返回根节点
	else if(leftnum &gt;= k) return Search_ksmall(root-&gt;left,k); //左子树个数大于k，继续在左子树中找
	else return Search_ksmall(root-&gt;right, k-leftnum-1);	  //在右子树中找
	
		  
}//算法的时间复杂度为log2n 
</code></pre><pre><code>
## 其他算法

### 1、找按顺序存储的完全二叉树，节点为i和j的公共祖先

**思路：** 子节点与父节点关系 i = i/2;为父节点下标，注意下标是以1开头

**代码：**

\`\`\`c
int Common_Ancestor(int a[], int i, int j){//数组下标从1开始存储 
	if(a[i] &amp;&amp; a[j]){
		while(i != j){
			if(i &gt; j){
				i = i/2;
			}		
			else{
				j = j/2;
			}	
		}
	}
	printf(&quot;%d &quot;,a[i]);
	return a[i];
}
</code></pre><h4><a id="t16"></a><a id="2pre_956"></a>2、一个满二叉树中所有节点均不同，已知先序遍历pre，求后序遍历</h4><p><strong>思路：</strong> 根据满二叉树性质找到左右子树的划分，然后根据先序的第一个节点是后序的最后一个节点递归求后序遍历</p><p>注意下标之间的对应关系</p><ul><li>l1+1:pre左子树除根节点外的起始点</li><li>l1+half:half是左右子树长度，l1+half到达左子树最后一个节点</li><li>l2：由于post根节点存储在最后，所以左子树起始节点为l2</li><li>l2+half-1:l2+half指向了右子树第一个节点，-1指向左子树最后一个节点</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">void PreToPost(int pre[],int low1,int high1,int post[],int low2,int high2){
	int half;
	if(high1&gt;=low1){
		post[high2] = pre[low1];
		half = (high1-low1)/2;
		PreToPost(pre,low1+1,low1+half,post,low2,low2+half-1);//转换左子树
		PreToPost(pre,low1+half+1,high1,post,low2+half,high2-1);//转换右子树
	}
}

</code></pre><h4><a id="t17"></a><a id="3L1n_R1n_n_LiRii0uv_982"></a>3、假定用两个<span class="words-blog hl-git-1">一维数组</span>L[1:n] 和R[1:n] 作为有n个节点二叉树的<span class="new-words-blog"> 存储 <i alt="存储" class="words-blog-icon"></i></span>结构 L[i]和R[i]分别表示节点i的左孩子和右孩子，0表示为空，试写一个算法表示u是否为节点v的子孙</h4><p><strong>代码：</strong></p><pre><code class="language-c">bool IsChild(int L[], int R[], int v, int u){
	if(v==0) return 0;			//递归出口
	if(L[v]==u || R[v]==v) return 1; //是其孩子节点
	return IsChild(L,R,L[v],u)&amp;&amp; IsChild(L,R,R[v],u);
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const f=n(i,[["render",a]]);export{d as __pageData,f as default};
