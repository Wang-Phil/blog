import{_ as e,o as n,c as r,a2 as a}from"./chunks/framework.DZ4hGonn.js";const f=JSON.parse('{"title":"12 计专","description":"","frontmatter":{"title":"12 计专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127972416","date":"2022-11-21 20:54:41"},"headers":[],"relativePath":"tech/csdn/127972416.md","filePath":"tech/csdn/127972416.md","lastUpdated":1797005230000}'),s={name:"tech/csdn/127972416.md"};function o(i,t,c,d,l,p){return n(),r("div",null,[...t[0]||(t[0]=[a(`<h1 id="_12-计专" tabindex="-1">12 计专 <a class="header-anchor" href="#_12-计专" aria-label="Permalink to &quot;12 计专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127972416" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p>1、查找链表倒数第k个节点</p><p><strong>思路：</strong></p><ul><li>两个指针，按照正常的思路是，先找到第k个节点，然后两个指针一起移动，答案的思路比较好，只需要一个for循环就可以解决。<strong>加了一个判断条件，在未到达第k个节点的时候，计数器+1，到了则移动第二个指针</strong></li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">
//2、查找链表倒数第k个节点
typedef struct node{
	int data;
	struct node *next;
}*list; 

int findrek(list head, int k){
	struct node *first = head, *second = head;
	int i = 0;
	 
	while(first != NULL){	//找到第k个元素 
		if(i &lt; k){			//不到第k个数，继续找 
			i++;
		}
		else{				//到了的话，第二个指针一起移动 
			second =  second-&gt;next;
		}
		first = first-&gt;next;
	}
	
	if(i == k){			//找到了 
		printf(&quot;%d &quot;,second-&gt;data);
		return 1;
	}
	else{			//未找到 
		return 0;
	}
}

</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const h=e(s,[["render",o]]);export{f as __pageData,h as default};
