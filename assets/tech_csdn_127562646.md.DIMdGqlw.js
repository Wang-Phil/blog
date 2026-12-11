import{_ as e,o as n,c as r,a2 as i}from"./chunks/framework.DZ4hGonn.js";const u=JSON.parse('{"title":"08 计学","description":"","frontmatter":{"title":"08 计学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127562646","date":"2022-10-27 23:10:19"},"headers":[],"relativePath":"tech/csdn/127562646.md","filePath":"tech/csdn/127562646.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/127562646.md"};function l(o,t,s,c,p,d){return n(),r("div",null,[...t[0]||(t[0]=[i(`<h1 id="_08-计学" tabindex="-1">08 计学 <a class="header-anchor" href="#_08-计学" aria-label="Permalink to &quot;08 计学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127562646" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>第一题算法题</h4><p>1、请写出字符串的朴素模式匹配算法，并进行时间复杂度分析</p><p><strong>思路：</strong></p><ol><li>输入两个字符串，分别求出两个字符串的长度，如果两个字符相同，继续匹配，未匹配到，则进行更新下标</li><li>更新规则：主串 i-j+1 子串 j = 0</li><li>若j最后为模式串长度，匹配成功，返回主串第一个匹配成功下标，否则返回-1</li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">int index(char s1[], char s2[]){
	int i=0, j=0;
	int len1 = strlen(s1), len2 = strlen(s2);
	while(i &lt; len1 &amp;&amp; j &lt; len2){
		if(s1[i] == s2[j]){
			i++;
			j++;
		}
		else{
			i = i-j+1;
			j=0;
		}
	}
	if(j == len2) return i-len2;
	else return -1;
}
</code></pre><h4><a id="t1"></a><a id="_29"></a>第二题算法题</h4><p>2、已知一颗二叉树的先根和后根遍历，设计一个递归算法，恢复二叉树</p><p><strong>思路：</strong></p><ol><li>根据先序找到根节点，然后再在中序中找到根节点位置，然后划分为左右子树</li><li>先创建根节点，然后再递归创建左右子树，最后返回根节点</li><li>注意最好<strong>先求出左子树长度</strong>，便于左子树的递归遍历，右子树的下标主要通过中序根节点的位置进行判断</li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">
\`\`\`cpp
typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree;

//利用递归的思想，每一次递归创建一个节点
struct tnode* CreateTree(int pre[], int in[], int b1, int e1, int b2, int e2){
	
	if(b1 &gt; e1 || b2 &gt; e2) return NULL; 		//递归出口，越界返回null 
	
	//创建根节点 
	struct tnode *root = (struct tnode *)malloc(sizeof(struct tnode));
	root-&gt;data = pre[b1];
	
	int i = b2;
	while(in[i] != pre[b1]) i++;  //首先找到先序第一个节点在中序的位置
	
	//求出当前左子树元素个数 
	int leftnum = i - b2;
	
	printf(&quot;%d\\n&quot;,root-&gt;data);
	//递归求出左右子树
	root-&gt;left =  CreateTree(pre, in, b1+1, b1+leftnum, b2, i-1); 		//右子树下标直接用i可以表示 
	root-&gt;right = CreateTree(pre, in, b1+leftnum+1, e1, i+1, e2);		//左子树用leftnum进行表示 
	 
	 //返回根节点 
	return root; 
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const g=e(a,[["render",l]]);export{u as __pageData,g as default};
