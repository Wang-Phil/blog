import{_ as e,o as n,c as r,a2 as o}from"./chunks/framework.DZ4hGonn.js";const _=JSON.parse('{"title":"21 计学","description":"","frontmatter":{"title":"21 计学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127292654","date":"2022-12-20 21:50:41"},"headers":[],"relativePath":"tech/csdn/127292654.md","filePath":"tech/csdn/127292654.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/127292654.md"};function l(s,t,c,i,d,g){return n(),r("div",null,[...t[0]||(t[0]=[o(`<h1 id="_21-计学" tabindex="-1">21 计学 <a class="header-anchor" href="#_21-计学" aria-label="Permalink to &quot;21 计学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127292654" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="1n_0"></a>1、二叉查找树非空，n个节点</h4><p>存储的结构为;</p><pre><code class="language-cpp">struct node{
	int key;
	int n;						//以该节点为根的子树的所有孩子个数 
	struct node *left, *right;
}; 
</code></pre><h5><a id="1_9"></a>（1）找到二叉查找树的最小关键字和最大关键字</h5><p>思路： 最小关键字：最左节点<br> 最大关键字：最右节点</p><pre><code class="language-cpp">//最左边为最小关键字 
node *search_min(node *root){
	node *t = root;
	while(t-&gt;left != NULL){
		t = t-&gt;left;
	}
	return t; 
} 

//最右边为最大关键字
node *search_max(node *root){
	node *t = root;
	while(t-&gt;right != NULL){
		t = t-&gt;right;
	}
	return t;
} 
</code></pre><h5><a id="2knk1log_31"></a>（2）求二叉树第k小元素，关键字（n&gt;=k&gt;=1），要求时间复杂度不超过log</h5><p><strong>递归出口：</strong> k节点的值大于root节点值，或者k小于1，直接返回null<br><strong>判断条件：</strong></p><ol><li>左子树长度比较</li><li>左子树个数刚好为k-1，那么根节点就是要找的节点</li><li>左子树个数大于k，必然要在左子树中继续找第k小元素</li><li>左子树个数小于k，在右子树找k-left-1的小元素（减去左子树以及根节点的个数）</li></ol><pre><code class="language-cpp">//2、求二叉树第k小的元素关键字，时间复杂度为不能超过 log 
int Search_ksmall(node *root, int k){
	if(root == NULL) return 0;				//递归出口
	int leftnum = root-&gt;left-&gt;n;			//得到以root为根节点的左子树孩子节点个数
	if(k == leftnum + 1) return root-&gt;data;	//如果左子树个数为k-1，直接返回根节点
	else if(leftnum &gt;= k) return Search_ksmall(root-&gt;left,k); //左子树个数大于k，继续在左子树中找
	else return Search_ksmall(root-&gt;right, k-leftnum-1);	  //在右子树中找
	
		  
}//算法的时间复杂度为log2n 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const h=e(a,[["render",l]]);export{_ as __pageData,h as default};
