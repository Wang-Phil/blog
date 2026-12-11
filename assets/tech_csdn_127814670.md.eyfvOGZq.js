import{_ as n,o as i,c as e,a2 as a}from"./chunks/framework.DZ4hGonn.js";const h=JSON.parse('{"title":"19 软专","description":"","frontmatter":{"title":"19 软专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127814670","date":"2022-11-11 22:59:59"},"headers":[],"relativePath":"tech/csdn/127814670.md","filePath":"tech/csdn/127814670.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/127814670.md"};function s(d,t,p,o,l,c){return i(),e("div",null,[...t[0]||(t[0]=[a(`<h1 id="_19-软专" tabindex="-1">19 软专 <a class="header-anchor" href="#_19-软专" aria-label="Permalink to &quot;19 软专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127814670" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="_1"></a>第一题</h4><p>1、 带头结点的<strong>双向循环链表</strong>L(a1,a2,a3,…an),转化为L’（a1,a3,…an,…a4,a2)</p><p><strong>思路：</strong><br> 注意是双向循环链表，由于双向循环链表比较特殊，可以找前驱和后继节点，所以只需要保存一个节点就可以，整体思路就是</p><ul><li>标记尾指针位置，在遍历到尾指针的时候，说明已经遍历完链表，可以结束循环</li><li>增加计数器，判断是偶数还是奇数，如果是偶数，采用头插法的形式，将节点p插入tail指针后面，如果是奇数，继续往下找偶数节点</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">//算法思路：注意是双链表，不是单链表 
dlist dchange(dlist head){
	dlist tail = head-&gt;left,p=head-&gt;right;
	dlist q;
	int count = 1;			//从第一个节点开始计数 
	while(p!=tail){
		if(count%2==0){
			q = p-&gt;right;					//q保存下一个节点
			 
			p-&gt;left-&gt;right = p-&gt;right;		//先断链 
			p-&gt;right-&gt;left = p-&gt;left;
			
			p-&gt;right = tail-&gt;right;			//在尾指针进行头插法 
			tail-&gt;right = p;				
			p-&gt;right-&gt;left = p;
			p-&gt;left = tail;	
			
			p = q;							//p指向下一个节点 
		}
		else{
			p = p-&gt;right;
		}
		count++;
	}
	return head;
}
</code></pre><h4><a id="t2"></a><a id="_40"></a>第二题</h4><p>2、输出无向无权连通图以v为顶点的最短路径长度为k的所有节点</p><p><strong>思路</strong> 无向无权，直接BFS走一遍即可</p><pre><code class="language-cpp">void BFS(AGraph *G, int v, int len){
	int visited[maxsize];
	int dist[maxsize];
	int queue[maxsize];
	int rear = -1, front  = -1;
	int i,k,temp;
	ArcNode *p = G-&gt;adjlist[v].firstarc;		//取顶点v的领结表
	
	for(i=0; i&lt;G-&gt;vexnum; i++){					//初始化dist和visited数组 
		dist[i] = maxnum;
		visited[i] = 0;
	}
	
	queue[++rear] = v;
	visited[v] = 1;
	dist[v] = 0;
	
	while(rear != front){
		k = queue[++front];
		p = G-&gt;adjlist[k].firstarc;
		if(dist[k] == len){
			printf(&quot;最短距离为%d的顶点有：%d\\n&quot;,len,G-&gt;adjlist[k].data);
		}
		while(p!=NULL){
			temp = p-&gt;adjvex;
			if(visited[temp] == 0){			//未被访问过 
				visited[temp] = 1;
				dist[temp] = dist[k] + 1;
				queue[++rear] = temp;
			}
			p = p-&gt;next;
		}
	} 
}
</code></pre><h3><a id="t3"></a><a id="_81"></a>程序设计</h3><p>1、A[200]的整数数组，输出并打印其中数字出现的个数，每行打印数据值 和次数，然后换行打印下一个数据和次数</p><p><strong>思路：</strong></p><ol><li>如果所有元素均小于200，直接可以使用数组代替hash表，数组存储个数，下标存储元素</li><li>未给条件，直接双重for循环，增加visited数组标记是否访问过，增加count计数器，每次遍历，在未标记的元素中，再在数组中找一遍所有值与当前值相同的节点，计数器加1</li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">void printout(int A[200]){
	//如果题目给了数组所有元素都小于200，则可以直接用数组hash
	int hash[200]={0};
	for(int i=0; i &lt; 200; i++){
		hash[A[i]]++;
	} 
	for(int i=0; i &lt; 200; i++){
		if(hash[i] != 0){
			printf(&quot;%d出现次数：%d\\n&quot;, i, hash[i]);
		}
	} 
	
	//如果没有给，采用额外空间，来标记是否访问
	int visited[200] = {0};
	for(int i = 0; i &lt; 200; i++){
		if(visited[i] == 0){
			int count = 0;
			for(int j = 0; j &lt; 200; j++){
				if(visited[j] == 0 &amp;&amp; A[i] == A[j]){
					count++;
					visited[j] = 1;
				}
			}
			printf(&quot;%d出现次数：%d\\n&quot;, A[i], count);
		}
		
	} 
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const u=n(r,[["render",s]]);export{h as __pageData,u as default};
