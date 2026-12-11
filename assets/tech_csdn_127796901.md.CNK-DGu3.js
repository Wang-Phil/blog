import{_ as n,o as e,c as p,a2 as a}from"./chunks/framework.DZ4hGonn.js";const r="/blog/assets/03161f826e6ee19826782c3a.BTgBossW.png",h=JSON.parse('{"title":"19 计专","description":"","frontmatter":{"title":"19 计专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127796901","date":"2022-12-04 22:34:45"},"headers":[],"relativePath":"tech/csdn/127796901.md","filePath":"tech/csdn/127796901.md","lastUpdated":1797005230000}'),s={name:"tech/csdn/127796901.md"};function i(l,t,o,g,c,d){return e(),p("div",null,[...t[0]||(t[0]=[a(`<h1 id="_19-计专" tabindex="-1">19 计专 <a class="header-anchor" href="#_19-计专" aria-label="Permalink to &quot;19 计专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127796901" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="_1"></a>第一题</h4><p>1、字符串b是否是a的一部分，单链表形式存储</p><p><strong>思路：</strong> 链表的朴素匹配模式算法，需要两个节点指针，一个用来保存当前正在比较的指针p，一个是匹配失败的时候的指针nextp，当匹配成功时，一直往下比较<br> p = p-&gt;nextp，如果匹配失败，需要更新p和nextp, p = nextp,nextp = nextp-&gt;next</p><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct node{
	char str;
	struct node *next;
}*list;

bool ispart(list a, char b[]){				//朴素模式匹配算法 
	struct node *p = a,*nextp = a-&gt;next;		
	int n = strlen(b),i=0;
	while(p!=NULL &amp;&amp; i &lt; n){
		if(p-&gt;str == b[i]){			//匹配成功，继续匹配 
			i++;
			p = p-&gt;next;
		}
		else{
			i=0;					//同时b数组下标赋为0,从头开始比较
			p = nextp;				//重点：nextp表示如果失败，下一次主串的开始节点 
			nextp = p-&gt;next;
		}
	}
	if(i==n) return true;			//匹配成功 
	else return false;
} 
</code></pre><h3><a id="t2"></a><a id="_33"></a>程序设计</h3><h4><a id="t3"></a><a id="_34"></a>第一题</h4><p>1、教师信息有（工号，性别，姓名，入学年份），有文件input.txt，设计一个管理教师信息的程序</p><p><strong>思路：</strong></p><p>管理主要有增、删、改、查，这里主要实现增与删，还有sort排序</p><p><strong>结构体：</strong></p><pre><code class="language-cpp">typedef struct teacher{//教师信息存储单链表 
	int ID;
	int sex;
	char name[20];
	char year[20];
	struct teacher *next;
}*tlist; 
</code></pre><p><strong>文件中读取创建链表</strong></p><pre><code class="language-cpp">tlist read_file(char *s){
	FILE *fp;
	tlist head = (struct teacher *)malloc(sizeof(struct teacher));
	tlist p,q = head;			//读取信息节点 
	int end;			//判断是否结束 
	fp = fopen(s,&quot;r&quot;);
	if(fp == NULL){
		printf(&quot;FILE READ ERROR\\n&quot;);
		return NULL;
	}
	while(1){
		p = (struct teacher *)malloc(sizeof(struct teacher));
		end = fscanf(fp,&quot;%d %d %s %s&quot;, &amp;p-&gt;ID,&amp;p-&gt;sex, p-&gt;name, p-&gt;year);
		if(end == -1) break;				//读取失败，跳出循环
		q-&gt;next = p;					//读取成功,尾插法插入 
		q = q-&gt;next;	 
	}
	q-&gt;next = NULL;						//尾指针赋为空
	return head;						//返回带头结点的单链表 
}
</code></pre><p><strong>冒泡排序</strong></p><pre><code class="language-cpp">tlist sort_tlist(tlist head){				//冒泡排序 
	tlist pre=head,p=head-&gt;next,q;			//两个指针，用来遍历
	tlist tail = NULL;						//尾指针，用来判断冒泡排序是否结束 
	while(head-&gt;next!=tail){
		while(p-&gt;next!=tail){
			if(p-&gt;ID &gt; p-&gt;next-&gt;ID){		//升序排序 
				pre-&gt;next = p-&gt;next;;
				p-&gt;next = pre-&gt;next-&gt;next;
				pre-&gt;next-&gt;next = p;	
			}
			else{
				p = p-&gt;next;
			} 
			pre = pre-&gt;next;		
		}
		tail = p;							//重新赋值，继续比较 
		pre = head;
		p = pre-&gt;next;
	}
	return head; 
}
</code></pre><p><strong>删除ID为x为节点</strong></p><pre><code class="language-cpp">tlist deltlist(tlist head, int x){			//删除ID为x为节点
	tlist p = head-&gt;next,pre=head;
	while(p-&gt;ID != x){						//找到节点 
		pre = p;
		p = p-&gt;next;
	}
	pre-&gt;next = p-&gt;next;
	free(p);
	return head; 
}
</code></pre><p><strong>插入元素</strong></p><pre><code class="language-cpp">tlist insertslist(tlist head){//插入元素 
	tlist p = (struct teacher *)malloc(sizeof(struct teacher));
	tlist r = head;
	printf(&quot;请输入需要插入节点的ID,性别，姓名，入学年份\\n&quot;);
	scanf(&quot;%d %d %s %s&quot;,&amp;p-&gt;ID,&amp;p-&gt;sex,p-&gt;name,p-&gt;year);
	while(r-&gt;next != NULL &amp;&amp; r-&gt;next-&gt;ID  &lt; p-&gt;ID) r = r-&gt;next;				//找到插入位置
	p-&gt;next = r-&gt;next; 										//插入 
	r-&gt;next = p;
	return head; 
}
</code></pre><h4><a id="t4"></a><a id="_130"></a>第二题</h4><p>2、（2x+3y)^n 求第k项余数，例如（2x+3y)^3 = 8x^3 + 36x^2y + 54xy^2 + 27y^3，第二项余数为54，要求递归求第k项余数，不可使用全局遍历</p><p><strong>思路：</strong></p><p><img src="`+r+`" alt="在这里插入图片描述" loading="lazy"></p><p>这里与普通的（x+y）^n 有所不同，这里带了系数，所以需要分类讨论，主要分为四个条件</p><ul><li>1、如果是C00,直接返回1</li><li>2、如果是Cn0,计算,为2^n，用递归实现为依次计算Cn0 = Cn-10*2</li><li>3、如果是Cnn,计算为3^n，用递归实现为依次计算Cnn = Cn-1n-1*3</li><li>4、如果是Cnk,利用公式为Cnk = 2*C(n-1,k)+ 3 * C(n-1,k-1)</li></ul><p><strong>代码：</strong></p><pre><code class="language-cpp">int count_k(int n, int k){
	if(n==0 &amp;&amp; k == 0) return 1;				//C00 
	if(k==0) return 2*count_k(n-1,k); 			//Cn0
	if(n==k) return 3*count_k(n-1,k-1);			//Cnn
	else return 2*count_k(n-1,k)+3*count_k(n-1,k-1); //Cnk = Cn-1 k + Cn-1 k-1
} 
</code></pre><h4><a id="t5"></a><a id="_156"></a>第三题</h4><p>3、整型单链表删除数据为x的节点</p><p><strong>思路：</strong><br> 唯一一个需要注意的点就是，删除的时候需要用到<strong>循环条件进行删除保证</strong>，保证删除了所有值为x的元素</p><p><strong>代码：</strong></p><pre><code class="language-cpp">typedef struct lnode{
	int data;
	struct lnode *next;
}*llist;

void delnode(llist head, int x){
	llist p = head;
	while(p-&gt;next!=NULL){
		while(p-&gt;next-&gt;data == x){		//这里不能用if，如果出现连续多个x，if只会删除一个 
			llist q = p-&gt;next;
			p-&gt;next = p-&gt;next-&gt;next;
			free(q);
		}
		p = p-&gt;next;
	}
	p = head-&gt;next;
	while(p){
		printf(&quot;%d  &quot;,p-&gt;data);
		p = p-&gt;next;
	}
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const u=n(s,[["render",i]]);export{h as __pageData,u as default};
