import{_ as i,o as l,c as n,a2 as a}from"./chunks/framework.DZ4hGonn.js";const s="/blog/assets/93ab8c193fa4bf1855ebe799.DsyvQA76.png",e="/blog/assets/86db14c07769afe297fe2def.BCEkkYuZ.png",o="/blog/assets/3d54ff9eece956fb99e48407.DDC1oXQH.png",p="/blog/assets/6737bcd901f6fa05f679d592.DHJvLcXn.png",r="/blog/assets/8e2007f6e704b2a4a6d3dc6d.CotmK02k.png",c="/blog/assets/8ed5a440d9008fb6a2b7b780.CL9hYQO9.png",g="/blog/assets/ce8843fb5194969856dddc05.m8lTTYnl.png",d="/blog/assets/a2537ab7780b2cc50a9c94fb.BXIiBelg.png",C=JSON.parse('{"title":"数组与字符串总结","description":"","frontmatter":{"title":"数组与字符串总结","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/128140418","date":"2022-12-18 16:38:34"},"headers":[],"relativePath":"tech/csdn/128140418.md","filePath":"tech/csdn/128140418.md","lastUpdated":1797005230000}'),m={name:"tech/csdn/128140418.md"};function _(j,t,u,f,h,k){return l(),n("div",null,[...t[0]||(t[0]=[a('<h1 id="数组与字符串总结" tabindex="-1">数组与字符串总结 <a class="header-anchor" href="#数组与字符串总结" aria-label="Permalink to &quot;数组与字符串总结&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/128140418" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>一、数组</h3><h4><a id="t1"></a><a id="_2"></a>基本概念</h4><p>特点：顺序存储，每个元素大小，类型相同，元素有限</p><p>高维数组可以转化为一维数组</p><p>高维数组存放次序：按行优先或者按列优先</p><p><strong>按行优先的寻址公式：</strong></p><ol><li>二维数组a[m] [n]: Loc(a[i] [j]) = Loc(a[0] [0]) + (i*n+j) * C</li><li>三维数组a[m] [n] [p]: Loc(a[i] [j] [k]) = Loc(a[0] [0] [0]) + (i*n *p +j * p + k) * C</li><li><strong>a[i1] [i2]…[in] =</strong><img src="'+s+'" alt="在这里插入图片描述" loading="lazy"></li></ol><p><strong>按列优先的寻址公式：</strong></p><ol><li>二维数组a[m] [n]: Loc(a[i] [j]) = Loc(a[0] [0]) + (j*m+i) * C</li><li>三维数组a[m] [n] [p]: Loc(a[i] [j] [k]) = Loc(a[0] [0] [0]) + (k*m *n +j * m + i) * C</li><li><strong>a[i1] [i2]…[in]=</strong> <img src="'+e+`" alt="在这里插入图片描述" loading="lazy"></li></ol><p><strong>举例：</strong></p><p><strong>A[0:2,0:4,0:10,0:2]</strong>，A[I] [J] [K] [L] 地址计算公式</p><p>按行优先：</p><p>*<em>Loc(A)+(165I+33J+3K+L)<em>C</em></em></p><p>按列优先：</p><p>*<em>Loc(A)+ (165L+15K+3J+I)<em>C</em></em></p><h3><a id="t2"></a><a id="_36"></a>二、矩阵</h3><h4><a id="t3"></a><a id="1_38"></a>1、矩阵的乘法操作</h4><p>**思路：**三重for循环实现</p><pre><code class="language-c">//矩阵乘法
void mul(int a[][maxsize], int b[][maxsize], int ans[][maxsize],int a_m, int a_n, int b_m, int b_n){//a_m,a_n为a的行数与列数，b_m,b_n为b的行数与列数
	int i,j,k; 
	for(i=0; i &lt; a_m; i++){	//三重for循环 
		for(j=0; j &lt; b_n; j++){
			for(k=0; k &lt; a_n; k++){
				ans[i][j] += a[i][k] * b[k][j];
			} 
		}
	} 
} //O(n^2*m)
</code></pre><h4><a id="t4"></a><a id="2_56"></a>2、特殊矩阵的压缩存储</h4><h5><a id="0_58"></a>特殊矩阵：(转化为一阶矩阵存储都是下标从0开始)</h5><ol><li><p>对称矩阵的压缩存储 <strong>（注意是1开头）</strong></p><ul><li><p><img src="`+o+'" alt="" loading="lazy"></p></li><li><p><strong>一共N(N+1)/2元素</strong></p></li><li><p>行优先存储：<strong>掌握自己推导</strong></p><ul><li><strong>i&gt;=j d[k] = i(i-1)/2 + (j-1)</strong> 下三角区域</li><li><strong>i &lt; j, d[q] = j(j-1)/2 + (i-1)</strong> 上三角区域</li></ul></li></ul></li><li><p>三角矩阵</p><ul><li>上三角矩阵 i&lt;j M(i,j) = 0 <ul><li>寻址方式： <ul><li>行优先：k = n + n-1 + n-i+2 + (j-i)</li><li>列优先： k = 1+2+…+(j-1)+(i-1)</li></ul></li></ul></li><li>下三角矩阵i&gt;j M(i,j) = 0 <ul><li>寻址方式： <ul><li>行优先：k = 1+2+…+(i-1)+(j-1)</li><li>列优先：k = n + n-1 + n-j+2 + (i-j)</li></ul></li></ul></li></ul></li><li><p>对角矩阵</p><ul><li><p>三对角矩阵（带状矩阵）的压缩存储</p><ul><li><p><img src="'+p+'" alt="在这里插入图片描述" loading="lazy"></p></li><li><p>|i-j|&gt;1时，有ai,j = 0(1&lt;=i,j&lt;=n)</p></li><li><p>行优先</p><ul><li>前 i-1 行共有3(i-1)-1个元素</li><li>ai,j是第 i 行第j-i+2个元素</li><li>ai,j为2i+j-2个元素， 一维数组是从0开始的 k = 2i+j-3</li><li>第k+个元素 计算第几行第几列 <ul><li>3(i-1)-1 &lt; k+1 &lt;= 3i-1 ==&gt; i &gt;= (k+2)/3 向上取整得第几行</li></ul></li></ul></li></ul></li><li><p>对于一个n*n的矩阵，最多只有n个非0元素，只需存储n个对角元素信息即可。直接采用一维数组d[i]存储M(i,i)的值</p></li></ul></li><li><p>稀疏矩阵</p><ul><li><p>​ <img src="'+r+'" alt="" loading="lazy"></p></li><li><p>三元组 &lt;行，列，值&gt;定义一个新的结构体</p><ul><li><img src="'+c+'" alt="在这里插入图片描述" loading="lazy"></li></ul></li><li><p>十字链表 定义一个新的结构体</p><ul><li><p><img src="'+g+'" alt="在这里插入图片描述" loading="lazy"></p></li><li><p>​ <img src="'+d+`" alt="在这里插入图片描述" loading="lazy"></p></li></ul></li></ul></li></ol><h3><a id="t5"></a><a id="_114"></a>三、字符串</h3><h5><a id="1_116"></a>1、朴素模式匹配</h5><p><strong>思路：</strong></p><ul><li><p>不断比较，如果相同就继续比较，如果不同就重新比较，下标关系为：</p><pre><code class="language-c">i = i-j+1;				//i-j表示i回到起始前的一个位置      +1表示下一个子串的起始位置 
j = 0;					//j重新回到0
</code></pre></li><li><p>如果最后j等于模式串长度，说明匹配成功，返回 i-tlen,匹配成功的起始位置，不相等，匹配失败</p></li></ul><p><strong>代码：</strong></p><pre><code class="language-c">//1、朴素模式匹配
int NaiveMatch(char *s, char *t){	//s为主串， t为模式串
	int lens = strlen(s), lent = strlen(t);
	int i=0,j=0;
	while(i &lt; lens &amp;&amp; j &lt; lent){
		if(s[i] == t[j]){			//匹配成功，继续匹配 
			i++;
			j++;
		}
		else{						//匹配失败，模式串从头开始匹配，主串 
			i = i-j+1;				//i-j表示i回到起始前的一个位置      +1表示下一个子串的起始位置 
			j = 0;					//j重新回到0 
		} 
	} 
	if(j == lent) return i-lent;
	else return 0; 
} 
</code></pre><h5><a id="2KMP_151"></a>2、KMP算法</h5><p><strong>思路：</strong></p><ul><li>关键是求失败函数 <ul><li>不断迭代找到当前i所指的值与s[k+]所指的值相同的下标</li><li>如果s[i]==s[k+1],匹配上了，失败函数为f[i]的值就为k+1，否则为-1</li></ul></li><li>KMP算法前面与朴素模式匹配一样，在匹配成功时或者j==0时，同时+1</li><li>如果匹配失败，下一个j的值为失败函数对应的值</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">//关键：失败函数
void Fail(char *s, int f[]){
	int len = strlen(s);
	f[0] = -1;
	int i=1,k=0;
	for(i=1; i &lt; len; i++){
		k = f[i-1];						//k指向当前位置的前一个元素，前k项与第i-1往前找k项相同，如果第k+1项与第j项不同 
		while(s[i]!=s[k+1] &amp;&amp; k&gt;=0){
			k = f[k];					//迭代求下一个位置，保证k不越界 
		}
		if(s[i] == s[k+1]){				//如果存在，就加1 
			f[i] = k+1;
		}
		else{							//不存在，赋值为-1 
			f[i] = -1;
		}
	}
} 

int KMP(char *s, char *t){			//s为主串，t为模式串 
	int lens = strlen(s), lent = strlen(t);
	int f[lent];
	int i=0,j=0;
	
	Fail(t,f);						//求得失败函数
	while(i&lt;lens &amp;&amp; j &lt; lent){
		if(j==0 || s[i] == t[j]){
			i++;
			j++;
		}
		else{
			j = f[j-1]+1;
		}
	} 
	if(j == lent) return i-lent;
	else return 0;
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const L=i(m,[["render",_]]);export{C as __pageData,L as default};
