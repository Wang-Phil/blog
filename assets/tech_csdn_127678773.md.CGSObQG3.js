import{_ as e,o as r,c as n,a2 as a}from"./chunks/framework.DZ4hGonn.js";const u=JSON.parse('{"title":"18 软学","description":"","frontmatter":{"title":"18 软学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127678773","date":"2022-11-03 21:34:20"},"headers":[],"relativePath":"tech/csdn/127678773.md","filePath":"tech/csdn/127678773.md","lastUpdated":1797005230000}'),o={name:"tech/csdn/127678773.md"};function s(l,t,c,i,p,d){return r(),n("div",null,[...t[0]||(t[0]=[a(`<h1 id="_18-软学" tabindex="-1">18 软学 <a class="header-anchor" href="#_18-软学" aria-label="Permalink to &quot;18 软学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127678773" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p>1、编写一个二叉树自下而上，<strong>自左而右</strong>的层次遍历算法<br> 思路：<br> 自上而下，自左而右的算法：层次遍历<br> 自下而上，自右而左的算法：层次遍历入栈，再出栈<br> 自下而上，自左而右的算法：按层遍历，需要两个栈，一个队列，先一层一层遍历，然后将每层遍历的节点入栈，然后该层入栈结束后，再将栈中元素出栈，入栈到另外一个栈，保持原有顺序，再次出栈的时候便是自左而右<br><strong>代码：</strong></p><pre><code class="language-cpp">void reverselevel(tree root){
	tree queue[maxsize];
	tree stacklevel[maxsize];
	tree stack[maxsize];
	struct tnode *p;
	int front = -1, rear = -1,top_l = -1, top = -1;;
	queue[++rear] = root;
	
	while(rear != front){
		
		int levelnum = rear - front;	//统计每一层的个数
		for(int i = 0; i &lt; levelnum; i++){
			p = queue[++front];		//出队，入栈
			stacklevel[++top_l] =  p;
			if(p-&gt;left != NULL){					//左右孩子入队 
				queue[++rear] = p-&gt;left;
			}
			if(p-&gt;right != NULL){
				queue[++rear] = p-&gt;right;
			}
		}
		
		while(top_l &gt;= 0){				//每一层入栈，然后再出栈，得到从右往左的序列 
			p = stacklevel[top_l--];
			stack[++top] = p;
		} 	
	}
	while(top &gt;= 0){
		printf(&quot;%d &quot;, stack[top--]-&gt;data);
	} 
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const f=e(o,[["render",s]]);export{u as __pageData,f as default};
