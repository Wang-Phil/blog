import{_ as n,o as e,c as r,a2 as i}from"./chunks/framework.DZ4hGonn.js";const f=JSON.parse('{"title":"14 计专","description":"","frontmatter":{"title":"14 计专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127956291","date":"2022-11-20 23:34:02"},"headers":[],"relativePath":"tech/csdn/127956291.md","filePath":"tech/csdn/127956291.md","lastUpdated":1797005230000}'),o={name:"tech/csdn/127956291.md"};function a(l,t,d,s,p,c){return e(),r("div",null,[...t[0]||(t[0]=[i(`<h1 id="_14-计专" tabindex="-1">14 计专 <a class="header-anchor" href="#_14-计专" aria-label="Permalink to &quot;14 计专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127956291" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="_1"></a>第一题</h4><p>1、给定连通图G和G中的一个丁点v,求G的支撑树，满足两个条件，<br> （1）T的根为v<br> （2）T的层次遍历恰好是以v为起点的G的某个广度优先遍历</p><p><strong>思路：</strong></p><ul><li>需要多建立一个数据结构用来保存支撑树，这个数不是具体的二叉树或者三叉树，所以需要用一个数组指针来保存孩子节点</li><li>基本实现方式类似于树的层次遍历，<strong>但是在每次入队列的时候先得创建对应的支撑树节点</strong>，先将根节点入队，然后不断出队，在图中访问对应的连接的节点，<br> 并创建对应的支撑树节点，入队，重复上述操作</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct ArcNode{		//边结点 
	int adjvex;
	int info;
	struct ArcNode *next;
}ArcNode; 

typedef struct VNode{		//表结点 
	int data;
	ArcNode *firstarc;
}VNode;

typedef struct AGraph{		//领结表 
	VNode adjlist[maxsize];
	int vexnum, edgenum;
}AGraph;

typedef struct TNode{				//保存层次遍历的结构与数据 
	int val,childnum;
	struct TNode *child[maxsize];
}TNode; 

TNode *bfs(AGraph *G, int v){	//多叉树的层次遍历，每一个图的节点都要重新申请一个树的节点来保存 
	TNode *queue[maxsize],*k;
	int front = -1, rear = -1;
	int visited[G-&gt;vexnum] = {0};
	struct TNode *root = (struct TNode *)malloc(sizeof(struct TNode));
	struct ArcNode *p; 
	
	root-&gt;val = v;				//将根节点入队并标记访问数组 
	visited[v] = 1;
	queue[++rear] = root;
	
	while(rear != front){
		k = queue[++front];
		k-&gt;childnum = 0;
		p = G-&gt;adjlist[k-&gt;val].firstarc;
		while(p!=NULL){
			if(visited[p-&gt;adjvex] == 0){
				struct TNode *temp = (struct TNode *)malloc(sizeof(struct TNode));
				temp-&gt;val = p-&gt;adjvex;
				k-&gt;child[k-&gt;childnum++] = temp;
				queue[++rear] = temp;
				visited[p-&gt;adjvex] = 1;
 			}
 			p = p-&gt;next;
		}
	}
} 
</code></pre><h3><a id="t2"></a><a id="_64"></a>程序设计</h3><h4><a id="t3"></a><a id="_65"></a>第一题</h4><p>1、已知连续函数f(X) = x^ 3 - x^ 2 - 1,在区间[0,3]有且只有一个实根，编写程序利用二分法输出根的近似值，要求结果精确到 10^-4<br> 二分法的基本思路是：对于区间[a,b]上的连续函数，fx，如果fa与fb的正负号不同，区间至少有一个实根，若已经证明只有一个实根，<br> 则可以按照近似值精确度的要求检查该区间重点m是否满足，如果满足，则m为所求，否则检查fm的正负号，是a和m或者m和b构成了一个缩小<br> 的空间，从而进行新一轮的逼近运算处理，不断缩小区间，直到满足精度要求</p><p><strong>思路：</strong> 折半查找思路，注意<strong>精度的表示</strong></p><pre><code class="language-cpp">
double funx(double x){	//函数返回值 
	double ans = x*x*x - x*x - 1;
	return ans;
} 

double findresult(double left, double right){	//类似于二分查找 
	double mid;
	while(right - left &gt; 1e-4){		//精度的正确表示，左右区间之差大于1e-4 
		mid = (left+right)/2;
		if(funx(mid)&gt;0){
			right =mid;
		}
		else{
		left = mid;
		}
	}
	printf(&quot;%f&quot;,mid);
	return mid; 
} 
</code></pre><h4><a id="t4"></a><a id="_95"></a>第二题</h4><p>2、在大于1的自然数中，除了1和自身以外，不能被其他自然数整数的自然数称为质数（素数），编写完整程序，该程序的功能是，输入一个整数n,若n&lt;2,输出0，若n是质数，输出n的值，否则输出n的质因子分解式</p><p><strong>思路：</strong></p><ul><li>输出质因子多次考过，<strong>需要注意的点就是怎么判断是否已经输出全部质因子</strong></li></ul><pre><code class="language-cpp">bool isprime(int n){		//判断是否是质数 
	if(n &lt; 3) return true;
	for(int i = 2; i &lt;= sqrt(n); i++){
		if(n % i == 0) return false; 
	}
	return true;
}

void printnotprime(int n){		//输出不是质数的质因子乘积 
	int i = 2,flag = 1;
	while(n != 1){				//注意结束标志
		while(n % i ==0){
			if(flag == 1){
				flag = 0;
				printf(&quot;%d = %d&quot;,n,i);
			} 
			else{
				printf(&quot; * %d&quot;,i);
			}
			n = n/i;
		}
		i++;
	}
} 


void divide(int n){		
	if(n &lt; 2) printf(&quot;0\\n&quot;);		//1、n&lt;2 直接输出0 
	else if(isprime(n)){			//2、是质数，则输出质数本身 
		printf(&quot;%d&quot;,n);
	}
	else{							//3、不是质数，输出质因子乘积 
		printnotprime(n); 
	}
} 
</code></pre><h4><a id="t5"></a><a id="_141"></a>第三题</h4><p>3、编写完整程序，功能是声明一个10*10的数组， 把包括1和100在内的100个整数，按照下图形式存储在数组中，存储完毕后，输出数组</p><p><strong>思路：</strong> 模拟</p><ul><li>对角线往上走，i–,j++,行减1，列加1</li><li>每次遍历到边界后，row++，col不变，都是从第一列起始，当上三角的值赋值完后，<strong>标志（row &gt;9）</strong>,给下三角赋值，col–，row不变，都是从最后一行开始</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">void printfA(){
	int A[10][10];
	int col = 0, row = 0;
	int i,j,count =1;
	while(col &lt; 10  &amp;&amp; row &lt; 10){
		i = row;
		j = col;
		while(i &gt;=0 &amp;&amp; j &lt;= 9){
			A[i][j] = count++;
			i--;
			j++;
		}
		if(row &lt; 9){
			row++;
		}
		else{
			col++;
		}
	} 
	
	for(i=0; i &lt; 10; i++){
		for(j=0; j &lt; 10; j++){
			printf(&quot;%-3d&quot;,A[i][j]);
		}
		printf(&quot;\\n&quot;);
	}
	
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const g=n(o,[["render",a]]);export{f as __pageData,g as default};
