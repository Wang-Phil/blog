import{_ as n,o as i,c as e,a2 as a}from"./chunks/framework.DZ4hGonn.js";const m=JSON.parse('{"title":"15 软专","description":"","frontmatter":{"title":"15 软专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/128044947","date":"2022-11-25 21:40:50"},"headers":[],"relativePath":"tech/csdn/128044947.md","filePath":"tech/csdn/128044947.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/128044947.md"};function o(l,t,u,s,p,c){return i(),e("div",null,[...t[0]||(t[0]=[a(`<h1 id="_15-软专" tabindex="-1">15 软专 <a class="header-anchor" href="#_15-软专" aria-label="Permalink to &quot;15 软专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/128044947" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="__1"></a>第一题 判断是是否为图</h4><p>请设计一个算法判断无向图G是否为一棵树，若是树，返回1，否则返回0</p><p><strong>思路</strong></p><ul><li><p>判断一个图是否为树需要两个条件</p><ul><li>只有一个连通图，且该连通图包含所有顶点</li><li>边数与顶点数构成关系 边数等于顶点数-1 anum = vnum-1</li></ul></li><li><p>实现：</p><ul><li>深度优先遍历，多添加两个参数，遍历整个图的所有顶点以及边</li><li>边的遍历需要注意一下，只要有这条边便遍历，这里是唯一和深度优先遍历模板有较大差别的地方</li><li>此后再判断这条边所在顶点是否访问过，未访问进行深度优先遍历的递归实现</li></ul></li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">//思路：若该图为数，则该图为连通图，且顶点数-1 = 边数，深度优先

typedef struct MGraph{
	int vex[maxsize];
	int edge[maxsize][maxsize];
	int vexnum, edgenum;
}MGraph; 


int visited[maxsize] = {0};
void DFS(MGraph *G, int v, int &amp;vnum, int &amp;anum){
	visited[v] = 1;
	vnum++;
	for(int i = 0; i &lt; G-&gt;vexnum; i++){
		if(G-&gt;edge[v][i] == 1){
			anum++;
			if(visited[i] == 0){
				DFS(G,i,vnum,anum);
			}
		}
	}
} 

bool judgetree(MGraph *G){
	int vnum = 0, anum = 0;
	DFS(G,0,vnum,anum);
	if(vnum == G-&gt;vexnum &amp;&amp; 2*(vnum-1) == anum){
		printf(&quot;是一棵树&quot;); 
		return true;
	}
	else{
		printf(&quot;不是一棵树&quot;); 
		return false;
	}
}
</code></pre><h3><a id="t2"></a><a id="_56"></a>程序设计</h3><h4><a id="t3"></a><a id="__1010_57"></a>第一题 输出10*10的螺旋矩阵</h4><p>输出螺旋矩阵</p><p><strong>思路：</strong></p><ul><li>把矩阵分为很多个环，双重for循环实现，第一重循环矩阵存在多少个环就遍历多少次，注意 k &lt;= N/2 对于奇数的环，最后一个环是一个数也得考虑进去</li><li>第二重循环需要每次添加矩阵的一条边，依次进行模拟即可，注意下标之间的关系</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">void spiralMatric(int n){
	int i=0,j=0,k=0;
	int A[10][10];
	int count = 1;
	for(k = 0; k &lt;= n/2; k++){		//每次输出一个矩阵环
		for(i = k; i &lt; n-k; i++){	//最顶行 
			A[k][i] = count++;
		}
		for(j=k+1; j &lt; n-k-1; j++){	//最右列
			A[j][n-k-1] = count++;
		}
		for(i=n-k-1; i &gt; k; i--){	//最下行
			A[n-k-1][i] = count++;
		}
		for(j = n-k-1; j &gt;k; j--){	//最左列
			A[j][k] = count++;
		}
	}
	for(i=0; i &lt; n; i++){
		for(j=0; j &lt; n; j++){
			printf(&quot;%-4d&quot;,A[i][j]);
		}
		printf(&quot;\\n&quot;);
	}
} 
</code></pre><h4><a id="t4"></a><a id="__94"></a>第二题 输出子集</h4><p>2、编写一个包含N个整数的几何S，编写函数求S的所有元素个数为M个的子集</p><p><strong>思路：</strong></p><ul><li>直接套用求子集的模板，然后计数，如果子集中元素个数与题目给的相同，就输出</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">void findchild(int A[], int n, int m){
	int num = 1&lt;&lt;n;
	for(int i =0; i &lt; num; i++){
		int sub[m];
		int count=0;
		for(int j = 0; j &lt; n; j++){
			if(i &amp; (1 &lt;&lt; j)){
				sub[count] = A[j];
				count++;
			}
		}
		if(count == m){
			printf(&quot;{ %d&quot;, sub[0]);
			for(int j = 1; j &lt; m; j++){
				printf(&quot; ,%d &quot;,sub[j]);
			}
			printf(&quot;}\\n&quot;); 
		}
	}
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const f=n(r,[["render",o]]);export{m as __pageData,f as default};
