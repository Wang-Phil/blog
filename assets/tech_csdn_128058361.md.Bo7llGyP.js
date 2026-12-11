import{_ as e,o as n,c as r,a2 as o}from"./chunks/framework.DZ4hGonn.js";const b=JSON.parse('{"title":"14 软专","description":"","frontmatter":{"title":"14 软专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/128058361","date":"2022-11-26 22:29:44"},"headers":[],"relativePath":"tech/csdn/128058361.md","filePath":"tech/csdn/128058361.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/128058361.md"};function l(i,t,s,d,p,u){return n(),r("div",null,[...t[0]||(t[0]=[o(`<h1 id="_14-软专" tabindex="-1">14 软专 <a class="header-anchor" href="#_14-软专" aria-label="Permalink to &quot;14 软专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/128058361" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><p>1、判断一棵树是否为平衡二叉树</p><p><strong>思路：</strong><br> 二叉树后序遍历求高度的修改，当当前节点不满足平衡二叉树或者左右子树不满足的时候，便返回-1<br> 如果不是，便计算高度</p><p><strong>代码：</strong></p><pre><code class="language-cpp">//判断一棵树是否为平衡二叉树
int deep(tree root){
	if(root == NULL) return 0;
	int l = deep(root-&gt;left);
	int r = deep(root-&gt;right);
	if(abs(l-r)&gt;1 || l == -1 || r == -1){
		return -1;
	}
	else{
		return l &gt; r ? l+1 : r+1;
	}
} 

bool isbalance(tree root){
	if(deep(root)&gt;=0) return true;
	else return false;
}
</code></pre><h3><a id="t1"></a><a id="_28"></a>程序设计</h3><h4><a id="t2"></a><a id="_29"></a>第一题</h4><p>1、输入A B C D四个点的坐标，假设A B C 三个点可以构成一个三角形，判断 D 是否落在三角形内</p><p><strong>思路：</strong></p><ul><li>利用面积相等，如果D在内部，那么大三角形的面积等于小的三角形之和</li><li>求面积利用海伦公式</li></ul><p><strong>代码:</strong></p><pre><code class="language-cpp">//思路：面积之和相等

double dist(double x1, double y1, double x2, double y2){
	return sqrt((pow(x2-x1,2)+pow(y2-y1,2)));
} 

double area(double x1, double y1, double x2, double y2, double x3, double y3){
	double a = dist(x1, y1, x2, y2);
	double b = dist(x1, y1, x3, y3);
	double c = dist(x2, y2, x3, y3);
	double p = (a+b+c)/2.0;
	return sqrt(p*(p-a)*(p-b)*(p-c));
}

bool isinternal(double x1, double y1, double x2, double y2, double x3, double y3,double x4,double y4){
	double s = area(x1,y1,x2,y2,x3,y3);
	double s1 = area(x4,y4,x2,y2,x3,y3);
	double s2 = area(x1,y1,x4,y4,x3,y3);
	double s3 = area(x1,y1,x2,y2,x4,y4);
	if(s == s1+s2+s3){
		printf(&quot;D在三角形内部&quot;); 
		return true;
	}
	else{
		printf(&quot;D不在三角形内部&quot;); 
		return false;
	}
}
</code></pre><h4><a id="t3"></a><a id="__70"></a>第二题 数组实现乘积</h4><p>2、编写一个函数实现数组的乘积，假定积不会超过一百位 396 表示为 6 9 3</p><p><strong>思路：</strong></p><ul><li>先计算每一个位置的数字，然后再判断是否需要进位，然后最后进位的下标就是该乘积的长度</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">//思路：对数组进行初始化，然后每次保存两个数相乘的结果，然后依次进位 
void mult(int A[], int m, int B[], int n, int C[], int &amp;k){
	memset(C,0,sizeof(int)*100);
	
	for(int i = 0; i &lt; m; i++){			//先计算每个位置的值 
		for(int j =0; j &lt; n; j++){
			C[i+j] += A[i]*B[j];
		}
	}
	for(int  i =0; i &lt; 100; i++){
		if(C[i]&gt;=10){					//大于10，进位 
			C[i+1] += C[i]/10;
			C[i] = C[i]%10;
		}
		if(C[i] != 0){					//记录最后乘积的位数 
			k = i;
		}
	} 
} 

</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const _=e(a,[["render",l]]);export{b as __pageData,_ as default};
