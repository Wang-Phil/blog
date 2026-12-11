import{_ as n,o as e,c as i,a2 as a}from"./chunks/framework.DZ4hGonn.js";const k=JSON.parse('{"title":"22 计学","description":"","frontmatter":{"title":"22 计学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127215675","date":"2022-10-09 19:21:46"},"headers":[],"relativePath":"tech/csdn/127215675.md","filePath":"tech/csdn/127215675.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/127215675.md"};function o(d,t,s,p,c,l){return e(),i("div",null,[...t[0]||(t[0]=[a(`<h1 id="_22-计学" tabindex="-1">22 计学 <a class="header-anchor" href="#_22-计学" aria-label="Permalink to &quot;22 计学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127215675" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p>1、二叉链表，输出从根节点开始到q节点的路径</p><pre><code class="language-cpp">void SearchNode(tree root, Node *p,tree stack[],int top){
	//通过一个辅助栈来实现，后序非递归遍历中，如果使用栈，则如果找到了某一个节点，则当前栈中保存的就是其祖先节点
	//我们使用递归遍历，在遍历的过程中，将其中的元素入栈，如果左右子树都没找到则出栈 ，最后剩下栈中元素就是其节点到根节点的路径 
	if(root != NULL){
		stack[++top] = root; 
		if(root-&gt;data == p-&gt;data){
			return;
		}
		else{
			SearchNode(root-&gt;lchild,p,stack,top);//未找到节点，左子树寻找 
			SearchNode(root-&gt;rchild,p,stack,top);//未找到节点，右子树寻找 
			stack[top--];						//都未找到，则进行出栈 
		}
	}
}

//后序非递归遍历（没用栈，只是用数组模拟栈） 
void SearchNode1(tree root, Node *p){
	tree stack[100];
	int top = -1;
	Node *r = NULL;
	tree work = root;
	while(work != NULL || top != -1){//当栈为空，或者工作节点为空 
		if(work != NULL){
			stack[++top] = work;
			work = work-&gt;lchild;
		}
		else{
			work = stack[top]; 
			if(work-&gt;rchild!=NULL &amp;&amp; work-&gt;rchild != r){//如果右子树存在且没有被访问过 
				work = work-&gt;rchild;
			}
			else{//右子树已经被访问过 ，则进行出栈 
				if(work-&gt;data == p-&gt;data){
					break;
				}
				top--;
				r = work;		//记录最近访问过得节点 
				work = NULL;
			} 
		}
	}
	while(top != -1)
		printf(&quot;%d&quot;,stack[top--]-&gt;data); 
} 
</code></pre><p>2、有向无回路，n个顶点，e条边，求某个顶点到每个顶点的最短路径按非增排序</p><pre><code class="language-cpp">#include&lt;stdio.h&gt;
#define INF 1000000

//领接表结构体 
typedef struct{
	int Vex[100];			//顶点表 
	int Edge[100][100];		//边表 
	int vexnum,arcnum;		//边个数以及弧个数 
}MGraph;



//有向无回路，n个顶点，e条边，求某个顶点到每个顶点的最短路径按非增排序 

void dijkstra(MGraph G, int v){
	int dist[G.vexnum];
	int path[G.vexnum] = {-1};		//最短路径的前一个顶点
	int final[G.vexnum]= {0};		//是否并入最短路径
	
	for(int i = 0; i &lt; G.vexnum; i++){//初始化final数组 
		dist[i] = G.Edge[v][i];
		if(G.Edge[v][i] &lt; INF){
			path[i] = v;
		}
	}
	final[v] = 1;			//起始点并入最短路径
	for(int i = 0;i &lt; G.vexnum-1; i++){//共寻找n-1次
		
		int min = INF;
		int k; 		
		for(int j = 0; j &lt; G.vexnum; j++){//在dist找到最小的并入最短路径 
			if(final[j] == 0 &amp;&amp; min &gt; dist[j]){
				min = dist[j];
				k = j;
			}
		}
		final[k] = 1;  //最小值的点并入最短路径
		
		for(int j = 0; j &lt; G.vexnum; j++){
			if(final == 0 &amp;&amp; (dist[k]+G.Edge[k][j]) &lt; dist[j]){//如果存在更短路径，进行更新 
				dist[j] = dist[k]+G.Edge[k][j]; 
				path[j] = k;
			}
		} 
	} 
	
	//这里已经找到了最短路径，下面进行非增排序,因为path与dist一一对应，所以根据dist数组大小排序时，需要对path数组也进行对应的交换
	//这里进行冒泡排序
	for(int i = 0; i &lt; G.vexnum; i++){
		for(int j = 0; j &lt; G.vexnum-i-1; j++){
			if(dist[j] &lt; dist[j+1]){
				
				int temp = dist[j];
				dist[j] = dist[j+1];
				dist[j+1] = temp;
				
				temp = path[j];
				path[j] = path[j+1];
				path[j+1] = temp;
			}
		}
	} 
	 
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const m=n(r,[["render",o]]);export{k as __pageData,m as default};
