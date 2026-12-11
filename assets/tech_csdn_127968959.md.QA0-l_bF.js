import{_ as e,o as n,c as a,a2 as r}from"./chunks/framework.DZ4hGonn.js";const u=JSON.parse('{"title":"13 计专","description":"","frontmatter":{"title":"13 计专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127968959","date":"2022-11-21 17:24:18"},"headers":[],"relativePath":"tech/csdn/127968959.md","filePath":"tech/csdn/127968959.md","lastUpdated":1797005230000}'),s={name:"tech/csdn/127968959.md"};function i(d,t,c,o,l,p){return n(),a("div",null,[...t[0]||(t[0]=[r(`<h1 id="_13-计专" tabindex="-1">13 计专 <a class="header-anchor" href="#_13-计专" aria-label="Permalink to &quot;13 计专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127968959" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p>1、已知图的领结链表，设计算法生成相应的逆领接链表，时间复杂度为O(N+E)</p><p><strong>思路：</strong></p><ul><li>遍历所有顶点的边，一边遍历，一边创建逆领接表，指向与顶点互换</li><li>知识点补充</li><li>邻接表：反映的是顶点出度的情况。</li><li>逆邻接表：反映的是顶点的入度情况。</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct ArcNode{		//领接边 
	int adjvex;
	struct ArcNode *next;
}ArcNode;

typedef struct VNode{		//领接顶点 
	int data;
	struct ArcNode *firstarc; 
}VNode;

typedef struct AGraph{		//领接表 
	VNode adjlist[maxsize];
	int vexnum, edgenum;
}AGraph; 

//思路：层次遍历每一条边，然后把每条边的指向的节点改为顶点节点，其起始节点为其指向节点 
void GetReserseAdjlist(AGraph *G, AGraph *R){		//G为领接链表，R为逆领接链表 

	R-&gt;edgenum = G-&gt;edgenum;						//初始化逆领接链表 
	R-&gt;vexnum = G-&gt;vexnum;
	for(int i = 0; i &lt; G-&gt;vexnum; i++){
		R-&gt;adjlist[i].data  = G-&gt;adjlist[i].data;
		R-&gt;adjlist[i].firstarc = NULL;
	} 
	
	for(int i =0; i &lt; G-&gt;vexnum; i++){			//遍历领接表 
		ArcNode *p = G-&gt;adjlist[i].firstarc;
		while(p!=NULL){
			struct ArcNode *temp = (struct ArcNode *)malloc(sizeof(struct ArcNode));
			temp-&gt;adjvex = i;									//指向换一下 
			temp-&gt;next = R-&gt;adjlist[p-&gt;adjvex].firstarc;		//不带头结点的头插法 
			R-&gt;adjlist[p-&gt;adjvex].firstarc = temp;
			p =  p-&gt;next;										//继续往下找 
		}
	} 
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const m=e(s,[["render",i]]);export{u as __pageData,m as default};
