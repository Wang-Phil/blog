import{_ as n,o as i,c as e,a2 as l}from"./chunks/framework.DZ4hGonn.js";const c=JSON.parse('{"title":"图 大总结","description":"","frontmatter":{"title":"图 大总结","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127678606","date":"2022-12-04 22:32:31"},"headers":[],"relativePath":"tech/csdn/127678606.md","filePath":"tech/csdn/127678606.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/127678606.md"};function r(s,t,o,p,d,g){return i(),e("div",null,[...t[0]||(t[0]=[l(`<h1 id="图-大总结" tabindex="-1">图 大总结 <a class="header-anchor" href="#图-大总结" aria-label="Permalink to &quot;图 大总结&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127678606" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p></p><div class="toc"><h4><a id="t0"></a>文章目录</h4><ul><li><ul><li><a href="/blog/tech/csdn/127678606.html#_1">图相关知识点以及代码</a></li><li><ul><li><a href="/blog/tech/csdn/127678606.html#1_3">1、基本概念</a></li><li><ul><li><a href="/blog/tech/csdn/127678606.html#_5">各种图</a></li><li><a href="/blog/tech/csdn/127678606.html#_16">其他概念</a></li></ul></li><li><a href="/blog/tech/csdn/127678606.html#2_25">2、存储结构</a></li><li><ul><li><a href="/blog/tech/csdn/127678606.html#1__27">(1) 领接矩阵</a></li><li><a href="/blog/tech/csdn/127678606.html#2__48">(2) 领接表</a></li></ul></li><li><a href="/blog/tech/csdn/127678606.html#3_79">3、遍历算法</a></li><li><ul><li><a href="/blog/tech/csdn/127678606.html#1__81">（1） 深度优先搜索</a></li><li><a href="/blog/tech/csdn/127678606.html#2_225">（2）广度优先搜索</a></li></ul></li><li><a href="/blog/tech/csdn/127678606.html#4_306">4、拓扑排序</a></li><li><ul><li><a href="/blog/tech/csdn/127678606.html#_308">概念</a></li><li><a href="/blog/tech/csdn/127678606.html#_314">拓扑排序实现</a></li></ul></li><li><a href="/blog/tech/csdn/127678606.html#5_435">5、关键路径</a></li><li><ul><li><a href="/blog/tech/csdn/127678606.html#_437">概念</a></li><li><a href="/blog/tech/csdn/127678606.html#_459">求关键路径</a></li></ul></li><li><a href="/blog/tech/csdn/127678606.html#6_465">6、最短路径问题</a></li><li><ul><li><a href="/blog/tech/csdn/127678606.html#1__467">(1) 单源最短路径</a></li><li><ul><li><a href="/blog/tech/csdn/127678606.html#BFS__469">BFS 无权图</a></li><li><a href="/blog/tech/csdn/127678606.html#Dijstra__557">Dijstra带权图\\无权图 对于负权图无法求解</a></li></ul></li><li><a href="/blog/tech/csdn/127678606.html#2_654">（2）各顶点之间最短路径</a></li><li><ul><li><a href="/blog/tech/csdn/127678606.html#Floy__656">Floy 不能解决带有负权回路的图</a></li></ul></li></ul></li><li><a href="/blog/tech/csdn/127678606.html#7_689">7、最小支撑树</a></li><li><ul><li><a href="/blog/tech/csdn/127678606.html#1Prim_691">（1）Prim算法</a></li><li><a href="/blog/tech/csdn/127678606.html#2kruskal_781">（2）kruskal算法</a></li></ul></li><li><a href="/blog/tech/csdn/127678606.html#_836"></a></li></ul></li></ul></li></ul></div><p></p><h3><a id="t1"></a><a id="_1"></a>图相关知识点以及代码</h3><h4><a id="t2"></a><a id="1_3"></a>1、基本概念</h4><h5><a id="_5"></a>各种图</h5><ul><li>有向图：边是有向边</li><li>无向图：边是无向边</li><li>简单图：<strong>不存在重复边</strong>，<strong>不存在顶点到自身的边</strong></li><li>多重图：某两个顶点之间的<strong>边的个数大于1</strong></li><li>完全图：<strong>任意两个顶点之间存在边</strong>。有<strong>n*(n-1)条</strong>边的有向图是<strong>有向完全图</strong></li><li>连通图：<strong>无向图G</strong>中任意两个顶点时连通（顶点v到顶点w有路径存在）的，称为连通图，<strong>极大连通子图</strong>为连通分量</li><li>强连通图：有向图，有一对顶点w和v，两点之间有路径可以互相到达，称为强连通。如果图中<strong>任何一对顶点都是强连通，则此图为强连通图</strong></li><li>带权图：每条边上带有数值</li></ul><h5><a id="_16"></a>其他概念</h5><ul><li>入度：以v为终点的边的个数</li><li>出度：以v为起点的边的个数</li><li>顶点的度：出度+入度</li><li>路径长度：路径上边的个数</li><li>简单路径：除了起点和重点相同，其他不同</li><li>简单回路：**简单路径起点与终点相同，**路径长度大于等于2</li></ul><h4><a id="t3"></a><a id="2_25"></a>2、存储结构</h4><h5><a id="1__27"></a>(1) 领接矩阵</h5><ul><li>如果为有权图，aij表示对应的边&lt;vi,vj&gt;的权值</li><li>如果为非权图： <ul><li><strong>aii = 0</strong></li><li>aij=1表示，当i不等于j时，&lt;vi,vj&gt;存在</li><li>aij=0表示，当i不等于j时，&lt;vi,vj&gt;不存在</li></ul></li><li>求度 <ul><li>无向图：领结矩阵的第i行（或第j列）的非零元素的个数为顶点vi的度</li><li>有向图：第i行非零元素的个数为顶点vi的出度，第i列非零元素的个数为顶点vi的入度</li></ul></li></ul><p><strong>代码表示：</strong></p><pre><code class="language-c">typedef struct{
	int vex[maxsize];				//顶点表 
	int edge[maxsize][maxsize];		//领接矩阵 
	int vexnum, edgenum;			//顶点个数，边的个数 
}MGraph; 
</code></pre><h5><a id="2__48"></a>(2) 领接表</h5><p><strong>主要分为三大部分</strong></p><ol><li>边节点</li><li>表节点</li><li>领接表</li></ol><p><strong>代码表示：</strong></p><pre><code class="language-c">#define maxnum 100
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
	int vexnum,edgenum;
}AGraph; 
</code></pre><h4><a id="t4"></a><a id="3_79"></a>3、遍历算法</h4><h5><a id="1__81"></a>（1） 深度优先搜索</h5><ul><li><p>递归遍历</p><ul><li>领接表</li></ul> <p><strong>思路：</strong> 取当前节点的firstarc指针，然后对其后序的节点进行遍历，遇到非空节点且未被访问，进行递归处理</p> <p><strong>代码：</strong></p> <pre><code class="language-c">int visited[maxsize] = {0};		//标记访问数组
 
//深度优先遍历DFS  递归实现 
void DFS_AGraph(AGraph *G, int i){//从顶点i深度遍历树

	ArcNode *p;
	printf(&quot;%d&quot;, G-&gt;adjlist[i].data);
	visited[i] = 1;
	//取领结表的表结点的第一个值，然后分别对其的边节点进行深度优先遍历 
	p = G-&gt;adjlist[i].firstarc;
	while(p!=NULL){
		if(visited[p-&gt;adjvex] == 0)
			DFS_AGraph(G, p-&gt;adjvex);
		p = p-&gt;next; 
	} 
} 

//如果是非连通图（这里可以用来计算连通图个数） 
void DFS_AGraph_Travel(AGraph *G){
	int i = 0;
	for(i = 0; i &lt; G-&gt;vexnum; i++){
		visited[i] = 0;
	}
	for(int i = 0; i &lt; G-&gt;vexnum; i++){
		if(visited[i] == 0){
			DFS_AGraph(G, i);
		}
	}
} 
</code></pre><ul><li>领接矩阵</li></ul> <p><strong>代码：</strong></p> <pre><code class="language-c">//深度优先遍历领接矩阵 递归实现 DFS 
int visited[maxsize] = {0};

void DFS_MGraph(MGraph *G, int v){
	int i;
	
	visited[v] = 1;
	printf(&quot;%d   &quot;, G-&gt;vex[v]);
	
	for(i = 0; i &lt; G-&gt;vexnum; i++){
		if(G-&gt;edge[v][i] == 1 &amp;&amp; visited[i] == 0){
			DFS_MGraph(G, i); 
		}
	} 
} 
</code></pre></li><li><p>非递归遍历</p><ul><li>领接表</li></ul> <p><strong>思路：</strong> 这里需要注意的时，我们只需要取当前的节点的第一个未被访问的节点，其他节点后序再访问</p> <p><strong>代码：</strong></p> <pre><code class="language-c">//深度优先遍历DFS 非递归实现

int visited[maxsize] = {0};

void DFS_AGraph2(AGraph *G, int v){
	int stack[maxsize];
	int top = -1, k;
	ArcNode *p = NULL;
	
	printf(&quot;%d  &quot;, G-&gt;adjlist[v].data);			//访问节点，并入栈 
	stack[++top] = v;
	visited[v] =  1;
	
	while(top != -1){
		k = stack[top];		//取栈顶元素，然后取其顶点的第一条边 
		p = G-&gt;adjlist[k].firstarc;
		
		while(p != NULL &amp;&amp; visited[p-&gt;adjvex] != 0){//一直往后找到第一个未被访问的节点 
			p = p-&gt;next;
		}
		if(!p){		//如果该顶点的邻接表都未找到，说明已经全部访问完，出栈
			top--;
		}
		else{			//找到了则入栈
			printf(&quot;%d  &quot;, G-&gt;adjlist[p-&gt;adjvex].data);
			stack[++top] = p-&gt;adjvex;
			visited[p-&gt;adjvex] = 1;
		}
	}
} 
</code></pre><ul><li>领结矩阵</li></ul> <p><strong>代码：</strong></p> <pre><code class="language-c">//深度优先遍历 非递归算法
int visited[maxsize] = {0};

void DFS_MGraph2(MGraph *G, int v){
	int stack[maxsize];
	int top = -1, i,k;
	
	visited[v] = 1;
	stack[++top] = v;
	printf(&quot;%d &quot;, G-&gt;vex[v]);
	
	while(top != -1){
		k = stack[top];
		for(i = 0; i &lt; G-&gt;vexnum; i++){
			if(G-&gt;edge[k][i] == 1 &amp;&amp; visited[i] == 0){
				stack[++top] = i;
				visited[i] = 1;
				printf(&quot;%d &quot;, G-&gt;vex[i]);
				break;					//找到之后跳出循环 ,不然就不是深搜了 
			}
		}
		if(i == G-&gt;vexnum) top--; 	//这里说明顶点k的所有相邻节点都遍历过，直接弹出栈 
	}
} 
</code></pre></li></ul><h5><a id="2_225"></a>（2）广度优先搜索</h5><ul><li>领接表</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">//领接表图的广度优先遍历  BFS
int visited[maxsize] = {0};		//标记访问数组

void BFS_AGraph(AGraph *G, int i){
	int j;
	ArcNode *p;
	int queue[maxsize], front, rear;	//通过队列实现
	front = rear = -1; 
	
	printf(&quot;%d  &quot;, G-&gt;adjlist[i].data);	//访问当前节点并入队 
	visited[i] = 1;
	queue[++rear] = i;
	
	while(rear != front){//当队列不为空时
	
		j = queue[++front];		//出队并对其边节点进行访问 
		p = G-&gt;adjlist[j].firstarc;
		while(p){
			if(visited[p-&gt;adjvex] == 0){
				printf(&quot;%d  &quot;, G-&gt;adjlist[p-&gt;adjvex].data);
				queue[++rear] = p-&gt;adjvex;
				visited[p-&gt;adjvex] = 1;
			}
			p = p-&gt;next;
		} 
	}
	
} 

//如果是非连通图
void BFS_AGraph_Travel(AGraph *G){
	int i = 0;
	for(i = 0; i &lt; G-&gt;vexnum; i++){
		visited[i] = 0;
	}
	for(int i = 0; i &lt; G-&gt;vexnum; i++){
		if(visited[i] == 0){
			BFS_AGraph(G, i);
		}
	}
} 
</code></pre><ul><li>领结矩阵</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">//广度优先遍历 领接矩阵 BFS
void BFS_MGraph(MGraph *G, int v){
	int queue[maxsize];
	int rear = -1, front = -1;
	int j,i;
	
	printf(&quot;%d   &quot;, G-&gt;vex[v]);		//访问节点并入队
	visited[v] = 1;
	queue[++rear] = v;
    
	while(rear != front){//队列不为空时
		i = queue[++front];		//取队首节点，然后不断访问其所在行不为0且未访问过的值
		for(j = 0; j &lt; G-&gt;vexnum; j++){
			if(G-&gt;edge[i][j] == 1 &amp;&amp; visited[j] == 0){
				visited[j] = 1;
				printf(&quot;%d   &quot;, G-&gt;vex[j]);
				queue[++rear] = j;
			}
		}
	}
}

</code></pre><h4><a id="t5"></a><a id="4_306"></a>4、拓扑排序</h4><h5><a id="_308"></a>概念</h5><p><strong>AOV网</strong>：<strong>顶点</strong>表示<strong>活动</strong>，<strong>有向边</strong>表示活动之间的先后关系</p><p><strong>拓扑序列：</strong> 把AOV网中的所有节点的顶点排成一个线性序列，使每个活动的所有前驱节点都排在该活动的前边，<strong>求不出拓扑排序说明有环</strong>，拓扑排序未必唯一</p><h5><a id="_314"></a>拓扑排序实现</h5><ul><li>领接表</li></ul><p><strong>思路：</strong></p><ol><li>首先利用领接表求各个顶点的入度indegree，print数组存储拓扑序列</li><li>利用栈，将当前节点入度为0的节点入栈</li><li>当栈不为空时，循环遍历栈中元素，找到与栈中相连的节点，将其的相连的节点入度减1，并将入度为0的元素入栈</li><li>判断print中数组元素个数是否与领结表元素相同，相同则是拓扑排序，不相同存在环</li></ol><p><strong>代码：</strong></p><pre><code class="language-c">//拓扑排序

//小算法，求各顶点入度
void Count_InDegree_AGraph(AGraph *G, int *indegree){
	ArcNode *p;			//用来扫描每个顶点所发出的边
	int i, j,sum=0,k; 
	for(i = 0; i &lt; G-&gt;vexnum; i++){//计算每个顶点的入度
		sum = 0; 
		for(j = 0; j &lt; G-&gt;vexnum; j++){	//计算k这个节点的入度  遍历整个领接表 
		
			p = G-&gt;adjlist[j].firstarc;
			while(p != NULL){
				if(p-&gt;adjvex == i){		//在某个顶点找到了，sum++,并跳出循环 
					sum++;
					break;
				}
				p = p-&gt;next; 			//遍历该节点的所有弧 
			}
		}
		indegree[i] = sum;			//遍历完整个图后，sum便是该顶点的入度 
	}
}

bool TopologicalSort(AGraph *G, int print[]){
	int stack[maxsize];
	int indegree[G-&gt;vexnum]={0};
	ArcNode *p = NULL;
	int top = -1, count = 0,i = 0;		//count计算当前已经输出的顶点数 
	
	Count_InDegree_AGraph(G,indegree);//计算入度，并将入度为0的顶点入栈 
	for(i = 0; i &lt; G-&gt;vexnum; i++){
		if(indegree[i] == 0){
			stack[++top] = i;
		} 
	}
	
	while(top != -1){
		i = stack[top--];			//取当前栈顶元素并出栈
		print[count++] = i;			//记录当前拓扑序列
		
		p = G-&gt;adjlist[i].firstarc;		
		while(p != NULL){			//	判断当前节点所连接的节点入度减1，并且将入度为0的元素入栈 
			if(!(--indegree[p-&gt;adjvex])){
				stack[++top] = p-&gt;adjvex;
			}
			p = p-&gt;next;
		} 
	}
	
	if(count &lt; G-&gt;vexnum){	//	排序失败，存在回路 
		return false;
	}
	else{					//排序成功 
		return true;
	} 
} 
</code></pre><ul><li>领接矩阵</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">// 拓扑排序

//小算法：求各顶点的入度
void Count_InDegree_MGraph(MGraph *G, int indegree[]){
	int i,j;
	memset(indegree,0,sizeof(indegree));
	for(i = 0; i &lt; G-&gt;vexnum; i++){
		for(j = 0; j &lt; G-&gt;vexnum; j++){
			if(G-&gt;edge[j][i] == 1)
				indegree[i]++;
		}
	}
} 

bool TopologicalSort(MGraph *G,int* print){
	int stack[maxsize];
	int top = -1, i,count = 0,k;
	int indegree[G-&gt;vexnum]={0};
	
	Count_InDegree_MGraph(G, indegree);
	for(i = 0; i &lt; G-&gt;vexnum; i++){
		if(indegree[i] == 0){
			stack[++top] = i;
		}
	}
	
	while(top != -1){
		k = stack[top--];
		print[count++] = k;
		for(i = 0; i &lt; G-&gt;vexnum; i++){
			if(G-&gt;edge[k][i] == 1){
				indegree[i]--;
				if(indegree[i] == 0){
					stack[++top] = i;
				}
			}
		}
	}
	
	if(count == G-&gt;vexnum) return true;
	else return false;
}
</code></pre><h4><a id="t6"></a><a id="5_435"></a>5、关键路径</h4><h5><a id="_437"></a>概念</h5><p><strong>AOE网：</strong> <strong>有向边表示</strong>一个工程中的各项<strong>活动</strong>，<strong>边上的权值</strong>表示活动的<strong>持续时间</strong>，<strong>顶点表示事件</strong>。</p><p>源点：表示整个工程的开始（入度为0）</p><p>汇点：表示整个工程的结束（出度为0）</p><p>**关键路径：**从源点到汇点的最长路径，关键路径决定了完成整个工程的所需时间</p><p>路径长度：路径上的各边权值之和</p><p>关键活动：关键路径上的活动</p><p>**事件Vj最早发生时间ve(j): ** 从源点v0到vj的最长路径长度</p><p>**事件Vj最晚发生时间vl(j): ** 保证汇点的最早发生时间不推迟的前提下事件vj允许的最迟开始时间，等于ve（n-1)减去vj到vn-1的最长路径长度</p><p><strong>活动ai最早发生时间e(ai) ：e(ai) = ve(j)</strong></p><p><strong>事件ai最早发生时间l(ai): l(ai) = vl(k)-weight(&lt;j,k&gt;</strong></p><h5><a id="_459"></a>求关键路径</h5><ol><li>对AOE网进行拓扑排序，按拓扑排序求出各顶点事件的最早发生时间ve</li><li>按拓扑逆序求出各顶点事件的最迟发生时间vl</li><li>根据ve和vl的值，求出各活动的最早开始时间e(i)与最迟开始时间l(i)<strong>,如果e(i)=l(i),则i是关键活动</strong></li></ol><h4><a id="t7"></a><a id="6_465"></a>6、最短路径问题</h4><h5><a id="1__467"></a>(1) 单源最短路径</h5><h6><a id="BFS__469"></a>BFS 无权图</h6><p><strong>思路：</strong></p><ul><li>整理思路与BFS思路一致，先将源点入队列，然后对相邻的边进行遍历，随之入队</li><li>此外增加三个数组 <ul><li>dist[]保存源点到某点的最短路径</li><li>path[]保存当前节点的最短路径中前一个节点的信息</li><li>visited[]判断当前节点是否并入最短路径</li></ul></li><li>整体实现方法为： <ol><li>初始化数组dist,path,visited</li><li>源点能够到其他节点的边进行判断，更新dist，path,visited</li><li>源点入队列，循环判断</li><li>取队头元素，判断其相邻的边是否存在，如果存在是否被访问过，如果都没有，则并入最短路径，更新dist,path,visited数组，并且将当前节点入队，继续循环判断</li></ol></li></ul><p><strong>领接表实现</strong></p><pre><code class="language-c">//BFS实现单源最短路径
void BFS_MIN_Distance(AGraph *G, int v, int dist[], int path[]){
	int visited[G-&gt;vexnum] = {0};
	int queue[G-&gt;vexnum];
	int front = -1, rear = -1;
	int i,j;
	ArcNode *p; 
	
	for(i=0; i&lt;G-&gt;vexnum; i++){		//初始化dist和path数组 
		dist[i] = maxnum;
		path[i] = -1;
	}
	
	dist[v] = 0;					//源点入队列 
	queue[++rear] = v;
	visited[v] = 1;
	
	while(rear != front){
		
		j = queue[++front];		//队头出队
		p = G-&gt;adjlist[j].firstarc;	//取领接表的第一个节点
		
		while(p){						//遍历 
			if(visited[p-&gt;adjvex] == 0){	//未被访问加入队列，加入最短路径 
				visited[p-&gt;adjvex] = 1;
				dist[p-&gt;adjvex] = dist[j] + 1;
				path[p-&gt;adjvex] = j;
				queue[++rear] = p-&gt;adjvex;
			}
			p= p-&gt;next;				//继续广度优先遍历 
		} 
	} 
} 
</code></pre><p><strong>领接矩阵实现</strong></p><pre><code class="language-c">//最短路径算法，BFS实现
void BFS_MIN_Distance1(MGraph *G, int v, int dist[], int path[]){
	int visited[G-&gt;vexnum] = {0};
	int queue[G-&gt;vexnum];
	int front = -1, rear = -1;
	int i,j,k;
	
	for(i = 0; i &lt; G-&gt;vexnum; i++){	//初始化dist和path数组 
		dist[i] = maxnum;
		path[i] = -1;
	}
	
	dist[v] = 0;				//顶点v入队 
	queue[++rear] = v;
	visited[v] = 1; 
	
	while(rear != front){
		k = queue[++front];		//出队
		for(i=0; i &lt; G-&gt;vexnum; i++){
			if(G-&gt;edge[k][i] != 0 &amp;&amp; visited[i] == 0){	//存在边，并且未被访问，加入队列以及最短路径 
				queue[++rear] = i;
				dist[i] = dist[k]+1;
				path[i] = k;
				visited[i] = 1; 
			}
		} 
	} 
} 
</code></pre><h6><a id="Dijstra__557"></a>Dijstra带权图\\无权图 对于负权图无法求解</h6><p><strong>思路：</strong></p><ul><li>增加三个数组 <ul><li>dist[]保存源点到某点的最短路径</li><li>path[]保存当前节点的最短路径中前一个节点的信息</li><li>visited[]判断当前节点是否并入最短路径</li></ul></li><li>实现思路： <ol><li>先初始化dist，path，visited数组</li><li>然后将源点的邻接边信息加入到dist数组中并跟新path数组，标记当前节点已经并入最短路径</li><li>循环n-1，先从dist数组中选择最小的路径并入最短路径当中</li><li>然后在加入前面选择的边之后是否需要更新当前的dist数组，和path数组</li></ol></li></ul><p><strong>领接表实现</strong></p><pre><code class="language-c">// dijstra单源最短路径，领接表实现
void Dijstra_AGraph(AGraph *G, int v, int dist[], int path[]){
	int visited[G-&gt;vexnum] = {0};
	int i,j,k,min,temp;
	ArcNode *p = G-&gt;adjlist[v].firstarc;
	
	for(i=0; i&lt;G-&gt;vexnum; i++){		//初始化 
		dist[i] = maxnum;
		path[i] = -1;
	}
	
	while(p!=NULL){					//第一次先将顶点v的相邻节点并入最短路径 
		dist[p-&gt;adjvex] = p-&gt;info;
		path[p-&gt;adjvex] = v;
		p = p-&gt;next;
	}
	visited[v] = 1; 
	
	for(i=0; i&lt;G-&gt;vexnum-1; i++){		//然后再依次判断n-1次 
		min = maxnum;
		for(j = 0; j &lt; G-&gt;vexnum; j++){	//在目前最短路径中找到最小值 
			if(visited[j]==0 &amp;&amp; dist[j] &lt; min){
				min = dist[j];
				k = j;
			}
		}
		visited[k] = 1;					//并入最短路径
		p = G-&gt;adjlist[k].firstarc;		//更新权值 
		while(p){
			temp  = p-&gt;adjvex;
			if(visited[temp]==0 &amp;&amp; dist[k]+p-&gt;info &lt; dist[temp]){
				dist[temp] = dist[k]+p-&gt;info;
				path[temp] = k;
			}
			p = p-&gt;next;
		} 
	} 	
} 
</code></pre><p><strong>领接矩阵实现</strong></p><pre><code class="language-c">//最短路径算法，dijstra算法实现
void Dijstra(MGraph *G, int v, int dist[], int path[]){
	int visited[G-&gt;vexnum] = {0};
	int i,j,k,min;
	
	for(i = 0; i &lt; G-&gt;vexnum; i++){		//初始化dist数组和path数组 
		dist[i] = G-&gt;edge[v][i];
		if(dist[i] &lt; max){
			path[i] = v;
		}
		else{
			path[i] = -1;
		}
	}
	
	visited[v] = 1;
	for(i = 0; i &lt; G-&gt;vexnum-1; i++){			//遍历n-1次 
		min = max;			
		for(j = 0; j &lt; G-&gt;vexnum; j++){			//从dist数组中找到最小并入最短路径 
			if(visited[j] == 0 &amp;&amp; dist[j] &lt; min){
				min = dist[j];
				k = j;
			}
		}
		visited[k] = 1;
		for(j = 0; j &lt; G-&gt;vexnum; j++){			//判断是否需要更新路径 
			if(visited[j]==0 &amp;&amp; dist[k]+G-&gt;edge[k][j] &lt; dist[j]){
				dist[j] = dist[k]+G-&gt;edge[k][j];
				path[j] = k;
			}
		}
	}
}
</code></pre><h5><a id="2_654"></a>（2）各顶点之间最短路径</h5><h6><a id="Floy__656"></a>Floy 不能解决带有负权回路的图</h6><p><strong>思路：</strong></p><ol><li>增加两个二维辅助数组path[][]，A[][]，path最短路径之间经过的节点，A存放最短路径</li><li>初始化path和数组A</li><li>每次增加一个节点，判断是否需要更新路径，三重循环</li></ol><p><strong>代码：</strong></p><pre><code class="language-c">//Floy算法实现
void Floy(MGraph *G, int path[][maxsize], int A[][maxsize]){
	int i,j,k;
	for(i = 0; i &lt; G-&gt;vexnum; i++){		//初始化 
		for(j = 0; j &lt; G-&gt;vexnum; j++){
			path[i][j] = -1;
			A[i][j] = G-&gt;edge[i][j];
		}
	}
	for(k=0;k &lt; G-&gt;vexnum; k++){		//floy算法关键步骤 
		for(i = 0; i &lt; G-&gt;vexnum; i++){		
			for(j = 0; j &lt; G-&gt;vexnum; j++){
				if(A[i][j] &gt; A[i][k]+A[k][j]){		//增加k作为中间节点是否会增加最短路径长度 
					path[i][j] = k;
					A[i][j] = A[i][k]+A[k][j];
				}
			}
		}
	} 
}
</code></pre><h4><a id="t8"></a><a id="7_689"></a>7、最小支撑树</h4><h5><a id="1Prim_691"></a>（1）Prim算法</h5><p><strong>思路：</strong></p><ol><li>基本与dijstra算法一致，先确定两个数组，一个visited，lowcost数组</li><li>先对起点所连接的边进行初始化赋值，然后遍历n-1次，分别从lowcost中找到最小边权值，然后加入到最小生成树之中，再判断是否需要对最小生成树进行更新。</li><li>更新的判断条件与最短路径的dijstra算法不一样，这里只需要比较的权值大小即可。</li></ol><p><strong>代码：</strong></p><p><strong>邻接表实现</strong></p><pre><code class="language-c">// Prim 算法，最小支撑树，领结表实现
void Prim_AGraph(AGraph *G, int v, int &amp;sum){
	int lowcost[G-&gt;vexnum];
	int visited[G-&gt;vexnum];
	int i,j,k,min,temp;
	
	for(i=0; i &lt; G-&gt;vexnum; i++){		//初始化lowcost数组 和visited数组 
		lowcost[i] = maxnum;
		visited[i] = 0;
	} 
	
	ArcNode *p = G-&gt;adjlist[v].firstarc;
	while(p!=NULL){				//将源点所连接的边赋值给lowcost数组 
		temp = p-&gt;adjvex;
		lowcost[temp] = p-&gt;info;
		p = p-&gt;next;
	}
	visited[v] = 1;
	
	for(i = 0; i &lt; G-&gt;vexnum-1; i++){
		min = maxnum;
		for(j=0; j &lt;G-&gt;vexnum; j++){
			if(visited[j]==0 &amp;&amp; lowcost[j] &lt; min){
				min = lowcost[j];
				k = j;
			}
		}
		sum+=lowcost[k];
		visited[k] = 1;
		p = G-&gt;adjlist[k].firstarc;
		while(p!=NULL){
			int temp = p-&gt;adjvex;
			if(visited[temp]==0 &amp;&amp; p-&gt;info &lt; lowcost[temp]){
				lowcost[temp] = p-&gt;info;
			}
			p = p-&gt;next;
		}
	} 
	printf(&quot;最小支撑树的权值之和为%d&quot;,sum);
} 
</code></pre><p><strong>领接矩阵实现</strong></p><pre><code class="language-c">//最小生成树算法，prim算法实现 领接矩阵 基本和dijstra一样 
void Prim(MGraph *G, int v, int &amp;sum){
	int lowcost[G-&gt;vexnum];
	int visited[G-&gt;vexnum];
	int i,j,k,min;
	sum = 0;
	for(i=0; i &lt; G-&gt;vexnum; i++){		//初始化lowcost数组 和visited数组 
		lowcost[i] = G-&gt;edge[v][i];
		visited[i] = 0;
	} 
	visited[v] = 1;
	
	for(i = 0; i &lt; G-&gt;vexnum-1; i++){	//遍历n-1次找到n-1条最短边构成最小支撑树 
		min = maxnum;
		for(j=0; j &lt; G-&gt;vexnum; j++){		//在目前的lowcost中找到最小的权值加入最小支撑树 
			if(visited[j]==0 &amp;&amp; lowcost[j] &lt; min){
				min = lowcost[j];
				k = j;
			}
		}
		sum += lowcost[k];					//更新最小支撑树的权值和，标记已经加入最小支撑树的顶点 
		visited[k] = 1;
		for(j=0; j &lt; G-&gt;vexnum; j++){		//更新lowcost数组 
			if(visited[j]==0 &amp;&amp; G-&gt;edge[k][j] &lt; lowcost[j]){
				lowcost[j] = G-&gt;edge[k][j];
			}
		}
	}
	printf(&quot;当前最小生成树的权值之和为%d&quot;, sum);
} 
</code></pre><h5><a id="2kruskal_781"></a>（2）kruskal算法</h5><p><strong>思路：</strong></p><ol><li>并查集的思路，首先创建并查集，构建寻找根节点的函数，以及自定义比较函数</li><li>先对并查集中的边权值按照从小到大的方式进行排序，排好序后根据边的个数进行遍历</li><li>每次选取边权值最小的节点加入连通分量中，如果起点和终点的连通分量一致，说明加入这条边存在环，不应该加入，所以直接跳过，如果起点和终点的连通分量不一致，即两个点的根节点不同，则说明加入当前较短边不存在环，可以加入</li></ol><p><strong>代码：</strong></p><pre><code class="language-c">//最小生成树  kruskal 
typedef struct node{	//定义一条边，起点、终点和权值 
	int from;
	int to;
	int weight;
}node; 

typedef struct EdgeGraph{
	node edge[maxsize];		//图 
	int vnum, anum;			//顶点数和边数 
}EdgeGraph;

int find(int parent[], int x){	//查找根节点 
	int  t = x;
	while(parent[t]!=-1){
		t = parent[t];
	}	
	return t;
} 

int cmp(const void *a, const void *b){		//qsort自定义排序，这里是递增排序 
	return ((node*)a)-&gt;weight - ((node*)b)-&gt;weight;
}

int kruskal(EdgeGraph *G, int &amp;sum){	//算法实现 
	int parent[maxsize];
	int i,a,b;
	for(i=0; i &lt; maxsize; i++){
		parent[i] = -1;
	} 
	
	qsort(G-&gt;edge, G-&gt;anum, sizeof(node),cmp); //对边进行递增排序
	for(i=0; i &lt; G-&gt;anum; i++){
		a = find(parent,G-&gt;edge[i].from);	//找到所在生成树的根节点 
		b = find(parent,G-&gt;edge[i].to);
		if(a!=b){							//两个连通分量 
			parent[a] = b;
			sum+=G-&gt;edge[i].weight;			//合并，并计算最小连通分量 
		} 
	}
	printf(&quot;最小生成树的权值为：%d&quot;,sum);
} 
</code></pre><h4><a id="t9"></a><a id="_836"></a></h4></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const h=n(a,[["render",r]]);export{c as __pageData,h as default};
