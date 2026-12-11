import{_ as n,o as e,c as i,a2 as r}from"./chunks/framework.DZ4hGonn.js";const h=JSON.parse('{"title":"16 软专","description":"","frontmatter":{"title":"16 软专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/128027879","date":"2022-11-24 22:15:54"},"headers":[],"relativePath":"tech/csdn/128027879.md","filePath":"tech/csdn/128027879.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/128027879.md"};function o(s,t,l,p,c,d){return e(),i("div",null,[...t[0]||(t[0]=[r(`<h1 id="_16-软专" tabindex="-1">16 软专 <a class="header-anchor" href="#_16-软专" aria-label="Permalink to &quot;16 软专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/128027879" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="__1"></a>第一题 完全二叉树的判定</h4><p><strong>思路：</strong></p><ul><li>树的广度优先遍历实现，根节点先入队，然后出队</li><li>当p不为空时，不管p左右孩子是否为空，全部入队列</li><li>当p为空时，跳出循环，全部剩余节点出队列，如果后序存在非空节点，那么不是完全二叉树</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree;

bool iscompeltetree(tree root){
	struct tnode *p =root;
	tree queue[maxsize];
	int front = -1, rear = -1; 
	
	queue[++rear] = root;
	while(rear != front){
		p = queue[++front];
		if(p){
			queue[++rear] = p-&gt;left;
			queue[++rear] = p-&gt;right;
		}
		else{
			break;
		}
	}
	while(rear != front){
		p = queue[++front];
		if(p) return false;
	}
	return true;
} 
</code></pre><h4><a id="t2"></a><a id="__39"></a>第二题 深度优先遍历实现拓扑排序</h4><p>若G是一个使用领接表存储的有向图，设计一个算法，利用深度优先遍历算法，对图中节点进行拓扑排序</p><p><strong>思路：</strong></p><ul><li>深度优先遍历最深层的一个节点一定是拓扑序列的最后一个节点，然后依照深度优先遍历修改一下即可</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct ArcNode{			//边结点 
	int adjvex;
	struct ArcNode *next;
}ArcNode; 

typedef struct VNode{			//顶点节点 
	int data;
	struct ArcNode *firstarc;
}VNode; 

typedef struct AGraph{			//领接表 
	VNode adjlist[maxsize];
	int vexnum, edgenum;
}AGraph;

int visited[maxsize] = {0};
int topo[maxsize];
int t;

void dfs(AGraph *G, int v){
	visited[v] = 1;
	struct ArcNode *p =  G-&gt;adjlist[v].firstarc;
	while(p!=NULL){
		if(visited[p-&gt;adjvex] == 0){
			dfs(G,p-&gt;adjvex);
		}
		p =p-&gt;next;
	}
	topo[t--] = v;						//深度最深的，是拓扑序列的最后一位，然后依次递减 
} 

void toposort(AGraph *G){
	t = G-&gt;vexnum-1;
	for(int i =0; i &lt; G-&gt;vexnum; i++){
		if(visited[i] == 0){
			dfs(G,i);
		}
	}
}
</code></pre><h3><a id="t3"></a><a id="_89"></a>程序设计</h3><h4><a id="t4"></a><a id="_k__90"></a>第一题 找到第k大整数 快排思想</h4><p>1、假设包含m个元素的整型数组a，该数组存放了m个不重复的整数，编写函数求数组数组中第k大的整数，m&gt;=1,1&lt;=k&lt;=m</p><p><strong>思路：</strong></p><ul><li>快排思想，每次快排都可以找到一个数的大小位置，所以在经过每次划分后，对loc中间节点与m-k进行比较，如果loc&gt;m-k,则在左半边进行查找，如果loc&lt;m-k,则在右半边进行查找</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">//快速排序的思想，每次交换后i，j指针将数组划分为两部分，左边是小于low的，右边是大于low的
int quicksort(int a[], int m, int k){
	int low = 0, high = m-1;
	while(low &lt; high){
		int i = low,  j = high+1;
		int pivot = a[low];
		while(i &lt; j){
			i++;
			while(a[i] &lt;= pivot) i++;
			j--;
			while(a[j] &gt; pivot) j--;
			if(i &lt; j){
				int temp = a[i];
				a[i] = a[j];
				a[j] = temp;
			}
		}
		int temp = a[j];
		a[j] = a[low];
		a[low] = temp;
		if(j == m-k){
			break;
		}
		else if(j &gt; m-k){
			high = j-1;
		}
		else{
			low = j+1;
		}
	}
	printf(&quot;第%d大的数为：%d&quot;,k,a[m-k]);
	return a[m-k];
} 
</code></pre><h4><a id="t5"></a><a id="_1_134"></a>第二题 数组的二进制加1</h4><p>2、假设用整型数组存储二进制数，即数组的一个元素存放二进制数的一位，编写函数实现该存储形式的二进制数的加1运算</p><p><strong>思路：</strong></p><ul><li>添加一个参数保存进位</li><li>同时还需要判断最后位数需要加1，需要的话，整体后移</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">//思路：先不断加1,然后判断最后一位是否需要加1
void binaryarray(int a[], int n){
	int carry = 1;
	for(int i = n-1; i &gt;=0; i--){
		int temp = a[i]+carry;
		a[i] = temp%2;
		carry = temp/2;
	}
	if(carry){
		for(int i = n-1; i &gt;=0; i--){
			a[i+1] = a[i];
		}
		a[0] = carry;
	}
} 
</code></pre><h4><a id="t6"></a><a id="__161"></a>第三题 机器人对话</h4><p>现在有两个机器人对话M1，M2要进行对话，规则如下<br> M1只会说&quot;Y&quot;,“N”,“2”<br> M2只会说&quot;y&quot;,“n”,“1”<br> M1主动说话<br> 当一个机器人说的不是数字时，他自己必须继续说话，对方不能说话<br> 当一个机器人说出数字时，自己停止说话，对方接着说话，也可以不说话从而结束对话<br> 编写程序判断输出的任意非空字符串是否是两个机器人对话终止时的形成的串</p><p><strong>思路：</strong></p><ul><li>按照题意模拟即可</li><li>先判断开头是否是机器人M1说话，不是直接返回fasle</li><li>是的话，继续判断是否是M1和M2轮流说话，中间的标志就是M2与M1之间的对话之间一定得有1或者2进行轮换，如果没有，则不是机器人对话，直接break</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">bool isrobot1(char s){
	if(s == &#39;Y&#39; || s == &#39;N&#39; || s==&#39;2&#39;){
		return true;
	}
	else return false;
}

bool isrobot2(char s){
	if(s == &#39;y&#39; || s == &#39;n&#39; || s==&#39;1&#39;){
		return true;
	}
	else return false;
}


bool iscommuncate(char *s1){
	int i = 0;
	if(!isrobot1(s1[i++])) return false;				//第一个不是机器人M1说话 
	while(s1[i] != &#39;\\0&#39;){
		while(isrobot1(s1[i]) &amp;&amp; s1[i] != &#39;2&#39;){			//是机器人M1说话，并且不结束 
			i++;										//继续说话 
		}
		if(s1[i++]!=&#39;2&#39;) break; 						//如果M1还没结束，M2就说话， 不符合规则 
		while(isrobot2(s1[i]) &amp;&amp; s1[i] != &#39;1&#39;){			//是机器人M2说话，并且不结束 
			i++;										//继续说话 
		}
		if(s1[i++]!=&#39;1&#39;) break; 						//如果M2还没结束，M1就说话， 不符合规则  
	}
	if(s1[i] != &#39;\\0&#39;) return false;						//不是机器人之间的对话 
	else return true;									//是机器人之间的对话 
}	
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const g=n(a,[["render",o]]);export{h as __pageData,g as default};
