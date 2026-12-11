import{_ as t,o as i,c as e,a2 as a}from"./chunks/framework.DZ4hGonn.js";const v=JSON.parse('{"title":"图的基本操作","description":"","frontmatter":{"title":"图的基本操作","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127097000","date":"2022-09-28 21:08:34"},"headers":[],"relativePath":"tech/csdn/127097000.md","filePath":"tech/csdn/127097000.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/127097000.md"};function d(o,n,s,p,u,c){return i(),e("div",null,[...n[0]||(n[0]=[a(`<h1 id="图的基本操作" tabindex="-1">图的基本操作 <a class="header-anchor" href="#图的基本操作" aria-label="Permalink to &quot;图的基本操作&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127097000" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="_0"></a>图的基本操作</h2><h3><a id="t1"></a><a id="_1"></a>存储结构</h3><h4><a id="t2"></a><a id="_2"></a>领结矩阵</h4><pre><code class="language-cpp">//图的领接矩阵存储结构
#define INF 0x777777
#define MaxVertexNum 100            //顶点的最大数目
typedef char VertexType;            //顶点的数据类型
typedef int EdgeType;               //带权图中边上权值的数据类型

typedef struct 
{
    VertexType Vex[MaxVertexNum];               //顶点表
    EdgeType Edge[MaxVertexNum][MaxVertexNum];  //领接矩阵，边表
    int vexnum,arcnum;                          //图当前顶点数和弧数
}MGraph;
</code></pre><h4><a id="t3"></a><a id="_18"></a>领接表</h4><pre><code class="language-cpp">//图的邻接表存储结构，适合稀疏图

#define MaxVertexNum 100        //图中顶点数目的最大值
typedef int InfoType;           //网的边权值 
typedef char VertexType;        //顶点的数据类型
typedef int EdgeType;           //带权图中边上权值的数据类型

typedef struct ArcNode{         //边表节点
    int adjvex;                 //该弧所指向的顶点位置
    struct ArcNode *next;       //指向下一条弧的指针
    // InfoType info;              //网的边权值
}ArcNode;

typedef struct VNode{           //顶点表节点
    VertexType data;            //顶点信息
    ArcNode *first;             //指向第一条依附该节点的弧的指针
}VNode,AdjList[MaxVertexNum];

typedef struct{                 //邻接表
    AdjList vertices;           
    int vexnum,arcnum;          //图的顶点数和弧数
}ALGraph;                       //ALGraph是以邻接表存储的图类型
</code></pre><h3><a id="t4"></a><a id="_45"></a>遍历算法</h3><h4><a id="t5"></a><a id="_46"></a>广度优先遍历</h4><pre><code class="language-cpp">//图的广度优先遍历（用领接矩阵查找结果唯一）
bool visited[MaxVertexNum];

void visit(int v){
}

void BFSTraverse(MGraph G){                 //防止非连通图出现
    for(int i = 0; i &lt; G.vexnum; i++){
        visited[i] = 0;
    }
    for(int i = 0; i &lt; G.vexnum; i++){
        if(!visited[i]){
            BFS(G,i);
        }
    }
}

void BFS(MGraph G, int v){                  //领接矩阵遍历
    visit(v);                               //先访问初始顶点
    visited[v] = true;
    queue&lt;int&gt; Q;
    Q.push(v);
    while(!Q.empty()){                     //辅助队列实现
        int u = Q.front();
        Q.pop();
        for(int w = GetFirstNeighbor(G,u); w&gt;= 0; w = NextNeighbor(G,u,w)){
            if(visited[w] == false){
                visit(w);
                Q.push(w);
                visited[w] = true;
            }
        }
    }
}

</code></pre><h4><a id="t6"></a><a id="_85"></a>深度优先遍历</h4><pre><code class="language-cpp">//图的深度优先遍历，类似于输的先序遍历 领接矩阵实现
bool visited[MaxVertexNum];
void visit(int v){
}
void DFSTraverse(MGraph G){                 //防止非连通图出现
    for(int i = 0; i &lt; G.vexnum; i++){
        visited[i] = 0;
    }
    for(int i = 0; i &lt; G.vexnum; i++){
        if(!visited[i]){
            DFS(G,i);
        }
    }
}
void DFS(MGraph G,int v){
    visit(v);
    visited[v] = true;
    for(int w = GetFirstNeighbor(G,v); w&gt;= 0; w = NextNeighbor(G,v,w)){
        if(!visited[w]){
            DFS(G,w);
        }
    }
}

</code></pre><h3><a id="t7"></a><a id="_113"></a>最小生成树算法</h3><h4><a id="t8"></a><a id="Prim_114"></a>Prim算法（求最小生成树）</h4><pre><code class="language-cpp">//Prim算法
void Prim(MGraph G, int v0, int &amp;sum){
    //主要分为三大步骤
    //第一步：初始化边和lowcost数组
    //第二步：在lowcost数组找到最小值（未被访问过）
    //第三步：更新lowcost
    int lowcost[MaxVertexNum];           //存储对应的最小边权值
    int visit[MaxVertexNum] = {0};      //判断在是否被访问过
    sum = 0;                            //初始化sum为0      
    int min,k;                                         
    for(int i = 0; i &lt; MaxVertexNum; i++){
        lowcost[i] = G.Edge[v0][i];     //初始化lowcost，将其赋值为起点的各个边值
        }
        visit[v0] = 1;                      //v0已经被访问过
        for(int i = 0; i &lt; G.vexnum-1; i++){
            min = -100;                     //初始设min为最小值负数 
            for(int j = 0; j &lt; G.vexnum; j++){
                if(!visit[i] &amp;&amp; lowcost[j] &lt; min){
                    min = lowcost[j];       //找到目前的最小值
                    k = j;                  //目前最小值的边
                }
            }
        }
        // Print(visit[k],k,min);          //输出最小边
        visit[k] = 1;                   //将其加入已经访问集合中
        sum += min;                     //目前最小生成树的数值
        for(int j = 0; j &lt; G.vexnum; j++){//在新加入的边中判断是否需要更新侯选边
            if(visit[j] == 0 &amp;&amp; G.Edge[k][j] &lt; lowcost[j]){
                lowcost[j] = G.Edge[k][j];
            }
        }
}
</code></pre><h4><a id="t9"></a><a id="kruskal_150"></a>kruskal算法（克鲁斯卡尔算法）</h4><pre><code class="language-cpp">//克鲁斯卡尔算法krusal
typedef struct{
    int from, to;           //边的信息，起始点和终点
    int weight;             //边的权重
}Road;
struct EdgeGraph{
    VertexType vex[MaxVertexNum];       //顶点数据
    Road road[maxsize];                 //图的结构
    int Vnum, Anum;                     //顶点数和边数
};

int getRoot(int parent[],int v){        //找根节点
    int t = v;
    while(parent[t] &gt; -1){
        t = parent[t];
    }
    return t;
}

void sort(Road road[], int anum){   //对road进行排序

}


void OutPut(Road road){             //输出

}

void Kruskal(EdgeGraph G, int &amp;sum){
    //关键，如何判断边的两个顶点是否在两个连通分量当中，判断树是否有相同的根 
    //采用并查集的思想，重新构建图的结构
    sum = 0;
    sort(G.road,G.Anum);                 //对road进行排序
    int parent[MaxVertexNum];            //定义双亲
    for(int i = 0; i &lt; MaxVertexNum; i++){
        parent[i] = -1;
    } 
    for(int i = 0; i &lt; G.Anum; i++){    
        int a = getRoot(parent,G.road[i].from);     //找到所在生成树的根节点
        int b = getRoot(parent,G.road[i].to);
        if(a != b){                                 //如果确实是两个连通分量
            OutPut(G.road[i]);
            parent[a] = b;                          //合并两个数
            sum += G.road[i].weight;
        }
    }
}

</code></pre><h3><a id="t10"></a><a id="_202"></a>最短路径</h3><h4><a id="t11"></a><a id="_203"></a>单源最短路径</h4><h5><a id="BFS_204"></a>BFS（适用于无权图）</h5><pre><code class="language-cpp">//BFS实现  无权图
void BFS_MIN_Distance(MGraph G, int u){
    //从顶点u中找到到其他顶点的最短路径
    int visited[G.vexnum] = {0};          //标记是否被访问过
    int distance[G.vexnum];         //distance存放顶点到其他顶点的最短距离
    int path[G.vexnum];             //path存放最短路径是从哪个顶点过来的
    for(int i = 0; i &lt; G.vexnum; i++){
        distance[i] = maxsize;      //初始化最短距离为最大值
        path[i] = -1;               //都没有起始点
    }
    distance[u] = 0;                //自己到自己为0
    int queue[G.vexnum];            //初始化队列
    int rear = 0, front = 0;        //初始化队头队尾指针
    queue[rear++] = u;              //起点入队
    visited[u] = 1;

    while(rear != front){           //不为空时继续循环判断
        int w = queue[front++];     //取队头元素
        for(int v = GetFirstNeighbor(G,w); v &gt;= 0; v = NextNeighbor(G,w,v)){
            if(!visited[v]){        //如果没有被访问过
                queue[rear++] = v;  //入队
                visited[v] = 1;     //标记访问
                distance[v] = distance[w]+1;        //路径长度加1
                path[v] = w;        //最短路径的来源
            }
        }
    }
}
</code></pre><h5><a id="Dijkstra__236"></a>Dijkstra算法（迪杰斯特拉算法 适合带权图、无权图）</h5><pre><code class="language-cpp">//Dijkstra 迪杰斯特拉算法 有权图和无权图  但是对于带负权值不行
void Dijkstra(MGraph G, int v){
    //需要采用三个辅助数组
    //dist[v]  表示从初始顶点到点v最短路径
    //path[v]  表示在最短路径的前一个顶点
    //final[]  为标记数组，0表示没有并入最短路径，1表示已经并入最短路径

    /*算法主要步骤：
        1、初始化，将dist[]数组初始化为顶点v到其他顶点的最短距离，final设置为0，path全为-1
        2、从dist中选取最小一条边作为后一个并入的顶点，然后将final设置为1
        3、更新dist和path数组，比较当前顶点到其余顶点的距离加上dist[]是否要小于之前顶点的dist，如果是更新dist和path
        4、转为2继续选
    */
   int dist[G.vexnum] = {maxsize};
   int path[G.vexnum] = {-1};
   int final[G.vexnum] = {0};

    for(int i = 0; i &lt; G.vexnum; i++){  //初始化,将第一个顶点并入
        dist[i] = G.Edge[v][i];
        if(G.Edge[v][i] &lt; INF){
             path[i] = v;
        }
    }
    final[v] = 1;
    for(int i = 0; i &lt; G.vexnum-1; i++){        //关键步骤
        //从未加入最短路径中选取最小的加入
        int min = INF;
        int k = 0;
        for(int j = 0; j &lt; G.vexnum; j++){
            if(final[j] == 0 &amp;&amp; min &gt; dist[j]){
                min = dist[j];
                k = j;
            }
        }
        final[k] = 1;       //将k并入最短路径
        //比较dist数组，判断是否需要更新
        for(int j = 0;  j &lt; G.vexnum; j++){
            if(final[j] == 0 &amp;&amp; (dist[k]+G.Edge[k][j]) &lt; dist[j]){
                dist[j] = dist[k]+G.Edge[k][j];
                path[j] = k;
            }
        }
    }
}

</code></pre><h4><a id="t12"></a><a id="Floyd_285"></a>各顶点之间最短路径Floyd算法</h4><pre><code class="language-cpp">//各顶点之间的最短路径问题
// Floyd 算法（解决不了带负权值回路问题）
void Floyd(MGraph *G, int path[][maxsize], int A[][maxsize]){
    //path 存放每个顶点到其他顶点之间的最短路径
    //A    存放每个顶点到其他顶点最短路径之间需要经过的节点
    for(int i = 0; i &lt; G-&gt;vexnum; i++){     //初始化
        for(int j = 0; j &lt; G-&gt;vexnum; j++){
            A[i][j] = G-&gt;Edge[i][j];
            path[i][j] = -1;
        }
    }
    for(int k = 0; k &lt; G-&gt;vexnum; k++){     //增加0-n个顶点，判断是否有最短路径产生
        for(int i = 0; i &lt; G-&gt;vexnum; i++){
            for(int j = 0; j &lt; G-&gt;vexnum; j++){
                if(A[i][j] &gt; A[i][k] + A[k][j]){    //如果产生最短路径，则进行更新
                    A[i][j] = A[i][k] + A[k][j];
                    path[i][j] = k;
                }
            }
        }

    }
}
</code></pre><h3><a id="t13"></a><a id="_313"></a>拓扑排序</h3><h4><a id="t14"></a><a id="_314"></a>邻接表存储</h4><pre><code class="language-cpp">//拓扑排序 AOV网 有向无环图 顶点表示活动的网络
bool TopologicalSort(ALGraph G,int indegree[],int print[]){
    int stack[maxsize];
    int top = 0;
    int count = 0; //记录当前已经输出的顶点数
    for(int i = 0; i &lt; G.vexnum; i++){
        if(indegree[i] == 0){//入度为0的顶点入栈
            stack[top++] = i;
        }
    }
    while(top&gt;=0){
        int i = stack[top--];       //出栈
        print[count++] = i;
        for(ArcNode *p = G.vertices[i].first; p; p=p-&gt;next){        //邻接边入度全部减1，如果存在入度为0的，则入栈
            int v = p-&gt;adjvex;
            if(!(--indegree[v])){
                stack[top++] = v;
            }
        }
    }
    if(count &lt;G.vexnum){    //排序失败，存在回路
        return false;
    }
    else{                   //排序成功
        return true;
    }
}
</code></pre><h4><a id="t15"></a><a id="_345"></a>邻接矩阵存储</h4><pre><code class="language-cpp">//拓扑排序 AOV网 有向无环图 顶点表示活动的网络，领结矩阵
bool TopologicalSort(MGraph G,int indegree[],int print[]){
    //indegree记录当前顶点的入度和出度，print记录当前顶点的拓扑排序
    stack&lt;int&gt; S;
    for(int i = 0; i &lt; G.vexnum; i++){
        if(indegree[i] == 0){//将所有入度为0的顶点入栈
            S.push(i);
        } 
    }
    int count = 0;          //计数，记录当前已经输出的顶点数
    while(!S.empty()){
        int u = S.top();
        print[count++] = u;     //记录拓扑排序
        S.pop();
        for(int i = 0; i &lt; G.vexnum;i++){   //将所有i指向的顶点的入度减1，并将入度为0的顶点压入栈
            if(G.Edge[u][i] == 1){          
                indegree[i]--; 
                if(indegree[i] == 0){
                S.push(i);
                }
            }  
        } 
    }
    if(count &lt; G.vexnum){
        return false;       //排序失败，有向图中有回路
    }
    else{
        return true;        //拓扑排序成功
    }
}

</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const m=t(r,[["render",d]]);export{v as __pageData,m as default};
