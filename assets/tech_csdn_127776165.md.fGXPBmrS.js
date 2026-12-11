import{_ as e,o as n,c as a,a2 as p}from"./chunks/framework.DZ4hGonn.js";const u=JSON.parse('{"title":"20 计专","description":"","frontmatter":{"title":"20 计专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127776165","date":"2022-11-09 19:38:55"},"headers":[],"relativePath":"tech/csdn/127776165.md","filePath":"tech/csdn/127776165.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/127776165.md"};function i(d,t,s,o,l,g){return n(),a("div",null,[...t[0]||(t[0]=[p(`<h1 id="_20-计专" tabindex="-1">20 计专 <a class="header-anchor" href="#_20-计专" aria-label="Permalink to &quot;20 计专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127776165" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="_1"></a>第一题</h4><p>1、领接表结构判断u与v之间有无路径</p><p><strong>思路：</strong> 深度优先遍历或者广度优先遍历</p><pre><code class="language-cpp">typedef struct ArcNode{		//领接边 
	int adjvex;
	struct ArcNode *next;
}ArcNode; 

typedef struct VNode{		//顶点 
	int data; 
	ArcNode  *firstarc;
}VNode; 

typedef struct{				//领接表 
	VNode adjlist[maxsize];
	int vexnum, edgenum;
}AGraph;

//采用广度优先遍历
bool isroad(AGraph *G, int u, int v){
	int visited[G-&gt;vexnum];
	ArcNode *p;							 	//工作指针 
	int queue[maxsize];						//队列 
	int i,k,front=-1,rear=-1;
	
	for(i=0; i &lt; G-&gt;vexnum; i++){			//初始化visited数组 
		visited[i] = 0;
	}
	queue[++rear] = u;
	visited[u] = 1;							//节点入队列
	while(rear != front){					//层次遍历 
		 k = queue[++front];				//出队
		 p = G-&gt;adjlist[k].firstarc;
		 while(p!=NULL){					//层次遍历该节点的领接点 
		 	if(visited[p-&gt;adjvex]==0){		//未被访问，入队，访问
			 	if(p-&gt;adjvex == v){			//如果存在回路，直接返回true 
			 		return true;
				 } 
		 		visited[p-&gt;adjvex] = 1;
		 		queue[++rear] = p-&gt;adjvex;
			 }
			 p = p-&gt;next; 
		 }
	} 
	return false;
}
</code></pre><h4><a id="t2"></a><a id="_50"></a>第二题</h4><p>2、链表的合并，将两个链表合并为一个升序链表（尾插法）（降序：头插法）</p><p><strong>思路：</strong> 申请一个带头结点的链表进行插入，考虑两个节点数值相等的情况下需要两个指针一起移动</p><pre><code class="language-cpp">typedef struct node{
	int data;
	struct node *next;
}*list;

list merge(list head1, list head2){//默认不带头结点 
	struct node *newhead = (struct node *)malloc(sizeof(struct node));
	struct node *p1 = head1, *p2 = head2,*p = newhead; 
	while(p1 != NULL &amp;&amp; p2 != NULL){//合并两个链表 
		if(p1-&gt;data &gt; p2-&gt;data){	//p1大于p2 
			p-&gt;next = p2;
			p = p-&gt;next;
			p2 = p2-&gt;next;
		}
		else if(p1-&gt;data &lt; p2-&gt;data){//p2大于p1 
			p-&gt;next = p1;
			p = p-&gt;next;
			p1 = p1-&gt;next;
		}
		else{						//p1等于p2 
			p-&gt;next = p1;
			p = p-&gt;next;
			p1 = p1-&gt;next;
			p2 = p2-&gt;next;
		}
	}
	if(p1!=NULL){				//处理剩余节点 
		p-&gt;next = p1;
	}
	else{
		p-&gt;next = p2;
	} 
	p = newhead-&gt;next;
	while(p!=NULL){
		printf(&quot;%5d&quot;,p-&gt;data);
		p = p-&gt;next;
	}
	return newhead-&gt;next;		//返回不带头结点的单链表 
} 
</code></pre><h3><a id="t3"></a><a id="_96"></a>程序设计</h3><h4><a id="t4"></a><a id="_97"></a>第一题</h4><p>1、计算数组的最大的滑动窗口数，最大连续子集的元素个数</p><p><strong>思路：</strong><br> 动态规划，如果前面的值不为负数，那么加上当前的数肯定是要大<br> if dp[i-1]&gt;0 dp[i] = dp[i-1] + a[i]<br> else dp[i]=a[i]<br> 然后考虑是否比当前的最大值要大，更大的话，进行更新</p><pre><code class="language-cpp">int maxnum(int a[], int n){
	int tail, head,i,max=0;
	int dp[n];			//为当前以a[i]为结尾的最大连续元素和的最大值 
	dp[0] = a[0];
	for(i=1; i &lt; n; i++){
		if(dp[i-1] &lt; 0){		//如果前一个最大值为负数，直接舍弃 
			dp[i] = a[i];
			head = i;
		} 
		else{					//如果是正数就一直加 
			dp[i] = dp[i-1] + a[i];
		}
		if(dp[i] &gt; max){		//超过了当前最大值，进行更新 
			tail = i;
			max = dp[i];
		}
	}
	printf(&quot;最大滑动窗口数为%d, 起始下标%d, 终止下标%d&quot;,tail-head+1, head, tail);
	return tail-head+1; 
}
</code></pre><h4><a id="t5"></a><a id="_127"></a>第二题</h4><p>2、删除链表里面的重复节点,带头结点<br><strong>思路：</strong> 双重for循环比较，需要两个指针一个是工作节点，一个是当前节点的前驱节点（这里采用带头结点的链表）</p><pre><code class="language-cpp">list deletesame(list head){
	struct node *p=head-&gt;next, *pre=head, *q;
	while(p!=NULL){
		q = p-&gt;next;
		while(q!=NULL){
			if(p-&gt;data == q-&gt;data){//元素相同，则进行删除p节点 
				pre-&gt;next = p-&gt;next;
				free(p);
				p = pre-&gt;next; 
			}
			q = q-&gt;next; 
		}
		pre = p;			//继续往下找 
		p = p-&gt;next;
	}
	
	p = head-&gt;next;
	while(p!=NULL){
		printf(&quot;%-5d&quot;,p-&gt;data);
		p = p-&gt;next;
	}
} 
</code></pre><h4><a id="t6"></a><a id="_155"></a>第三题</h4><p>3、递归判断一个二叉树是否对称<br><strong>思路：</strong><br> 递归实现：</p><ol><li>左右节点均为空，返回true</li><li>左右节点有一个为空，返回false</li><li>左右节点不为空且左右节点不相等 返回 false</li><li>左右节点不为空且左右节点相等 递归判断左右子树</li></ol><pre><code class="language-cpp">typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree;

bool symmetry(tree p, tree q){
	if(p==NULL &amp;&amp; q==NULL) return true;		//左右子树都空，对称
	else if(p==NULL|| q==NULL) return false;  //左右子树有一个不为空，不对称
	else if(p-&gt;data != q-&gt;data) 	return false; //左右节点不相等，不对称
	else									//左右子树节点不为空且相等,递归判断 
		return symmetry(p-&gt;left,q-&gt;right)&amp;&amp;symmetry(p-&gt;right,q-&gt;left);
} 

bool judge(tree root){
	if(root==NULL) return true;
	return symmetry(root-&gt;left, root-&gt;right); 
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const h=e(r,[["render",i]]);export{u as __pageData,h as default};
