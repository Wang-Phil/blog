import{_ as n,o as e,c as i,a2 as r}from"./chunks/framework.DZ4hGonn.js";const m=JSON.parse('{"title":"12 计学","description":"","frontmatter":{"title":"12 计学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127541907","date":"2022-10-26 22:47:01"},"headers":[],"relativePath":"tech/csdn/127541907.md","filePath":"tech/csdn/127541907.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/127541907.md"};function o(p,t,s,d,l,g){return e(),i("div",null,[...t[0]||(t[0]=[r(`<h1 id="_12-计学" tabindex="-1">12 计学 <a class="header-anchor" href="#_12-计学" aria-label="Permalink to &quot;12 计学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127541907" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>第一题算法题</h4><p>1、找到链表中数据元素值域最小的节点，并将其链接到链表的最前面</p><p><strong>思路：</strong></p><ol><li>需要四个指针，一个pre，p，minpre，minp，pre和p为当前遍历的节点，前驱节点，minpre和minp保存当前链表的最小节点和前驱节点（<strong>需要两个节点是为了下面一步进行指针指向的更改</strong>）</li><li>遍历整个链表，找到最小值，然后与链表头结点进行交换</li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct node{
	int data;
	struct node *next;
}*list; 

//先找到节点，然后交换 
struct node *FindMin(list head){
	struct node *p = head, *pre = head,*minp = head,*minpre=NULL;
	while(p != NULL){
		if(p-&gt;data &lt; minp-&gt;data){
			minp = p;
			minpre = pre;
		}
		pre = p;
		p  = p-&gt;next;
	}
	if(minp == head) return head;
	else{
		minpre-&gt;next = minp-&gt;next;
		minp-&gt;next = head;
		head = minp; 
	}
	return head;
}

</code></pre><h4><a id="t1"></a><a id="_37"></a>第二题算法题</h4><p>2、求链表存储的节点二叉树中<strong>非叶子节点</strong>的个数</p><p><strong>思路：</strong></p><ol><li>采用递归思路，递归出口为当前节点为空或者当前节点的左右孩子都为空（为叶子结点）返回0</li><li>递归循环左右节点，先序遍历</li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree; 
//2、求出二叉树非叶子节点的个数

int CountNoLeafNode(tree root){
	if(root == NULL) return 0;
	//这里的非叶子节点是随着递归进行而进行的，所以+1是在递归中加，而不是在判断条件中加 
	if(root-&gt;left == NULL &amp;&amp; root-&gt;right == NULL){
		return 0;
	}
	return CountNoLeafNode(root-&gt;left)+CountNoLeafNode(root-&gt;right)+1;

//3、 求叶子结点的个数
int CountLeafNode(tree root){
	if(root == NULL) return 0;
	//这里的叶子结点是递归的结束判断，所以+1是在递归结束的时候加，不是在递归的时候加 
	if(root-&gt;left == NULL &amp;&amp; root-&gt;right == NULL){
		return 1;
	}
	return CountLeafNode(root-&gt;left)+CountLeafNode(root-&gt;right);
} 
</code></pre><h4><a id="t2"></a><a id="_72"></a>第三题算法题</h4><p>3、求出无向无权连通图距离顶点v的最短距离为k的所有顶点，路径长度以边数为统计单位</p><p><strong>思路：</strong></p><ol><li>由于是无向无权图，所以任选一个图的最短路径算法即可，这里采用dijstra算法，熟悉一下</li><li>因为是无向无权图，所以距离为k就是dist[i]==k,输出顶点i即可</li><li>具体操作就是先求出最短路径dist，然后遍历一遍看有哪些是距离为k的进行输出</li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct {
	int vex[maxsize];
	int edge[maxsize][maxsize];
	int vexnum, arcnum;
}MGraph;

void Dijkstra(MGraph g, int v, int len, int dist[], int path[]){
	int  visited[maxsize] = {0};
	int i,j,k,min;
	for(i = 0; i&lt;g.vexnum; i++){
		dist[i] = g.edge[v][i];
		if(dist[i] &gt; max){
			path[i] = v;
		}
		else{
			path[i] = -1;
		}
	}
	visited[v] = 1;
	path[v] = -1;
	
	for(i = 0; i &lt; g.vexnum; i++){
		min = max;
		for(j = 0; j &lt; g.vexnum; j++){
			if(visited[j]==0 &amp;&amp; dist[j]&lt;min){
				min = dist[j];
				k = j;
			}
		}
		visited[k] = 1;
		for(j = 0; j &lt; g.vexnum; j++){
			if(visited[j]==0 &amp;&amp; dist[k]+g.edge[k][j]&lt;dist[j]){
				dist[j] = dist[k]+g.edge[k][j];
				path[j] = k;
			}
		}
	}
	
	for(i=0; i &lt; g.vexnum; i++){
		printf(&quot;%d &quot;, dist[i]);
		if(dist[i] == len){
			printf(&quot;%d &quot;, i);
		}
	}
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const h=n(a,[["render",o]]);export{m as __pageData,h as default};
