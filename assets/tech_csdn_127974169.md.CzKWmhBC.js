import{_ as n,o as e,c as i,a2 as a}from"./chunks/framework.DZ4hGonn.js";const g=JSON.parse('{"title":"10 计专","description":"","frontmatter":{"title":"10 计专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127974169","date":"2022-11-21 22:44:04"},"headers":[],"relativePath":"tech/csdn/127974169.md","filePath":"tech/csdn/127974169.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/127974169.md"};function o(s,t,c,d,p,l){return e(),i("div",null,[...t[0]||(t[0]=[a(`<h1 id="_10-计专" tabindex="-1">10 计专 <a class="header-anchor" href="#_10-计专" aria-label="Permalink to &quot;10 计专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127974169" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="__1"></a>第一题 拓扑排序</h4><p>1、有向图G(V,E),具有n个顶点，以领接表的形式存储，设计一个算法，判断图中是否存在回路</p><p><strong>思路：</strong></p><ul><li>拓扑排序判断是否存在环，如果拓扑序列最后个数与顶点个数相等，则说明存在环</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct ArcNode{		//边结点 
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

//拓扑排序判断是否有回路
void Indgree(AGraph *G, int in[]){
	
	for(int i=0; i &lt; G-&gt;vexnum; i++){		//入度数组初始化 
		in[i] = 0;
	}
	
	for(int i=0; i &lt;G-&gt;vexnum; i++){		//遍历领接表，计算入度 
		ArcNode *p = G-&gt;adjlist[i].firstarc;
		while(p != NULL){
			in[p-&gt;adjvex]++;
			p = p-&gt;next;
		} 
	}
}

bool iscicle(AGraph *G, int tp[]){	//tp记录拓扑序列 
	int in[G-&gt;vexnum];
	int stack[G-&gt;vexnum];
	int top = -1,i,count=0,k;				//count记录拓扑序列个数 
	ArcNode *p; 
	
	Indgree(G, in);		//计算入度
	for(i=0; i &lt; G-&gt;vexnum; i++){		//将入度为0的顶点入栈 
		if(in[i] == 0){
			stack[++top] = i;
		}
	} 
	
	while(top != -1){			//栈不空，循环 
		k = stack[top--];
		tp[count++] = k;		//记录拓扑序列 
		p = G-&gt;adjlist[k].firstarc;
		while(p!=NULL){		//将入度为0连接的边的入度减1 
			in[p-&gt;adjvex]--; 
			if(in[p-&gt;adjvex] == 0){	//入度为0，入栈 
				stack[++top] = p-&gt;adjvex; 
			}
			p = p-&gt;next;
		}
	} 
	
	if(count == G-&gt;vexnum){			//不存在环
		printf(&quot;不存在环&quot;); 
		return true;
	} 
	else return false;				//存在环 
} 
</code></pre><h3><a id="t2"></a><a id="_75"></a>程序设计</h3><h4><a id="t3"></a><a id="_76"></a>第一题</h4><p>1、将0元素移动到数组A的后面， 非0元素移动到数组A的前面<br><strong>思路：</strong></p><ul><li>前移k个数不需要的数（0）</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">void move(int A[], int n){
	int i,k=0;				//k为非0元素个数 
	for(i=0; i &lt; n; i++){
		if(A[i]!=0){		//非0元素前移 
			A[k++] = A[i];
		}
	} 
	for(i=k; i &lt; n; i++){
		A[i] = 0;
	} 
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const _=n(r,[["render",o]]);export{g as __pageData,_ as default};
