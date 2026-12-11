import{_ as n,o as e,c as r,a2 as o}from"./chunks/framework.DZ4hGonn.js";const c=JSON.parse('{"title":"15 计学","description":"","frontmatter":{"title":"15 计学","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127455727","date":"2022-10-21 23:33:32"},"headers":[],"relativePath":"tech/csdn/127455727.md","filePath":"tech/csdn/127455727.md","lastUpdated":1797005230000}'),l={name:"tech/csdn/127455727.md"};function i(a,t,s,g,p,d){return e(),r("div",null,[...t[0]||(t[0]=[o(`<h1 id="_15-计学" tabindex="-1">15 计学 <a class="header-anchor" href="#_15-计学" aria-label="Permalink to &quot;15 计学&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127455727" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>算法题第一题</h4><p>1、给定两个单链表，头指针分别为head1 和head2，设计一个算法判断是否相交，如果相交则返回第一个节点，要求算法时间复杂度为O(lenth1+length2)</p><p><strong>思路：</strong> 如果两个链表相交，必然不会是X型，因为单链表只有一个next指针，所有如果存在相交节点，那么在相交节点以及之后的节点都是相同的节点。关键是如何找到相同的节点<br><strong>相同部分的链表长度相同，所以只需要两个链表在同一长度开始同时遍历，如果找到了两个链表某个节点相同的时候，这个节点便为链表的相交起始部位</strong><br> 具体操作：</p><ol><li>首先求得两个链表的长度，然后较长的链表先走长度之差</li><li>再一起往后走，直到有相同的节点出现</li></ol><p><strong>代码</strong></p><pre><code class="language-cpp">typedef struct lnode{
	int data;
	struct lnode *next;
}*list;

//求链表长度 
int GetListLen(list head){
	lnode *p = head;
	int count = 0;
	while( p!= NULL){
		p = p-&gt;next;
		count++;
	}
	return count; 
}
//判断是否有交点 ，思路：求出二者长度之差，先让长度较长的那部分先走长度长的那一部分，然后短的和长的一起走，如果有相同的交点，那么就返回，没有就继续走，直到为空 
list GetIntersectionNode(list head1, list head2){
	
	if(head1 == NULL || head2 == NULL) return NULL; 	//有空的情况，直接返回空 
	
	int len1 = GetListLen(head1);
	int len2 = GetListLen(head2);
	lnode *longlist = head1;
	lnode *shortlist = head2;
	int dist = len2 &gt; len1 ? len2-len1 : len1-len2;
	if(len2 &gt; len1){
		longlist = head2;
		shortlist = head1;
	}
	
	while(dist){				//长的那部分先走 
		longlist = longlist-&gt;next;
		dist--;
	}
	
	while(longlist != NULL){		//然后一起走 
		if(longlist == shortlist){
			return longlist;
		}
		else{
			longlist = longlist-&gt;next;
			shortlist = shortlist-&gt;next;
		}
	}
	
	return NULL;
	
}
</code></pre><h4><a id="t1"></a><a id="_63"></a>算法题第二题</h4><p>2、统计二叉树各层独生叶节点（既是叶节点又无兄弟节点的数目）。要求：编写函数LeafBrotherInEachLevel(root)，输出以root为根的二叉树<strong>各层</strong>的独生叶节点的数目<br><strong>思路：<strong>这里需要注意是输出各层的节点个数，而不只是单纯的统计。因为是各层，所以很容易想到树的</strong>层次遍历算法</strong><br><strong>具体操作：</strong></p><ol><li>层边遍历采用<strong>每一层每一层的遍历</strong>，先统计每层的个数，然后直接一层遍历，而不是单个节点进行遍历</li><li>在判断了左孩子为空右孩子不为空的时候，还得<strong>继续判断左孩子的左孩子，与左孩子的右孩子都为空</strong>，才能确定这是一个独生叶节点</li><li>额外添加一个遍历<strong>记录层数</strong></li></ol><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct  tnode{
	int data;
	struct tnode *left, *right;
}*tree;

void LeafBrotherInEachLevel(tree root){
	//层次遍历
	if(root == NULL){
		printf(&quot;0 层 0 个独生节点\\n&quot;);
		return;
	} 
	if(root-&gt;left== NULL &amp;&amp; root-&gt;right == NULL){
		printf(&quot;0 层 1 个独生节点\\n&quot;);
		return;
	}
	printf(&quot;0 层 0 个独生节点\\n&quot;);
	
	tree queue[maxsize];
	int front = -1, rear = -1;
	int level = 1;
	queue[++rear] = root;
	
	while(front != rear){
		int n = rear - front;   //表示该层的节点个数
		
		int count = 0; 			//当前层独生节点个数
		for(int i = 0; i &lt; n; i++){
			tnode *p = queue[++front];
			if(p-&gt;left != NULL &amp;&amp; p-&gt;right == NULL){//左孩子为独生节点 
				if(p-&gt;left-&gt;left == NULL &amp;&amp; p-&gt;left-&gt;right == NULL) 
					count++;
			}
			if(p-&gt;left == NULL &amp;&amp; p-&gt;right != NULL){//右孩子为独生节点 
				if(p-&gt;right-&gt;left == NULL &amp;&amp; p-&gt;right-&gt;right == NULL) 
					count++;
			}
			if(p-&gt;left != NULL){//左右孩子入队列 
				queue[++rear] = p-&gt;left;
			} 
			if(p-&gt;right != NULL){//左右孩子入队列 
				queue[++rear] = p-&gt;right;
			}
		} 
		if(rear != front){
			printf(&quot;%d 层 %d 个独生节点\\n&quot;,level++, count);
		}
	} 	
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const f=n(l,[["render",i]]);export{c as __pageData,f as default};
