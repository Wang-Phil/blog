import{_ as n,o as e,c as i,a2 as a}from"./chunks/framework.DZ4hGonn.js";const u=JSON.parse('{"title":"18 软专","description":"","frontmatter":{"title":"18 软专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127992145","date":"2022-11-23 21:09:51"},"headers":[],"relativePath":"tech/csdn/127992145.md","filePath":"tech/csdn/127992145.md","lastUpdated":1797005230000}'),d={name:"tech/csdn/127992145.md"};function p(r,t,s,o,l,c){return e(),i("div",null,[...t[0]||(t[0]=[a(`<h1 id="_18-软专" tabindex="-1">18 软专 <a class="header-anchor" href="#_18-软专" aria-label="Permalink to &quot;18 软专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127992145" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="__1"></a>第一题 链表的合并</h4><p>单链表形式存储的线性表，每个表均按元素值递增次序进行排序，编写算法，将两个单链表合并为一个递减次序的单链表 ，要求不能额外增加存储空间</p><p><strong>思路：</strong></p><ul><li>头插法的合并，头插边逆序，注意最后在某个链表遍历完，遍历另外一个链表的时候注意需要用while头插，直到为空</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct node{
	int data;
	struct node *next;
}*list; 

list mergelist(list head1, list head2){		//假设不带头结点 
	struct node *newhead,*p1,*p2,*next;		//newhead保存合并的单链表，p1为head1的工作指针，p2为head2的工作指针 
	p1 = head1; p2 = head2;
	
	if(p1-&gt;data &gt; p2-&gt;data){				//保存较小的节点 
		newhead = p2;
		p2 = p2-&gt;next;
	}
	else{
		newhead = p1;
		p1 = p1-&gt;next;
	} 
	newhead-&gt;next = NULL;
	while(p1 != NULL &amp;&amp; p2 != NULL){
		if(p1-&gt;data &gt; p2-&gt;data){		//将较小的节点头插入newhead中 
			next = p2-&gt;next;
			p2-&gt;next = newhead;
			newhead = p2;
			p2 = next;
		}
		else{
			next = p1-&gt;next;
			p1-&gt;next = newhead;
			newhead = p1;
			p1 = next;
		} 
	}
	
	while(p1){							//p1还有节点，继续插入 
		next = p1-&gt;next;
		p1-&gt;next = newhead;
		newhead = p1;
		p1 = next;
	}
	while(p2){							//p2还有节点，继续插入 
		next = p2-&gt;next;
		p2-&gt;next = newhead;
		newhead = p2;
		p2 = next;
	} 
	
	p1 = newhead;
	while(p1!=NULL){
		printf(&quot;%d &quot;,p1-&gt;data);
		p1 = p1-&gt;next;
	}
	return newhead;	
}
</code></pre><h4><a id="t2"></a><a id="_66"></a>第二题</h4><p>已知图中两个顶点，设计一个算法求出顶点i到顶点j的所有简单路径</p><p><strong>思路：</strong></p><ul><li>dfs+回溯，在图dfs基础上修改，注意回溯的位置是在遍历完该条边所有领接边之后再回溯，而不是立马遍历一条边就回溯，不然找不到完整的路径，同时visited,path数组也是在dfs遍历的时候就标记</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct ArcNode{		//边结点 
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

//思路：深度优先遍历回溯
int visited[maxsize] = {0};
int path[maxsize] = {0};

void dfsfindall(AGraph *G, int i, int j, int count){		//count统计路径长度 
	path[count++] = i; 
	visited[i] = 1;
	if(i == j){
		for(int k = 0; k &lt; count; k++){
			printf(&quot;经过了节点%d &quot;,path[k]);
		}
		printf(&quot;\\n&quot;); 
	}
	ArcNode *p = G-&gt;adjlist[i].firstarc;
	while(p!=NULL){
		if(visited[p-&gt;adjvex] == 0){
			dfsfindall(G,p-&gt;adjvex,j,count);
		} 
		p = p-&gt;next;
	}
	visited[i] = 0;			//回溯
}
</code></pre><h3><a id="t3"></a><a id="_115"></a>程序设计</h3><h4><a id="t4"></a><a id="___116"></a>第一题 双端队列 贪心</h4><p>一个长度为n的非负整型双向队列的加权和定义如下：<br> (1)依次从队列头或者队列尾取一个数，共取n次<br> (2)第i次取出的数乘以系数i，得到加权数<br> (3)将n个加权数求和，即为该队列的加权和<br> 编写函数，计算给定一个长度为n的非负整型双向队列的“加权和&quot;的最大值<br> 双向队列用一维数组或链表表示</p><p><strong>思路：</strong></p><ul><li>贪心的思路，在队头或者队尾中取较小的元素</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">//贪心思路：比较队头和队尾元素大小，将小的先出队 
int summary(int A[], int n){
	int i=0, j = n-1,sum=0,count = 1;
	while(i &lt;= j){
		if(A[i] &lt; A[j]){
			sum += A[i]*count;
			i++;
		}
		else{
			sum += A[j]*count;
			j--;
		}
		count++;
	} 
	printf(&quot;最大加权和为%d&quot;,sum);
	return sum;
} 
</code></pre><h4><a id="t5"></a><a id="__149"></a>第二题 回溯</h4><p>N*N的矩阵a表示有向图的领接表，其中<br> d[i,j] = 1 节点i到节点j有边<br> d[i,j] = 0 节点i到节点j无边<br> 编写函数，给定节点i和步长k，计算节点i经k步能到达的所有节点</p><p><strong>思路：</strong></p><ul><li>dfs回溯（三大步骤）</li><li>1、确定函数的中的参数</li><li>2、确定函数的终止条件</li><li>3、确定单层递归的具体表达式（回溯在这里实现）</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">int visited[N] = {0};		//判断是否访问过 
int isout[N] = {0};			//判断是否输出 

void dfsfindallnode(int a[N][N], int i, int k){
	if(k == 0){				//函数的终止条件 
		if(isout[i] == 0){
			printf(&quot;可以到达节点%d\\n&quot;,i); 
			isout[i] = 1;
			return;			//结束当前层递归 
		}
	}
	for(int j = 0;  j &lt; N; j++){
		if(a[i][j] == 1 &amp;&amp; visited[j]==0){//如果可以到达这个点的话 
			visited[j]=1;
			dfsfindallnode(a,j,k-1);
			visited[j]=0;				//回溯还原 
		}
	} 
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const g=n(d,[["render",p]]);export{u as __pageData,g as default};
