import{_ as n,o as e,c as r,a2 as o}from"./chunks/framework.DZ4hGonn.js";const a="/blog/assets/66ef9e114ea1e5a3792dcb14.BpLJeG6t.png",u=JSON.parse('{"title":"17 计专","description":"","frontmatter":{"title":"17 计专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127892954","date":"2022-11-16 20:58:14"},"headers":[],"relativePath":"tech/csdn/127892954.md","filePath":"tech/csdn/127892954.md","lastUpdated":1797005230000}'),i={name:"tech/csdn/127892954.md"};function p(s,t,l,c,d,g){return e(),r("div",null,[...t[0]||(t[0]=[o(`<h1 id="_17-计专" tabindex="-1">17 计专 <a class="header-anchor" href="#_17-计专" aria-label="Permalink to &quot;17 计专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127892954" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><p>一颗以r为根的二叉树可以用以下规则表示成一个由0,1,2组成的字符序列，称之为”二叉树序列S”：<br> S=0，如果r没有子结点<br> S=1S1，如果r有一个子结点，S1为其子树的二叉树序列<br> S=2S1S2，如果r有两个子结点，S1和S2分别表示其两个子树的二叉树序列<br> 例如，下图所示的二叉树可以用二叉树序列S=21200110来表示</p><p><strong>思路：</strong> 前面做过，不过又忘了，这里巩固一下，大致思路就是非递归先序遍历的实现，将修改的过程改为创建子树的过程。</p><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree;

//思路：通过二叉树的非递归先序遍历实现，在遍历的过程中不断创建子树
tree create_tree(int A[], int n){
	tree stack[maxsize];
	int i=0, top = -1;
	
	if(n==0) return NULL;
	tree root = (struct tnode *)malloc(sizeof(struct tnode));
	struct tnode *p = root,*temp1,*temp2;
	
	while(p!=NULL &amp;&amp; top != -1){
		if(p!=NULL){			//p不为空，一直往左遍历，并创建对应的子树 
			if(A[i] == 0){
				p-&gt;left = NULL;
				p-&gt;right = NULL;
			}
			else if(A[i] == 1){
				temp1 = (struct tnode *)malloc(sizeof(struct tnode));
				p-&gt;left = temp1;
				p-&gt;right = NULL;
			}
			else{
				temp1 = (struct tnode *)malloc(sizeof(struct tnode));
				temp2 = (struct tnode *)malloc(sizeof(struct tnode));
				p-&gt;left = temp1;
				p-&gt;right = temp2;
			}
			stack[top++] = p;		//入栈，保存p节点，方便后序访问右子树 
			p = p-&gt;left;			//继续往左走 
			i++;					//创建下一个节点 
		}
		else{
			p = stack[top--];		//当前节点为空，转向右子树 
			p = p-&gt;right;
		}
	}
	return root; 
} 
</code></pre><h3><a id="t1"></a><a id="_55"></a>程序设计</h3><p>下图是有2^ 3个二进制数字组成的环，由三个二进制数组构成的2^3中不同的数字序列恰好在该环中出现一次<br> 例如从箭头位置（00010111）开始按顺时针方向每三个连续的二进制数字构成的序列各不相同，他们所代表的的十进制依次为 0,1,2,5,3,7,6,4<br> 编写一个完整程序，该程序对于输入的正整数n，生成由2^ n 个二进制构成的环，使得从环中每个不同的位置的数字开始按顺时针方向构成的长度为n的二进制序列各不相同，编程过程中，环的表示方式任意，程序输出结果是一个由2^n个二进制数字构成的序列，用它表示为求得的环该序列可以从换种的任何一个位置上的数字开始<br><img src="`+a+`" alt="在这里插入图片描述" loading="lazy"><br><strong>（难题）思路：</strong></p><ol><li>判断是否合法，双重for循环，把二进制的数转化为十进制的数，然后判断是否每个数是否只出现一次</li><li>生成n位的二进制数，<strong>这里不懂</strong>，也是双重for循环</li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">bool islegal(int path[], int n){
	int power = pow(2,n);
	int visited[power] = {0};
	int i=0,j =0;
	for(i=0; i &lt; power; i++){		//总共计算power个长度的数 
		int p = 1;
		int num = 0;
		for(j=0; j &lt; n; j++){		//n个数的二进制转为十进制
			 num += path[(i+j)%power]*p;		 
			 p = p*2;				//2的幂次 
		} 
		if(visited[num] == 1){		//第二次出现这个数，说明不合法 
			return false;
		}
		visited[num] = 1; 			//标记 
	}
	return true;
} 

void outprg(int n){
	int power = pow(2,n);			//当前数组长度 
	int path[power] = {0};
	while(1){							//生成一个长度为n的二进制数组 
		int j = 0;
		while(path[j]==1){
			path[j++] = 0;
		}
		path[j] = 1;
		if(islegal(path,n)==true){		//判断是否合法
			for(int i =0; i &lt; power; i++){
				printf(&quot;%d  &quot;, path[i]);
			} 
			return;
		}  
	}
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const f=n(i,[["render",p]]);export{u as __pageData,f as default};
