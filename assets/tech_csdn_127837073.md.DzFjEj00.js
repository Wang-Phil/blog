import{_ as n,o as i,c as e,a2 as a}from"./chunks/framework.DZ4hGonn.js";const m=JSON.parse('{"title":"18 计专","description":"","frontmatter":{"title":"18 计专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127837073","date":"2022-11-13 20:49:44"},"headers":[],"relativePath":"tech/csdn/127837073.md","filePath":"tech/csdn/127837073.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/127837073.md"};function s(o,t,d,l,p,x){return i(),e("div",null,[...t[0]||(t[0]=[a(`<h1 id="_18-计专" tabindex="-1">18 计专 <a class="header-anchor" href="#_18-计专" aria-label="Permalink to &quot;18 计专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127837073" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>数据结构</h4><p>1、自由数（无环连通图），T = (V,E)的直径是书中所有顶点之间最短路径的最大值，设计一个一个时间复杂度尽可能第的算法求T的直径</p><p><strong>思路：</strong></p><ol><li>先从任意一个顶点找到该顶点最短路径中最长的一个，这个点为直径的某个端点</li><li>然后再从这个顶点出发，再进行一次BFS,求出距离该顶点最短路径最长的一个，该顶点为直径的另一端</li><li>返回两个顶点的路径长度，就是自由树的直径</li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct ArcNode{		//边节点 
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

int MaxLenBFS(AGraph *G, int v, int dist[]){
	int visited[maxsize] = {0};
	int queue[maxsize];
	int front = -1, rear = -1,i,k,temp,max=0;
	ArcNode *p = G-&gt;adjlist[v].firstarc;
	
	for(i = 0; i &lt; G-&gt;vexnum; i++){
		dist[i] = -1;
	}
	
	queue[++rear] = v;
	visited[v] = 1;
	dist[v] = 0;
	
	while(rear != front){
		k = queue[++front];
		p = G-&gt;adjlist[k].firstarc;
		while(p!=NULL){
			temp = p-&gt;adjvex;
			if(visited[temp]==0){
				queue[++rear] = temp;
				visited[temp] = 1;
				dist[temp] = dist[k] + 1; 
 			}
 			p = p-&gt;next;
		}
	}
	
	for(i=0; i &lt; G-&gt;vexnum; i++){
		if(dist[i]&gt;dist[max]){
			max = i;
		}
	} 
	return max;			//返回端点 
} 

int Diameter(AGraph *G){
	int dist[maxsize];
	int first = MaxLenBFS(G,0,dist);
	int last = MaxLenBFS(G,first,dist);
	printf(&quot;直径为：%d&quot;,dist[last]); 
	return dist[last];					//返回直径长度 
} 
</code></pre><h3><a id="t1"></a><a id="_71"></a>程序设计</h3><p>1、已知数组ax[100]和ay[100]中分别保存了平面上100个点的横坐标和纵坐标，假定其中任意三个点均可以构成三角形<br> 编写代码，求100个点组成的所有三角形中面积最大三角形以及面积，输出面积最大的三角形的各顶点坐标以及面积值，满足条件的面积可能有多组</p><p><strong>思路：</strong></p><ol><li>需要一个函数求两点之间的长度</li><li>需要一个函数求三条边的所围成三角形面积</li><li>需要一个三维数组保存多个最大值面积</li><li>需要三重for循环找到三个不一样的顶点</li><li>需要一个max保存当前的最大值</li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">double dist(int x1, int y1, int x2, int y2){		//求两点之间的距离 
	return (double)sqrt((x1-x2)*(x1-x2)+(y2-y1)*(y2-y1));
} 

double area(int x1, int x2, int x3, int y1, int y2, int y3){		//求三条边所围成的面积 
	double a,b,c,s;
	a = dist(x1,y1,x2,y2);
	b = dist(x1,y1,x3,y3);
	c = dist(x2,y2,x3,y3);
	s = (a+b+c)/2;
	return (double)sqrt(s*(s-a)*(s-b)*(s-c));
}

void maxtri(int ax[100], int ay[100]){
	int i,j,k;
	int maxt[100][3][2];			//三维数组保存可能的多个最大值 
	int size=0;						//size是当前面积最大值的个数 
	double max=0;					//max是当前面积最大值 
	double S;
	for(i=0; i &lt;= 97; i++){
		for(j=i+1; j &lt;= 98; j++){
			for(k=j+1; k &lt;= 99; k++){		//三重for循环找到三个不同顶点 
				S = area(ax[i],ax[j],ax[k],ay[i],ay[j],ay[k]);
				if(S&gt;=max){			//面积变大或者相等需要更新maxt数组 
					if(S&gt;max){
						size = 0;
					}
					max = S;
					maxt[size][0][0] = ax[i];
					maxt[size][0][1] = ay[i];
					maxt[size][1][0] = ax[j];
					maxt[size][1][1] = ay[j];
					maxt[size][2][0] = ax[k];
					maxt[size][2][1] = ay[k];
					size++;
				}
			}
		}
	}
	printf(&quot;最大面积为%f\\n&quot;,max);
	for(i = 0; i &lt; size; i++){
		for(j =0;j &lt; 3; j++){		//三重for循环输出当前最大值，以及对应的下标 
			for(k=0; k &lt; 2; k++){
				printf(&quot;%d  &quot;,maxt[i][j][k]);
			}
			printf(&quot;\\n&quot;);
		}
		printf(&quot;\\n\\n&quot;);
	} 
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const u=n(r,[["render",s]]);export{m as __pageData,u as default};
