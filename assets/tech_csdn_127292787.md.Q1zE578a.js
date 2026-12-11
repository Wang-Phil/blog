import{_ as n,o as e,c as a,a2 as i}from"./chunks/framework.DZ4hGonn.js";const g=JSON.parse('{"title":"21 软学","description":"","frontmatter":{"title":"21 软学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127292787","date":"2022-12-05 22:55:16"},"headers":[],"relativePath":"tech/csdn/127292787.md","filePath":"tech/csdn/127292787.md","lastUpdated":1797005230000}'),s={name:"tech/csdn/127292787.md"};function o(r,t,d,p,c,l){return e(),a("div",null,[...t[0]||(t[0]=[i(`<h1 id="_21-软学" tabindex="-1">21 软学 <a class="header-anchor" href="#_21-软学" aria-label="Permalink to &quot;21 软学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127292787" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="1_0"></a>1、使用数组存放完全二叉树的遍历结果，以非递归算法，求树的先根遍历</h4><pre><code class="language-cpp">typedef struct node{
	int data;
	struct node *left, *right;
}*tree; 

//思路：这里的遍历算法值得学一下和王道书里的不一样，简单易懂 
void  preorder(int a[], int n){//从1开始 
	int i = 1;
	int stack[maxsize];		//栈实现非递归 
	int k = 0,top = -1;
	int t;
	stack[++top] = i;			//根节点入栈 
	while(top != -1){
		i = stack[top--];		//出栈顶元素 
		printf(&quot;%d &quot;,a[i]);
		if(2*i+1 &lt; n){		//先访问右子树将其入栈，因为先根遍历是先看左子树，而栈是先进后出 
			stack[++top] = 2*i+1;
		}
		if(2*i &lt; n){		//再访问左子树 
			stack[++top] = 2*i;
		}
	}	
}
</code></pre><h4><a id="t1"></a><a id="2headkey_27"></a>2、单链表，head为头指针，key存放整数，要求将单链表按正数在复数前面进行排序</h4><pre><code class="language-cpp">typedef struct lnode{
	int data;
	struct lnode *next;
}*list;

void sortlist(list head){
	//频繁的断链与接链太复杂，直接按值进行交换，找到正数与负数进行交换即可
	lnode *p = head;
	lnode *neg;
	lnode *pos;
	while(p != NULL){
		while(p != NULL &amp;&amp; p-&gt;data &gt; 0){	//找到负数的节点 
			p = p-&gt;next;
		}
		neg = p;
		pos = p;
		while(pos != NULL &amp;&amp; pos-&gt;data &lt; 0){//找到负数后的第一个正数 
			pos = pos-&gt;next; 
		}
		//交换两个节点的值
		if(pos != NULL){
			int temp = neg-&gt;data;
			neg-&gt;data = pos-&gt;data;
			pos-&gt;data = temp;
		}
		//继续往下找
		p = neg-&gt;next; 
	} 
}
</code></pre><h4><a id="t2"></a><a id="3_60"></a>3、求最大生成树</h4><pre><code class="language-cpp">typedef struct{
	int vex[maxsize];
	int edge[maxsize][maxsize];
	int vexnum,arcnum;
}MGraph;

//利用Prim求最小生成树的方法，将取最小值改为最大值 
void Prim_max(MGraph g, int v0, int &amp;sum){
	int visit[maxsize], maxcost[maxsize];
	int i ,j,k,max;
	
	for(i = 0; i &lt; g.vexnum; i++){	//将边权值改为最小值 
		for(j = 0; j &lt; g.vexnum; j++){
			if(g.edge[i][j] == INF){
				g.edge[i][j] = -1;
			}	
		}
	}
	
	for(i = 0; i &lt; g.vexnum; i++){//初始化 visit和maxcost数组 
		visit[i] = 0;
		maxcost[i]= g.edge[v0][i];
	}
	visit[v0] = 1;
	
	for(i = 0; i &lt; g.vexnum-1; i++){//关键步骤 
	
		max= -1;
		for(j = 0; j &lt; g.vexnum; j++){//找到最大的权值 
			if(visit[j] == 0 &amp;&amp; maxcost[j] &gt; max){
				max = maxcost[j];
				k = j;
			}
		} 
		
		visit[k] = 1;
		printf(&quot;%d&quot;, k);
		sum += maxcost[k]; 
		for(j = 0; j &lt; g.vexnum; j++){//更新maxcost数组 
			if(visit[j] == 0 &amp;&amp; g.edge[k][j] &gt; maxcost[j]){
				maxcost[j] = g.edge[k][j];
			}
		} 
	}	 
} 

</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const x=n(s,[["render",o]]);export{g as __pageData,x as default};
