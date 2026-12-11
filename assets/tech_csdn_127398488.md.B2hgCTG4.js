import{_ as n,o as e,c as a,a2 as r}from"./chunks/framework.DZ4hGonn.js";const f=JSON.parse('{"title":"18 计学","description":"","frontmatter":{"title":"18 计学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127398488","date":"2022-10-18 22:49:03"},"headers":[],"relativePath":"tech/csdn/127398488.md","filePath":"tech/csdn/127398488.md","lastUpdated":1797005230000}'),i={name:"tech/csdn/127398488.md"};function s(c,t,o,l,d,p){return e(),a("div",null,[...t[0]||(t[0]=[r(`<h1 id="_18-计学" tabindex="-1">18 计学 <a class="header-anchor" href="#_18-计学" aria-label="Permalink to &quot;18 计学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127398488" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>第一题算法题：</h4><p>k阶的斐波那契数列定义为f0 = 0， f1 = 0, … fk-2 = 0, fk-1 = 1;<br> fn = fn-1+fn-2+fn-3+…+fn-k, n = k, k+1,…<br> (1) 试求k阶的斐波那契数列的第m项值的非递归函数 F(k,m)<br> (2) 计算F(5,8)的值<br><strong>思路：</strong> 根据提示进行模拟即可</p><pre><code class="language-cpp">int Fibonacci(int k, int m){
	if(m &lt; k) return 0;	//小于k-1项直接返回0 
	if(m ==  k-1) return 1;	//等于k-1项，返回1 
	
	int a[m],i,j,ans = 0;		//a存放数列 ，ans存放下个斐波那契数列值 
	
	for(i = 0; i &lt; k-1; i++){
		a[i] = 0;
	}
	a[k-1] = 1;
	
	for(i = k; i &lt; m; i++){
		ans = 0;
		for(j=i-k; j &lt; i; j++){
			ans+=a[j];
		}
		a[i] = ans;
	}
	return a[m-1];
}

//F(5,8) = 4
</code></pre><h4><a id="t1"></a><a id="_31"></a>第二题算法题</h4><p>假定用两个一维数组L[1:n] 和R[1:n] 作为有n个节点二叉树的存储结构<br> L[i]和R[i]分别表示节点i的左孩子和右孩子，0表示为空，试写一个算法表示u是否为节点v的子孙</p><p><strong>思路：</strong> 递归算法较为简单</p><pre><code class="language-cpp">bool ischild(int L[], int R[], int v, int u){
	if(R[v]  == u || L[v] == u) return 1;			//如果v的左子树或者右子树为u  
	if(v == 0) return 0;							//遍历到空，则不是 
	return ischild(L,U,L[v],u) || ischild(L,U,R[v],u);		//递归遍历左右子树 
}

</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const u=n(i,[["render",s]]);export{f as __pageData,u as default};
