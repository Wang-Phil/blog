import{_ as n,o as i,c as l,a2 as a}from"./chunks/framework.DZ4hGonn.js";const h=JSON.parse('{"title":"17 软专","description":"","frontmatter":{"title":"17 软专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/128010311","date":"2022-11-24 00:42:42"},"headers":[],"relativePath":"tech/csdn/128010311.md","filePath":"tech/csdn/128010311.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/128010311.md"};function e(p,t,o,s,d,c){return i(),l("div",null,[...t[0]||(t[0]=[a(`<h1 id="_17-软专" tabindex="-1">17 软专 <a class="header-anchor" href="#_17-软专" aria-label="Permalink to &quot;17 软专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/128010311" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><p>1、带头结点的双链表l，每个节点有4个数据成员，前驱节点llink，后继节点rlink，数据成员data，访问频度freq，且已知双向链表L中节点一直按访问频度递减的顺序排列且频繁访问的节点一直靠近表头，初始状态l中的所有节点freq的节点都为0，对双链表的locate操作，每操作一次，将数据值x的节点访问频度+1，设计一个算法，对双链表l的locate操作，要求操作后L中的节点仍然按照频度的递减顺序排列</p><p><strong>思路：</strong></p><ul><li><p>先找到结点值为x的节点，频度加1，然后断链</p></li><li><p>然后找到需要插入的节点，<strong>分情况讨论</strong></p><ul><li>插在最后一个，只需接三条链</li><li>不是插在最后一个，需要接四条链</li></ul></li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct dnode{
	int data;
	int freq;
	struct dnode *llink, *rlink;
}*dlist; 

void locate(dlist head, int x){
	dlist p = head-&gt;rlink,q;
	while(p != NULL &amp;&amp; p-&gt;data != x) p = p-&gt;rlink;			//找到节点值为x的节点 												//访问频度加1
	if(p!=NULL){											//找到节点 
		p-&gt;freq++;											//频度加1 
		if(p-&gt;llink == head) return;						//第一个节点，不用调整 
		q = p;												//保存需要操作的节点
		
		p-&gt;llink-&gt;rlink = p-&gt;rlink;							//断开p左右节点的链并接上 
		if(p-&gt;rlink!=NULL) 									//右链得保证存在才能接 
			p-&gt;rlink-&gt;llink = p-&gt;llink; 
			
		p = q-&gt;llink;										//从q的前一个结点找到q的freq大的节点 
		while(p != head &amp;&amp; p-&gt;freq &lt; q-&gt;freq) p = p-&gt;llink;	//找到需要插入的节点   
		if(p-&gt;rlink==NULL){									//q插到p节点前 ,注意这里的插法
			q-&gt;llink = p;
			q-&gt;rlink = p-&gt;rlink;			
			p-&gt;rlink = q;
		}
		else{												//不是插到最后一个节点 
			p-&gt;rlink-&gt;llink = q;
			q-&gt;llink = p;			
			q-&gt;rlink = p-&gt;rlink;
			p-&gt;rlink = q;
		}
	}		
 	p = head-&gt;rlink;
 	while(p){
 		printf(&quot;%d %d\\n&quot;,p-&gt;data,p-&gt;freq);
 		p = p-&gt;rlink;
	 }
}
</code></pre><h3><a id="t1"></a><a id="_53"></a>程序设计</h3><h4><a id="t2"></a><a id="_54"></a>第一题</h4><p>1、设计字符串S以及长度为n的字符型一维数组a，编写一个函数，统计a中每个字符在字符串S中出现的次数，要求该函数以s,a,n为形参，一维整型数组为返回值</p><p><strong>思路：</strong></p><ul><li>数组hash实现，定义一个长度为255的长度的数组，保证所有的字符串都考虑进去</li><li>然后统计s中所有字符各自出现的次数，然后访问字符串数组a，然后将结果，加入到result中</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">//思路：先统计S中每个字符出现的次数，然后再遍历a，通过hash表反应a中每个字符在s中出现的次数 
int *count(char *s, char a[], int n){
	int *hash = (int *)malloc(sizeof(int)*255);		//C语言中char类型默认是有符号类型,字符串的ASCII码范围是0-255
	int *result = (int *)malloc(sizeof(int)*n);		//保存结果 
	memset(hash,0,sizeof(int)*255);					//初始化赋值 
	int i = 0;
	while(s[i]!=&#39;\\0&#39;){
		hash[s[i++]]++;
	}
	for(i=0; i &lt; n; i++){
		printf(&quot;%c在S中出现的次数为%d\\n&quot;,a[i],hash[a[i]]);
		result[i] = hash[a[i]]; 
	}
	return result;
} 
</code></pre><h4><a id="t3"></a><a id="_81"></a>第二题</h4><p>2、m行n列矩阵，编写程序将矩阵中值小于0的元所在行与列上的所有元素置为0，并输出</p><p><strong>思路：</strong></p><ul><li>不能直接赋值为0</li><li>得先把0暂时放到第一行或者第一列</li><li>同时保存原来第一行和第一列的是否有0</li><li>然后遍历非第一行和第一列的所有元素，判断第一行或者第一列是否为0，如果是，将非第一行和第一列的该行该列所有元素置为0</li><li>然后判断当前第一行和第一列是否最初就有0元素，有的话，则置该行或者该列为0</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">//思路：不能直接赋值为0，得先把0放到第一行或者第一列，然后还需要两个变量来保存第一行或者第一列来保存最开始的结果
 
void outQuadrix(int a[][N], int m, int n){
	int row = 0, col = 0;				//判断第一行或者第一列是否为0的标志 
	for(int i = 0; i &lt; m; i++){
		for(int j = 0; j &lt; n; j++){
			if(a[i][j]&lt;=0){
				if(i==0){
					row = 1;
				}
				if(j==0){
					col = 1;
				}
				a[0][j]=0;			//第一行的第j列置为0 
				a[i][0]=0;	 		//第一列的第i行置为0 
			}
		}
	}
	
	for(int i = 1; i &lt; m; i++){
		for(int j = 1; j &lt; n; j++){
			if(a[i][0]==0 || a[0][j]==0){		//如果该行或者该列存在0，则该行或者该列的元素全部置为0 
				a[i][j] = 0;
			}
		}
	}	
	
	if(col){
		for(int i = 0; i &lt; m; i++)
			a[i][0] = 0;
	}
	if(row){
		for(int i=0; i &lt; n; i++){
			a[0][i] = 0;
		}
	}
	for(int i = 0; i &lt; m; i++){
		for(int j = 0; j &lt; n; j++){
			printf(&quot;%-4d&quot;,a[i][j]);
		}
		printf(&quot;\\n&quot;);
	}
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const f=n(r,[["render",e]]);export{h as __pageData,f as default};
