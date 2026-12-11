import{_ as n,o as e,c as r,a2 as a}from"./chunks/framework.DZ4hGonn.js";const u=JSON.parse('{"title":"21 计专","description":"","frontmatter":{"title":"21 计专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127738155","date":"2022-11-07 20:13:57"},"headers":[],"relativePath":"tech/csdn/127738155.md","filePath":"tech/csdn/127738155.md","lastUpdated":1797005230000}'),o={name:"tech/csdn/127738155.md"};function i(p,t,s,l,d,g){return e(),r("div",null,[...t[0]||(t[0]=[a(`<h1 id="_21-计专" tabindex="-1">21 计专 <a class="header-anchor" href="#_21-计专" aria-label="Permalink to &quot;21 计专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127738155" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>第一题</h4><p>1、编写函数成反转链表，给定一个链表，从表头开始每两个相邻的节点为一对，反转每一对链表的两个节点，要求交换节点位置，不是交换节点的值，整体顺序不变末尾若是单个节点，则该节点位置不变，如12345，反转后为21435<br><strong>思路</strong><br> 需要三个指针进行，交换节点，同时头指针的交换与后序指针的交换有所区别<br><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct node{
	int data;
	struct node *next;
}*list; 

list reverse(list head){ 
	int flag = 1;
	if(head-&gt;next == NULL) return head;					//为单节点直接返回空 
	node *p=head-&gt;next, *pre=head,*temp=head;			//一对链表，用于交换
	while(p!=NULL){								//需要保存三个节点进行交换 
		if(flag){										//头结点 
			pre-&gt;next = p-&gt;next;					
			p-&gt;next = pre;
			head = p;
			flag = 0;
		}
		else{											//非头结点 
			pre-&gt;next = p-&gt;next;					
			p-&gt;next = pre;
			temp-&gt;next = p; 
		}
		
		temp = pre; 
		if(pre-&gt;next-&gt;next == NULL) break;				//为空，跳出循环 
		pre = pre-&gt;next; 								//继续往下找
		p = pre-&gt;next; 
	}
	temp = head;
	while(temp!=NULL){
		printf(&quot;%d  &quot;,temp-&gt;data);
		temp = temp-&gt;next;
	}
	return head;
}
</code></pre><h4><a id="t1"></a><a id="_42"></a>第二题</h4><p>3、给定一颗二叉树，若二叉树中的某个节点其左子树所有节点之和与右子树节点之和相等，称为平衡节点，判断节点值为正数的二叉树是否存在平衡节点<br><strong>思路</strong> 利用递归，一个计算以该节点为根节点的值，一个判断是否为平衡节点<br><strong>代码</strong></p><pre><code class="language-cpp">typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree;

int sum(tree root){	//求节点和 
	if(root==NULL) return 0;
	return sum(root-&gt;left)+sum(root-&gt;right)+root-&gt;data;
}

bool judge(tree root){	//判断是否有平衡二叉节点 
	if(root==NULL) return false;
	if(root-&gt;left!=NULL&amp;&amp;root-&gt;right!=NULL){		//这个条件不能去掉，如果左右子树为空时，左右子树之和是相同的 
		if(sum(root-&gt;left) == sum(root-&gt;right)) 
			return true;
	}
	return judge(root-&gt;left) || judge(root-&gt;right);
}
</code></pre><h4><a id="t2"></a><a id="_67"></a>第三题</h4><p>给定一个元素值都大于0的整数集合，编写函数，计算如下一个最大子集<br> 1）子集中元素互不相等<br> 2） 子集总任意两个元素大者除于小者的余数为0<br><strong>思路：</strong> 先利用二进制算法求子集，然后再判断是否满足条件</p><pre><code class="language-cpp">//排序算法
void sort_a(int a[], int n){
	int i,temp;
	for(i=0; i &lt; n; i++){	//升序排序 
		for(int j=0;j&lt;n-1;j++){
			if(a[j]&gt;a[j+1]){
				temp = a[j];
				a[j] = a[j+1];
				a[j+1] = temp;
			}
		}
	}
} 
void num_max(int a[], int n){
	int i,j,max=0,count=0,flag=0;
	int b[n]={0};
	int maxnum[n]={0};
	
	sort_a(a,n);
	for(i=0; i &lt; 1&lt;&lt;n;i++){
		count=0;						//当前子集元素个数
		int b[n]={0};					//存放当前子集
		for(int j=0; j &lt; n; j++){		//求子集
			if(i &amp; (1 &lt;&lt; j)){
				b[count++] = a[j];
			}
		}
		if(count&gt;max){					//个数更多
			flag = 1;
			for(int j=1; j &lt; count; j++){	//判断条件
				if(b[j] == b[j-1] || b[j]%b[j-1]!=0){
					flag = 0;
					break;
				}
			}
			if(flag==1){	//条件成立，更新maxnum数组
				for(int j=0;j&lt;count;j++){
					maxnum[j] = b[j];
				}
				max = count;
			}
		}
	}
	for(i=0;i&lt;max;i++){
		printf(&quot;%d   &quot;,maxnum[i]); 
	}
} 

</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const f=n(o,[["render",i]]);export{u as __pageData,f as default};
