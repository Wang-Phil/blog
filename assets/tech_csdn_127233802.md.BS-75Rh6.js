import{_ as n,o as e,c as a,a2 as r}from"./chunks/framework.DZ4hGonn.js";const u=JSON.parse('{"title":"22 软学","description":"","frontmatter":{"title":"22 软学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127233802","date":"2022-11-23 21:00:20"},"headers":[],"relativePath":"tech/csdn/127233802.md","filePath":"tech/csdn/127233802.md","lastUpdated":1797005230000}'),i={name:"tech/csdn/127233802.md"};function d(o,t,s,p,c,l){return e(),a("div",null,[...t[0]||(t[0]=[r(`<h1 id="_22-软学" tabindex="-1">22 软学 <a class="header-anchor" href="#_22-软学" aria-label="Permalink to &quot;22 软学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127233802" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="1_1"></a>1、并查集，“路径压缩”和“按秩合并”为什么可以提高效率</h4><h5><a id="_3"></a>什么叫路径压缩：</h5><p>深度高的直接连在父节点上，破坏了树的结构，直接与祖先建立关系</p><h5><a id="_7"></a>什么叫按秩合并：</h5><p>就是在对两个不同子集连接时，按照rank来连，也就是rank低的连在rank高的下面。rank高的做父亲节点（树低的连在树高上），有按大小合并和按深度合并</p><h5><a id="_11"></a>怎么提高效率：</h5><p>从树的结构来看，路径压缩大大降低了树的高度，使得查找的效率更快。</p><p>按秩合并，不会增加整棵树的高度，如果不按秩合并，会增加树高，增加查找的深度。</p><h4><a id="t1"></a><a id="2_17"></a>2、给定带权无向图，求图的次小支撑树，并说明是怎么找到的</h4><h5><a id="_19"></a>什么叫次小生成树（定义）</h5><p>生成树：用n-1条边将图中所有n个顶点连成一个连通分量。</p><p>最小生成树：生成树中权值最小生成树</p><p>次小生成树：<strong>生成树中权值第k小的生成树</strong></p><p><strong>严格定义：</strong></p><p>对于一个无向图G(V,E),定义了边权W(u,v),如果T为一颗最小生成树，那么假设存在一颗生成树T1，不存在任意一颗G的生成树T2满足W(T)&lt;=W(T2)&lt;W(T1),那么T1就是G的次小生成树</p><h5><a id="_31"></a>次小生成树的求解</h5><p>通过修改求最小生成树的Prim和Kruskal贪心算法找到。</p><p><strong>只需要替换一条边即可</strong></p><p>首先求得最小生成树，然后枚举全部不属于最小生成树的边，并加入到最小生成树中（此时形成了一个环），然后删除 <strong>环内（在环内删除保证删除后仍然是一颗生成树）</strong> 最长的边（不包含新增边），计算权值之和，取权值最小的那个生成树便是次小生成树</p><h4><a id="t2"></a><a id="3t_39"></a>3、一个根为t的节点，后序遍历找到这颗树的最后一个节点</h4><pre><code class="language-cpp">#include&lt;stdio.h&gt;

typedef struct TreeNode{
	int data;
	struct TreeNode *left, *right;
}*Tree;


//思路：树的最后一个节点是最右下叶节点，对于后序遍历来说，最后一个节点也是最后遍历的叶节点 
void FindLastNode(Tree root, TreeNode *&amp;last){
	while(root){
		FindLastNode(root-&gt;left,last);
		FindLastNode(root-&gt;right,last);
		if(root-&gt;left==NULL &amp;&amp; root-&gt;right==NULL){
			last = root;
		}
	}
} 

</code></pre><h4><a id="t3"></a><a id="4abcdcba_63"></a>4、单链表判断是否为回文串（中心对称）例如：abcdcba</h4><pre><code class="language-cpp">typedef struct node{
	char data;
	struct node *next;
}*list; 

//思路： 将其中的值赋给数组，然后双指针判断 
bool Judge(list l){
	char a[100];
	int k = 0,i,j;
	while(l  != NULL){//将链表值赋给数组
		a[k++] = l-&gt;data;
		l = l-&gt;next;
	} 
	
	for(i = 0,j = k-1; i &lt; j; i++, j--){//双指针进行比较
		if(a[i] != a[j]){
			return false;
		}
	}
	return true;
} 
</code></pre><h4><a id="t4"></a><a id="5uv_88"></a>5、领接表存储有向图，判断u与v之间是否有路径</h4><pre><code class="language-cpp">#define maxnum 100
 
//领接表存储结构

//边表节点 
typedef struct ArcNode{
	int adjvex;
	struct ArcNode *next;
}ArcNode; 

//顶点表节点
typedef struct VNode{
	int data;
	struct ArcNode *firstarc;
}VNode;

//领接表
typedef struct{
	VNode adjlist[maxnum];
	int n,e;
}AGraph; 

//思路：利用图的广度优先遍历 
bool bfsGraph(AGraph *g, int u, int v){
	
	int visited[maxnum] = {0};		//初始化访问数组 
	int queue[maxnum];			
	int front = -1, rear = -1;	
	
	visited[u] = 1;					//首个元素进队列，并标记访问数组 
	queue[++rear] = u;
	
	while(rear != front){			//当队列不为空时 
	
	 	int  k = queue[++front];
	 	ArcNode *p = g-&gt;adjlist[k].firstarc;		//取队首元素，然后遍历 
	 	
		while(p != NULL){
		 	if(visited[p-&gt;adjvex] == 0){
		 		
		 		if(p-&gt;adjvex == v) return true;		//找到路径，返回
				 queue[++rear] = p-&gt;adjvex;
				 visited[p-&gt;adjvex] = 1;
			 } 
			 p = p-&gt;next;
	 	}
	}
	return false;			//未找到，返回false 
} 

//图的深度优先遍历
void DFSGraph(AGraph *g,int u, int v,int visited[maxnum],int &amp;reach){
	visited[u] = 1;
	if(u == v){
		reach = 1;
		return;
	}
	ArcNode *p = g-&gt;adjlist[u].firstarc;
	while(p!=NULL){
		if(visited[p-&gt;adjvex] == 0  &amp;&amp; reach == 0){
			return DFSGraph(g, p-&gt;adjvex,v,visited,reach);
		}
		p = p-&gt;next;
	}
}  
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const g=n(i,[["render",d]]);export{u as __pageData,g as default};
