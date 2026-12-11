import{_ as e,o as n,c as a,a2 as r}from"./chunks/framework.DZ4hGonn.js";const _=JSON.parse('{"title":"14 计学","description":"","frontmatter":{"title":"14 计学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127468341","date":"2022-10-22 22:11:25"},"headers":[],"relativePath":"tech/csdn/127468341.md","filePath":"tech/csdn/127468341.md","lastUpdated":1797005230000}'),s={name:"tech/csdn/127468341.md"};function o(i,t,p,c,d,l){return n(),a("div",null,[...t[0]||(t[0]=[r(`<h1 id="_14-计学" tabindex="-1">14 计学 <a class="header-anchor" href="#_14-计学" aria-label="Permalink to &quot;14 计学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127468341" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>算法题第一题</h4><p>1、设计一个算法，将整数数组S[1…n]中的所有偶数放到所有奇数之前，要求时间复杂度为O(n）<br><strong>思路：</strong> 快速排序的思想，双指针实现，一个 i 指针从前往后找，一个j 指针从后往前找。当 i 找到不为偶数时停， 当 j 找到不为奇数时停，交换两个数组值，然后继续判断，注意交换时，要加上 i &lt; j这个条件<br><strong>代码：</strong></p><pre><code class="language-cpp">void adjest(int s[], int n){
	int i = 0, j = n-1;
	while(i &lt; j){			//类似于快排 
		if(i &lt; j &amp;&amp; s[i]%2 == 0) i++;
		if(i &lt; j &amp;&amp; s[j]%2 == 1) j--;
		
		if(i &lt; j){			//这里是确定 没有相遇 
			int temp = s[i];
			s[i] = s[j];
			s[j] = temp;
		}
	}
} 
</code></pre><h4><a id="t1"></a><a id="_20"></a>算法题第二题</h4><p>2、二叉查找树，关键字均不同，编写非递归算法，按<strong>递减次序</strong>打印所有左子树非空，右子树为空的节点的关键字<br> **思路：**二叉排序树的性质：<strong>中序遍历下是递增序列</strong>，因为是要求递减，而且只需要判断右子树为空的情况，那么只需要对中序遍历做一个变形，<strong>从先访问左子树变为先访问右子树即可得到递减序列</strong></p><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree;
//非递归中序遍历的实现 
void OutBiTree(tree root){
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
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const h=e(s,[["render",o]]);export{_ as __pageData,h as default};
