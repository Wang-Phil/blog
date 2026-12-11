import{_ as n,o as e,c as r,a2 as s}from"./chunks/framework.DZ4hGonn.js";const h=JSON.parse('{"title":"20 软专","description":"","frontmatter":{"title":"20 软专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127778928","date":"2022-11-09 22:13:45"},"headers":[],"relativePath":"tech/csdn/127778928.md","filePath":"tech/csdn/127778928.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/127778928.md"};function o(p,t,i,l,g,d){return e(),r("div",null,[...t[0]||(t[0]=[s(`<h1 id="_20-软专" tabindex="-1">20 软专 <a class="header-anchor" href="#_20-软专" aria-label="Permalink to &quot;20 软专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127778928" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="_1"></a>第一题</h4><p>删除一个树的指定节点的子树，写出树的存储结构，代码，算法思想，时间复杂度</p><pre><code class="language-cpp">typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree; 

void del(tree root){//	递归删除节点 
	if(root){
		if(root-&gt;left)	del(root-&gt;left);
		if(root-&gt;right) del(root-&gt;right);
		free(root);
	}
}

void pointed_del(tree root,int ans){//先序遍历查找，然后删除 
	if(root){
		if(root-&gt;data == ans){
			del(root-&gt;left);			//删除其节点的子树 
			del(root-&gt;right);
			root-&gt;left = NULL;			//不要忘了加后面的指针为空 
			root-&gt;right = NULL;
			return;
		}
		pointed_del(root-&gt;left, ans); 
		pointed_del(root-&gt;right, ans); 
	}
} //O(n)

</code></pre><h3><a id="t2"></a><a id="_33"></a>程序设计</h3><h4><a id="t3"></a><a id="_34"></a>第一题</h4><p>1、写出一个结构体，要求是一个单链表，里面装的是学号、姓名、成绩，还要把这个链表按照成绩由高到底排序</p><p>2、在上一道题的基础上，有一个和上一个题一样的单链表，读取一个文件里面的学生成绩等信息方法新生成的链表里，最后再把两道题的链表进行归并排序</p><p><strong>结构体表示：</strong></p><pre><code class="language-cpp">typedef struct stu{
	char id[20];
	char name[20];
	int score;
	struct stu *next;
}*slist; 
</code></pre><p><strong>链表排序算法：</strong></p><p><strong>冒泡排序</strong></p><p>需要初始化四个指针，pre，p，q，tail，<strong>最关键的是tail指针，用来判断冒泡的进度</strong>，其中pre，p指针用来判断第一层循环，q用来第二层循环</p><pre><code class="language-cpp">slist listsort(slist head){//带头结点的单链表冒泡排序 
	struct stu *pre=head,*p=head-&gt;next, *q;	//三个工作节点，pre保存p的前驱节点，q指向下一个节点 
	struct stu *tail=NULL;			//尾指针，每次冒泡前移 
	while(p!=tail){
		q = p-&gt;next;
		while(q!=tail){
			if(p-&gt;score &lt; q-&gt;score){//降序排序 
				pre-&gt;next = q;
				p-&gt;next = q-&gt;next;
				q-&gt;next = p; 
			}
			q = q-&gt;next;
		}
		tail = p;					//tail前移 
		pre = head;					//重新从头开始比较 
		p = head-&gt;next;
	}
}
</code></pre><p><strong>直接插入排序</strong></p><p>需要初始化三个指针pre，p，r，pre</p><ul><li>首先需要<strong>断链</strong>，第一个链表只有一个节点，用于插入，<strong>pre表示</strong></li><li>第二个链表，用来遍历，每次遍历一个节点，用<strong>p表示</strong>，然后将p插入pre所在链表，<strong>r指针指向p的下一个节点</strong>，方便下一次的插入</li></ul><pre><code class="language-cpp">slist insertsort(slist head){//带头结点的单链表插入排序
	struct stu *pre=head,*p = head-&gt;next, *r = p-&gt;next; 
	p-&gt;next = NULL;		//断链，进行插入排序
	p = r;
	while(p!=NULL){
		r = p-&gt;next;	//保存p后序指针
		pre = head;		//从头开始比较 
		while(pre-&gt;next != NULL &amp;&amp; pre-&gt;next-&gt;score &gt; p-&gt;score){//找到插入的节点 
			pre = pre-&gt;next;
		}
		p-&gt;next = pre-&gt;next;
		pre-&gt;next = p;		//插入节点 
		p = r; 
	} 
	return head; 
}
</code></pre><p><strong>具体实现的代码</strong></p><pre><code class="language-cpp">slist readfromfile(char *file){
	FILE *fp;
	slist head = (struct stu *)malloc(sizeof(struct stu));
	slist p = head;
	fp = fopen(file,&quot;r&quot;);
	if(fp == NULL){
		printf(&quot;FILE OPEN ERROR\\n&quot;);
	}
	while(1){//未到文件末尾 ,尾插法建立单链表 
		struct stu *r = (struct stu *)malloc(sizeof(struct stu));
		int end = fscanf(fp,&quot;%s %s %d&quot;,r-&gt;id,r-&gt;name,&amp;r-&gt;score); 
		if(end == EOF) break;		//如果读取出错，直接跳出 
		p-&gt;next = r;
		p = r;
	}
	p-&gt;next = NULL;
	return head;
}
	
slist mergestu(slist head1, slist head2){//排序
	slist p,q,r;
	slist newhead = (struct stu *)malloc(sizeof(struct stu));
	head1 = insertsort(head1);
	head2 = insertsort(head2);
	p = head1-&gt;next;
	q = head2-&gt;next;
	r = newhead;
	while(p!=NULL &amp;&amp; q!=NULL){
		if(p-&gt;score &gt; q-&gt;score){
			r-&gt;next = p;
			r = r-&gt;next;
			p = p-&gt;next;
		}
		else{
			r-&gt;next = q;
			r = r-&gt;next;
			q = q-&gt;next;
		}
	}
	if(p!=NULL){
		r-&gt;next = p;
	} 
	if(q!=NULL){
		r-&gt;next = q;
	}
	return newhead;
} 
</code></pre><h4><a id="t4"></a><a id="_152"></a>第二题</h4><p>2、对于一个给定的正整数n，变成全是质数相乘的形式，90 = 2<em>3</em>3*5</p><p><strong>思路：</strong><br> 首先明白一个定理：<strong>大于1的整数一定可以表示为素数的乘积</strong></p><p>所以整体的实现思路就是直接不断的从i=2开始除，如果能够整除，就继续整除，不能整除就找下一个质数去除</p><p><strong>代码：</strong></p><pre><code class="language-cpp">int outprime(int n){
	int i,count=0,flag=1;
	for(i=2;i!=1;i++){
		while(i){//一直循环到该质因数不能被整除后跳到else中
			if(n%i==0){ 
				if(flag == 1){//第一次输出
					flag  = 0;
					printf(&quot;%d = %d&quot;,n,i);
				}
				else{
					printf(&quot;*%d&quot;,i);
				}
				n = n/i; 
				count++;	//质因数个数
			}
			else{	//该质因数已经除完 
				break;
			}
		}
	}
	return count;
}

</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const u=n(a,[["render",o]]);export{h as __pageData,u as default};
