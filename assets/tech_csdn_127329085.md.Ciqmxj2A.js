import{_ as n,o as e,c as i,a2 as a}from"./chunks/framework.DZ4hGonn.js";const m=JSON.parse('{"title":"20 软学","description":"","frontmatter":{"title":"20 软学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127329085","date":"2022-10-14 22:52:29"},"headers":[],"relativePath":"tech/csdn/127329085.md","filePath":"tech/csdn/127329085.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/127329085.md"};function s(o,t,c,d,l,p){return e(),i("div",null,[...t[0]||(t[0]=[a(`<h1 id="_20-软学" tabindex="-1">20 软学 <a class="header-anchor" href="#_20-软学" aria-label="Permalink to &quot;20 软学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127329085" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>求无向图的连通分量</h4><p>整体思路：利用深度遍历，每一次深度遍历都会遍历完一个连通分量，深度遍历的次数就是连通分量的个数。</p><pre><code class="language-cpp">typedef struct{
	int vex[maxsize];
	int edge[maxsize][maxsize];
	int vexnum, edgenum;
}graph; 


int visit[maxsize] = {0};

void dfs(graph g, int v){   //深度优先遍历找连通图 
	visit[v] = 1;
	for(int i = 0; i &lt; g.vexnum; i++){
		if(visit[i]==0 &amp;&amp; g.edge[v][i] != 0){
			dfs(g,i);
		}
	}
}

int Num(graph g){			//计算连通分量个数 
	int count = 0;
	for(int i = 0; i &lt; g.vexnum; i++){
		if(visit[i] == 0){
			dfs(g,i);
			count++;
		}
	}
	return count;
}

int main(){
	graph g;
	g.vexnum=7;
	g.edgenum=4;
	int a[7][7]={
		{1,1,1,0,0,0,0},
		{1,1,0,1,0,0,0},
		{1,0,1,0,0,0,0},
		{0,1,0,1,0,0,0},
		{0,0,0,0,1,1,1},
		{0,0,0,0,1,1,0},
		{0,0,0,0,1,0,1}};
	for(int i=0;i&lt;7;i++)
		for(int j=0;j&lt;7;j++)
			g.edge[i][j]=a[i][j];	
	int n = Num(g);
	printf(&quot;连通图个数:%d&quot;, n);
	return 0;
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const _=n(r,[["render",s]]);export{m as __pageData,_ as default};
