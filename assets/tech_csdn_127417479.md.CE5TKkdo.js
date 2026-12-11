import{_ as n,o as e,c as i,a2 as r}from"./chunks/framework.DZ4hGonn.js";const f=JSON.parse('{"title":"17 计学","description":"","frontmatter":{"title":"17 计学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127417479","date":"2022-10-19 22:48:30"},"headers":[],"relativePath":"tech/csdn/127417479.md","filePath":"tech/csdn/127417479.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/127417479.md"};function d(o,t,l,s,p,c){return e(),i("div",null,[...t[0]||(t[0]=[r(`<h1 id="_17-计学" tabindex="-1">17 计学 <a class="header-anchor" href="#_17-计学" aria-label="Permalink to &quot;17 计学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127417479" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>算法题第一题</h4><p>A,B为两个等长的数组，设计一个算法，该算法输出长度为n的数组C，数组C中的每一个元素C[i]=||{A[i]|A[j]&lt;=B[i],1&lt;=j&lt;=n}|| ||S||表示集合S中的个数，例如下表给出了长度为4的两个数组A，和B，以及满足要求的数组C，<br> 所设计的算法时间复杂度低于O(n^2)</p><div class="table-box"><table><thead><tr><th>i</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td>A[i]</td><td>6</td><td>17</td><td>9</td><td>10</td></tr><tr><td>B[i]</td><td>8</td><td>2</td><td>17</td><td>13</td></tr><tr><td>C[i]</td><td>1</td><td>0</td><td>4</td><td>3</td></tr></tbody></table></div><p><strong>理解题意：</strong><br> 题目的意思就是C数组就是B数组对应下标的元素在A数组中有几个数比B[i]小。</p><p><strong>思路：</strong></p><ol><li>排序：时间复杂度小于O(n^2)的排序：快排、希尔排序、堆排序、归并排序（这里采用堆排序）</li><li>查找：采用折半查找</li><li>赋值<br><strong>代码：</strong></li></ol><pre><code class="language-cpp">//思路：堆排序+二分查找 时间复杂度为 Nlog2N

//堆调整算法
void HeadAdjust(int A[], int k, int n){
	//调整以k为根的树
	int temp, i;
	temp = A[k];
	for(i=2*k; i &lt; n; i=i*2){		//不断找子树 
		if(i &lt; n-1 &amp;&amp; A[i] &lt; A[i+1])		//找到子树中值较大的那个 
			i++;
		if(A[i] &lt;= temp) break;			//孩子已经都要比根节点小，无需调整 
		else{
			A[k] = A[i];				//交换节点值 
			k = i;						//找到下一个需要调整的节点 
		}
	}
	A[k] = temp;
} 

void HeadSort(int A[], int n){
	int temp,i;
	for(i = n/2; i&gt;=0; i--){		//建立大根堆 
		HeadAdjust(A, i, n);
	}
	for(i = n-1; i&gt;=0; i--){		//每次取最大值，然后放到尾巴 
		temp = A[i];
		A[i] = A[0];
		A[0] = temp;
		HeadAdjust(A, 0, i); 
	}
} 

//二分查找算法
int MidFind(int A[], int left, int right, int k){
	while(left &lt;= right){
		int mid = (right+left)/2;
		if(A[mid] == k) return mid+1;
		else if(A[mid] &gt; k){
			right = mid - 1;
		}
		else{
			left = mid + 1;
		}
	}
	return right+1;
} 

//最后构建数组C
int *Create(int A[], int B[], int n){
	int *C = (int *)malloc(sizeof(int)*n); 
	int i;
	HeadSort(A, n);
	for(i = 0; i &lt; n; i++){
		C[i] = MidFind(A,0,n-1,B[i]);
	}
	for(i = 0; i &lt; n; i++){
		printf(&quot;%d  &quot;,C[i]);
	}
	return C;
} 
</code></pre><h4><a id="t1"></a><a id="_81"></a>算法题第二题：</h4><p>非递归算法二叉树的宽度（该层节点的最大个数）</p><p><strong>思路：</strong><br> 采用层次遍历，每次遍历一层，将该层的节点入队列，然后同时比较每一层的个数是否比当前记录最大宽度更大，更大的话，进行更新。</p><p><strong>代码：</strong></p><pre><code class="language-cpp">//思路：采用层次遍历，每次将某一层的节点全部入队列，然后计算各层个数，如果该层个数大于ans，则对ans进行更新 
typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree; 
int treewidth(tree root){
	int n = 0,ans = 1,i;
	tree queue[maxsize]; 			//初始化队列 
	int rear, front;
	tnode *p = root;
	rear = front = -1;
	queue[++rear] = p;				//根节点入队列 
	
	while(rear != front){
		n = rear - front;			//计算每层节点个数 
		if(n &gt; ans){
			ans = n;				//更新每层节点个数 
		}
		for(i = 0; i &lt; n; i++){		//这一层的节点出队列，并且下一层的节点入队列 
			p = queue[++front];
			if(p-&gt;left != NULL){
				queue[++rear] = p-&gt;left;
			}
			if(p-&gt;right!= NULL){
				queue[++rear] = p-&gt;right;
			}
		}
	}
	return ans;
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const g=n(a,[["render",d]]);export{f as __pageData,g as default};
