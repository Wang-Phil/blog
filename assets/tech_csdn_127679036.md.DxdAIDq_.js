import{_ as n,o as e,c as i,a2 as r}from"./chunks/framework.DZ4hGonn.js";const g=JSON.parse('{"title":"17 软学","description":"","frontmatter":{"title":"17 软学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127679036","date":"2022-11-03 21:48:47"},"headers":[],"relativePath":"tech/csdn/127679036.md","filePath":"tech/csdn/127679036.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/127679036.md"};function d(p,t,s,l,o,c){return e(),i("div",null,[...t[0]||(t[0]=[r(`<h1 id="_17-软学" tabindex="-1">17 软学 <a class="header-anchor" href="#_17-软学" aria-label="Permalink to &quot;17 软学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127679036" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="1_0"></a>1、先根遍历一颗二叉树，输出所有节点的关键字以及节点的所在层次</h4><pre><code class="language-cpp">void PreOrder(tree root, int k){
	if(root != NULL){	
		printf(&quot;%d %d\\n&quot;, root-&gt;data, k);
		PreOrder(root-&gt;left, k++);
		PreOrder(root-&gt;right,k++);
	}
} 
</code></pre><h4><a id="t1"></a><a id="2L4llinkrlinkdatafreqLLfreq0Llocatexx1LlocatexL_11"></a>2、带头结点的双链表L,每个节点有4个数据成员，前驱指针llink,后继结点指针人rlink，数据成员data，和访问频度freq,双向链表L中节点一直按访问频度递减的顺序排列，即频繁访问的节点总是靠近表头，初始状态L中的所有节点的freq都为0双链表L的locate(x)操作，每操作一次，将数据值为x的节点访问频度+1，设计一个算法对双链表L的，locate(x)操作，要求操作后L的节点仍按访问频度递减顺序排列</h4><p><strong>思路：</strong> 找到节点后插入节点</p><pre><code class="language-cpp">typedef struct dnode{
	int data;
	int freq;
	struct dnode *llink, *rlink;
}*dlist; 

dlist locate(dlist head, int x){
	//先找到节点，然后再往前移
	struct dnode *pre, *p = head, *temp;
	
	while(p!=NULL &amp;&amp; p-&gt;data!=x){		//找到节点值为x 
		p = p-&gt;rlink;
	} 
	
	if(p!=NULL){						//找到了 
		pre = p-&gt;llink;
		while(pre!=head &amp;&amp; pre-&gt;freq&lt;p-&gt;freq){		//一直前移,找到插入的位置 
			pre =pre-&gt;llink;
		}
		
		p-&gt;llink-&gt;rlink = p-&gt;rlink;				//先处理p结点指针 
		p-&gt;rlink-&gt;llink = p-&gt;llink; 
		
		pre-&gt;rlink-&gt;llink = p;					//然后插入 
		p-&gt;llink = pre;
		p-&gt;rlink = pre-&gt;rlink;
		pre-&gt;rlink = p; 
	}
}
</code></pre><h4><a id="t2"></a><a id="3GVEwGwmaxuwuVGGG_44"></a>3、设有一个正权有向图G=(V,E),w是G的一个顶点，w的偏心距定义为max{从u到w的最短路径长度|u属于V}，其中的路径长度是指路径上各边权值之和，将G中偏心距最小的顶点称为G的中心，设计一个函数返回G的中心</h4><p><strong>思路：</strong></p><p>先理解偏心距：偏心距指的是其他顶点到某个顶点中的最大值<br> 中心：偏心距最小<br> 先求出每个顶点到其他顶点的最短路径，然后从这些顶点中找到最大值 作为偏心距，然后在从这些偏心距中最小的作为中心<br><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct ArcNode{		//边结点 
	int adjvex;
	int info;
	struct ArcNode *next;
}ArcNode;

typedef struct VNode{		//表结点 
	int data;
	struct ArcNode *firstarc; 
}VNode; 

typedef struct{
	VNode adjlist[maxsize];	//领接表 
	int vexnum, arcnum;
}AGraph; 

void Dijstra_MIN(AGraph *G, int v, int A[maxnum][maxnum]){
	
	int i,j,k,min,temp;
	ArcNode *p = G-&gt;adjlist[v].firstarc; 
	
	int dist[G-&gt;vexnum] = {maxsize};			//这里不需要path数组，不需要求最短路径 
	int visited[G-&gt;vexnum] = {0};
	
	while(p!=NULL){								//先将源点所连接的边加入最短路径当中 
		temp = p-&gt;adjvex;
		dist[temp] = p-&gt;info;
		p = p-&gt;next;
	}
	visited[v] = 1;
	
	for(i = 0; i &lt; G-&gt;vexnum-1; i++){
		min = maxnum;
		for(j = 0; j &lt; G-&gt;vexnum; j++){
			if(visited[j]==0 &amp;&amp; dist[j] &lt; min){
				min = dist[j];
				k = j;
			}
		}
		visited[k] = 1;
		p = G-&gt;adjlist[k].firstarc;
		while(p!=NULL){
			temp = p-&gt;adjvex;
			if(visited[temp] == 0 &amp;&amp; dist[k]+p-&gt;info &lt; dist[temp]){
				dist[temp] = dist[k]+p-&gt;info;
			}
			p = p-&gt;next;
		}
	} 
	for(i = 0; i &lt; G-&gt;vexnum; i++){
		A[i][v] = dist[i];
	} 
} 

void FindCenter(AGraph *G){
	int A[maxnum][maxnum];
	int i,j,center,dist=0,mindist=maxnum;
	for(i=0; i &lt; G-&gt;vexnum; i++){
		Dijstra_MIN(G,i,A);
	}
	for(i=0;i&lt;G-&gt;vexnum; i++){
		for(j=0; j &lt; G-&gt;vexnum; j++){
			dist = dist &gt; A[j][i] ? dist : A[j][i];
		}
		if(dist &lt; mindist){
			mindist = dist;
			center = i;
		}
	}
	printf(&quot;图的中心为%d， 偏心距为%d\\n&quot;,center, mindist);
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const u=n(a,[["render",d]]);export{g as __pageData,u as default};
