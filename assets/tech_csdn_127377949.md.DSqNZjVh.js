import{_ as e,o as n,c as i,a2 as l}from"./chunks/framework.DZ4hGonn.js";const g=JSON.parse('{"title":"19 计学","description":"","frontmatter":{"title":"19 计学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127377949","date":"2022-10-17 22:03:42"},"headers":[],"relativePath":"tech/csdn/127377949.md","filePath":"tech/csdn/127377949.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/127377949.md"};function r(o,t,d,p,s,c){return n(),i("div",null,[...t[0]||(t[0]=[l(`<h1 id="_19-计学" tabindex="-1">19 计学 <a class="header-anchor" href="#_19-计学" aria-label="Permalink to &quot;19 计学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127377949" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="1Trightleftkey_0"></a>1、改造表头为T的双向链表，使其right域保持原来的位置关系，并且left域根据key值大小，从大到小排序</h4><p>思路：</p><ol><li>清空所有左指针</li><li>定义三个指针，p为当前的查找指针，q为当前的最小元素指针，tail为尾指针</li><li>不断找到最小元素，然后插入的当前的tail节点当中（尾插法，如果是从小到大就头插）</li><li>循环不断插入，直到所有节点都已经有左指针</li></ol><pre><code class="language-cpp">typedef struct DNode{
	int data;
	struct DNode *prior, *next;
}*Dlist; 

int LevelUp(DNode *head){
	int min;
	DNode *p, *q, *tail;			//p为查找指针，q为定位指针，tail为左链域的尾指针
	p = head-&gt;next; q = NULL; tail = head; 	//初始化
	
	while(p != head){			//清空所有左指针 
		p-&gt;prior = NULL;
		p = p-&gt;next; 
	} 
	
	while(true){		
		p = head-&gt;next;			//每次从新找最小元素
		min = MAX;
		
		while(p != NULL){
			if(p-&gt;prior != NULL) p = p-&gt;next;		//当前节点左指针已经为空说明已经排好序
			
			else if(p-&gt;data &lt; min){					//如果比当前最小值小，则交换位置 
				q = p;
				min = p-&gt;data;
				p = p-&gt;next;
			} 	
			else
				p = p-&gt;next;						//不是，继续往下找 
		}
		if(min == MAX)
			return 1;								//min没变，说明所有节点排好序了
		q-&gt;prior = tail;
		tail = q; 
	}
}
</code></pre><h4><a id="t1"></a><a id="2AB_46"></a>2、二叉树的后序遍历序列存放在数组A中，中序遍历序列存放在数组B中，根据后序和中序序列，创建二叉树</h4><p><strong>整体思路：</strong>（找到根节点在中序的划分，然后根据划分，递归建立左右子树）<br> （可以找个例子更好找到下标之间的关系）</p><ol><li>找到根节点，后序遍历为最后一个节点（先序为第一个节点）</li><li>找到根节点在中序的位置，然后计算左右子树长度</li><li>分别判断左右子树长度是否为空，不为空则建立左右子树<br> a)（1）左子树长度不为0，根据下标，找到在中序和后序左子树的位置，递归<br> （2）左子树长度为0，左子树为空<br> b)（1）右子树长度不为0，根据下标，找到在中序和后序右子树的位置，递归<br> （2）右子树长度为0，右子树为空</li><li>返回根节点</li></ol><pre><code class="language-cpp">typedef struct TNode{
	int data;
	struct TNode *left, *right;
}*Tree; 

Tree PostInCreate(int A[], int B[], int l1, int f1, int l2, int f2){
	TNode *root = (TNode *)malloc(sizeof(TNode));
	root-&gt;data = A[f1];
	int i = 0;
	for(i = 0; B[i] != root-&gt;data; i++);		//找到根节点在中序遍历的划分
	int llen = i - l2;							//左子树长度 
	int rlen = f2 - i; 							//右子树长度
	
	if(llen){									//递归建立左子树 
		root-&gt;left = PostInCreate(A, B, l1,l1+llen-1, l2, l2+llen-1);
	}
	else{										//左子树为空 
		root-&gt;left = NULL;
	}
	if(rlen){									//递归建立右子树 
		root-&gt;right = PostInCreate(A, B,f1-rlen, f1-1,f2-rlen+1, f2);
	} 
	else{										//右子树为空 
		root-&gt;right = NULL;
	}
	return root;
}

</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const h=e(a,[["render",r]]);export{g as __pageData,h as default};
