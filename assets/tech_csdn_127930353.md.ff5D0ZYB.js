import{_ as n,o as e,c as r,a2 as a}from"./chunks/framework.DZ4hGonn.js";const o="/blog/assets/2aef93cb6f0f2ca61214be3a.BcZ9-mc-.jpg",h=JSON.parse('{"title":"15 计专","description":"","frontmatter":{"title":"15 计专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127930353","date":"2022-11-18 21:58:28"},"headers":[],"relativePath":"tech/csdn/127930353.md","filePath":"tech/csdn/127930353.md","lastUpdated":1797005230000}'),s={name:"tech/csdn/127930353.md"};function p(i,t,l,c,d,g){return e(),r("div",null,[...t[0]||(t[0]=[a('<h1 id="_15-计专" tabindex="-1">15 计专 <a class="header-anchor" href="#_15-计专" aria-label="Permalink to &quot;15 计专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127930353" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="__1"></a>第一题 树的非递归后序遍历</h4><p><img src="'+o+`" alt="在这里插入图片描述" loading="lazy"><br><strong>思路：</strong></p><ul><li><p>后序非递归实现遍历算法，当遍历到需要找到的节点时，当前栈中保存的元素就是该节点的根节点</p></li><li><p>具体思路，遍历左子树一直入栈，<strong>为空时取栈顶元素，但不出栈</strong>，判断是否访问过，未访问则继续访问，访问过则<strong>出栈</strong>，判断是否与需要找的节点值相同，相同的话，则跳出循环，不同的话，继续访问，<strong>保存现在访问节点，当前节点置为空，方便后面继续出栈</strong></p></li><li><p>递归实现：参数中传入top，stack，在访问时不断入栈，找到了则返回，则在左右子树找，左右子树均未找到，则出栈</p></li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">//数的后序遍历保存某个节点的根节点

typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree; 

void findroot(tree root, tree stack[], struct tnode *q){//二叉树的后序遍历 
	int top = -1;
	tree p = root,r; 					//r保存之前的一个节点
	
	while(p != NULL || top != -1){
		if(p){							//不断访问左子树并入栈 
			stack[++top] = p;
			p = p-&gt;left;
		}
		else{
			p = stack[top];			//取栈顶元素 
			if(p-&gt;right != NULL &amp;&amp; p != r){	//右子树未被访问过 
				p = p-&gt;right; 
			}
			else{						//已经访问过 
				if(p == q){				//如果是要找的节点，直接break 
					break; 
				}
				top--;				//已经访问过，不用继续访问 
				r = p;				//r指向之前访问过的节点 
				p = NULL;			//已经访问过，直接访问下一个节点 
			}
		} 
	}
}
//非递归实现
void postOrder(tree root, tree p, tree stack[], int top){
	if(root){
		stack[++top] = root;
		if(root == p){
			return;
		}
		else{
			postOrder(root-&gt;left,p, stack,top);
			postOrder(root-&gt;right,p,stack,top);
			stack[top--];
		}
	}
} 
</code></pre><h3><a id="t2"></a><a id="_59"></a>程序设计</h3><h4><a id="t3"></a><a id="_60"></a>第一题</h4><p>利用公式sin(X) = 1到n的求和 (-1)^ n * x^(2n+1)/(2n+1)!,编写一个求正弦函数近似值的函数，结果精确到10-5，不允许调用任何库函数</p><p><strong>思路：</strong></p><ul><li>实现不难，但是自己多写了两个函数，答案的结果比较好，利用上一次的结果继续用，少了很多不必要的运算</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">double abs(double n){
	if(n &gt; 0 ) return n;
	else return -n;
}

double sinx(double x){
	double ans = 0,temp = x,n = 1;
	while(abs(temp) &gt; 1e-5){
		ans += temp;
		temp *= -1.0*x*x/((2*n)*(2*n+1.0)); 
		n++;
	}
	return ans;
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const u=n(s,[["render",p]]);export{h as __pageData,u as default};
