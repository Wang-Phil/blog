import{_ as e,o as n,c as r,a2 as o}from"./chunks/framework.DZ4hGonn.js";const h=JSON.parse('{"title":"16 计专","description":"","frontmatter":{"title":"16 计专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127911286","date":"2022-11-17 20:41:07"},"headers":[],"relativePath":"tech/csdn/127911286.md","filePath":"tech/csdn/127911286.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/127911286.md"};function i(s,t,d,l,c,g){return n(),r("div",null,[...t[0]||(t[0]=[o(`<h1 id="_16-计专" tabindex="-1">16 计专 <a class="header-anchor" href="#_16-计专" aria-label="Permalink to &quot;16 计专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127911286" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="__1"></a>第一题 图</h4><p>1、设有向图G(V,E)采用领结表存储，节点集为1到n的整数G(V)={1,2,…，n},边的数量为e，设计一个算法，计算G中所有顶点的入度，结果存放在一维数组中</p><p><strong>思路：</strong></p><ul><li>因为只是求入队，而且要求时间复杂度（n+e），所以必须用领接表实现，考虑深度优先遍历或者广度优先遍历，由于深度优先遍历的递归中不好判断结束条件，所以采用广度优先遍历，<strong>不需要设置visited数组，只需要遍历每一条边即可</strong></li><li></li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct ArcNode{		//边结点 
	int adjvex;
	struct ArcNode *next;
}ArcNode;

typedef struct VNode{		//顶点节点 
	int data;
	struct ArcNode *firstarc;
}VNode;

typedef struct AGraph{		//领接表 
	VNode adjlist[maxsize];
	int vexnum, edgenum;
}AGraph;

//领接表的广度优先遍历

int *dfsAGraph(AGraph *G){
	int n = G-&gt;vexnum;
	int *in = (int *)malloc(sizeof(int)*n);
	for(int i=0; i &lt; n; i++){
		in[i] = 0;
	}
	for(int i=0; i &lt; G-&gt;vexnum;i++){
		ArcNode *p = G-&gt;adjlist[i].firstarc;
		while(p!=NULL){
			in[p-&gt;adjvex] += 1;
			p = p-&gt;next;
		}
	} 
	return in;
} 
</code></pre><h4><a id="t2"></a><a id="__44"></a>第二题 树</h4><p>2、编写算法实现删除二叉查找数中的指定节点，使得该节点删除后，树仍然满足二叉查找数的性质，并画出删除节点p之后的结果</p><p><strong>思路：</strong><br> 算法实现<br> 在二叉排序树的查找递归中实现，先实现两个函数，找到直接前驱与后继<br> 如果删除的节点为叶子节点，直接删除，不影响二叉排序树的性质<br> 如果删除的节点存在右子树，直接找右子树的最左下节点进行替换（直接后继）<br> 如果删除的节点无右子树，直接找左子树的最右下节点进行替换（直接前驱）</p><pre><code class="language-cpp">typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree;

int successor(tree root){		//最左下节点 后继节点
	while(root-&gt;left != NULL){
		root = root-&gt;left;
	}
	return root-&gt;data; 
} 

int presuccessor(tree root){	//最右下节点 前驱节点
	while(root-&gt;right){
		root = root-&gt;right;
	}
	return root-&gt;data;
} 

tree delnode(tree root, int v){//递归实现 
	if(root == NULL) return NULL;
	else if(root-&gt;data &gt; v) root-&gt;left  = delnode(root-&gt;left,v);
	else if(root-&gt;data &lt; v) root-&gt;right = delnode(root-&gt;right,v);
	else{
		if(root-&gt;left == NULL &amp;&amp; root-&gt;right == NULL) 	//叶子节点 
			root = NULL;
		else if(root-&gt;right != NULL){	//存在左子树 
			root-&gt;data  = successor(root-&gt;right);
			root-&gt;right = delnode(root-&gt;right, root-&gt;data);
		}
		else{							//存在右子树 
			root-&gt;data  = presuccessor(root-&gt;left);
			root-&gt;left  = delnode(root-&gt;left, root-&gt;data);
		}
	}
	return root;
}

</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const f=e(a,[["render",i]]);export{h as __pageData,f as default};
