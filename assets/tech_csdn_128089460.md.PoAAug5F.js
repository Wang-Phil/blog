import{_ as n,o as e,c as a,a2 as l}from"./chunks/framework.DZ4hGonn.js";const c=JSON.parse('{"title":"链表大总结（王道加红皮书）","description":"","frontmatter":{"title":"链表大总结（王道加红皮书）","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/128089460","date":"2022-12-17 19:32:48"},"headers":[],"relativePath":"tech/csdn/128089460.md","filePath":"tech/csdn/128089460.md","lastUpdated":1797005230000}'),p={name:"tech/csdn/128089460.md"};function i(g,t,d,s,r,h){return e(),a("div",null,[...t[0]||(t[0]=[l(`<h1 id="链表大总结-王道加红皮书" tabindex="-1">链表大总结（王道加红皮书） <a class="header-anchor" href="#链表大总结-王道加红皮书" aria-label="Permalink to &quot;链表大总结（王道加红皮书）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/128089460" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p></p><div class="toc"><h4><a id="t0"></a>文章目录</h4><ul><li><a href="/blog/tech/csdn/128089460.html#_1">链表总结</a></li><li><ul><li><a href="/blog/tech/csdn/128089460.html#_2">单链表</a></li><li><ul><li><a href="/blog/tech/csdn/128089460.html#_4">结构体表示：</a></li><li><a href="/blog/tech/csdn/128089460.html#1x_15">1、不带头结点的单链表，递归删除所有结点值为x的链表</a></li><li><a href="/blog/tech/csdn/128089460.html#2_35">2、链表的排序（默认带头结点）</a></li><li><ul><li><a href="/blog/tech/csdn/128089460.html#1_37">（1）直接插入排序</a></li><li><a href="/blog/tech/csdn/128089460.html#2_65">（2）冒泡排序</a></li><li><a href="/blog/tech/csdn/128089460.html#3__NlogN__108">(3)二路归并排序 时间复杂度NlogN 在链表排序中属于较好的一种排序方式</a></li></ul></li><li><a href="/blog/tech/csdn/128089460.html#3_155">3、给两个单链表，找到公共节点</a></li><li><a href="/blog/tech/csdn/128089460.html#4__209">4、将一个链表带头结点的链表分解为两个链表，一个含有奇数序列 ，一个含有偶数序列</a></li><li><a href="/blog/tech/csdn/128089460.html#5ABABCAB_248">5、设A，B为两个单链表（带头结点），元素递增有序。设计一个算法，求A与B的公共元素，并产生单链表C，要求不破坏A,B的节点</a></li><li><a href="/blog/tech/csdn/128089460.html#6ABABA_283">6、已知两个带头结点链表A，B分别表示两个集合，元素递增排序，求A与B的交集，并存放于A链表中</a></li><li><a href="/blog/tech/csdn/128089460.html#7KMP__A__a1_a2am__B__b1_b2bnBA_317">7、链表的KMP算法 已知整数序列 A = a1, a2,...,am。 B = b1, b2,...,bn,存入两个单链表，判断B是否为A的连续子序列</a></li><li><a href="/blog/tech/csdn/128089460.html#8_1234521435_346">8、 编写函数成反转链表，给定一个链表，从表头开始每两个相邻的节点为一对，反转每一对链表的两个节点，要求交换节点位置，不是交换节点的值，整体顺序不变末尾若是单个节点，则该节点位置不变，如12345，反转后为21435</a></li><li><a href="/blog/tech/csdn/128089460.html#9_381">9、链表的合并，将两个链表合并为一个升序链表（尾插法）（降序：头插法）</a></li><li><a href="/blog/tech/csdn/128089460.html#10k_424">10、查找链表的倒数第k个节点(不带头结点）</a></li><li><a href="/blog/tech/csdn/128089460.html#11_456">11、找到链表中最小的节点并放到最前面</a></li><li><a href="/blog/tech/csdn/128089460.html#12__488">12、 判断单链表是否有环，如果有的话，返回环的起始位置</a></li><li><a href="/blog/tech/csdn/128089460.html#13mdatann_516">13、单链表保存m个整数，|data|</a></li></ul></li></ul></li></ul></div><p></p><h2><a id="t1"></a><a id="_1"></a>链表总结</h2><h3><a id="t2"></a><a id="_2"></a>单链表</h3><h4><a id="t3"></a><a id="_4"></a>结构体表示：</h4><pre><code class="language-c">typedef struct node{
	int data;
	struct node *next;
}*list;
</code></pre><h4><a id="t4"></a><a id="1x_15"></a>1、不带头结点的单链表，递归删除所有结点值为x的链表</h4><p><strong>注意</strong>必须加引用，<strong>不加引用会断链</strong></p><pre><code class="language-c">void deletenode(list &amp;head, int x){			//必须加引用 
	struct node *p;
	if(head == NULL) return;
	else if(head-&gt;data == x){
		p = head;
		head = head-&gt;next;					//这里不会断链 head-&gt;next = head-&gt;next-&gt;next
		free(p);
		deletenode(head, x); 
	}
	else{
		deletenode(head-&gt;next, x);
	}
} 
</code></pre><h4><a id="t5"></a><a id="2_35"></a>2、链表的排序（默认带头结点）</h4><h5><a id="1_37"></a>（1）直接插入排序</h5><p><strong>思路：</strong></p><ul><li>需要三个指针 <ul><li>一个工作指针p</li><li>一个指针nextp 保存p的next指针用于后序遍历</li><li>一个遍历指针q 找到插入位置，每次找的时候，指向head，比较head-&gt;next</li></ul></li></ul><p><strong>代码：</strong></p><pre><code class="language-c">void  InsertSort_Node(list &amp;head){
	struct node *p = head-&gt;next,*nextp, *q;
	head-&gt;next = NULL;
	while(p!=NULL){
		nextp = p-&gt;next;
		q = head;
		while(q-&gt;next!=NULL &amp;&amp; q-&gt;next-&gt;data &lt; p-&gt;data){//找到插入位置 
			q = q-&gt;next;
		}
		p-&gt;next = q-&gt;next;								//插入 
		q-&gt;next = p;
		p = nextp;
	}
}
</code></pre><h5><a id="2_65"></a>（2）冒泡排序</h5><p><strong>思路：</strong></p><ul><li>设置四个指针 <ul><li>q指针用来每一层的遍历</li><li>pre指针，指向q的前一个节点方便指针的交换</li><li>q指针，用来比较</li><li>tail指针，指向未排好序的最后一个节点</li></ul></li><li>实现方式： <ul><li>模拟冒泡排序，每次pre和p都重新指向头结点，以及下一个节点</li><li>如果前一个数比后一个数大，交换指针</li><li>不是的话，先让p走一步</li><li>随后pre往后走一步，<strong>q指向p的下一个节点（这里保证不管交换还是没交换q节点都可以指向下一个比较的节点）</strong></li><li>注意结束后，要更新tail指针，双重while循环也是与tail指针比较的</li></ul></li></ul><p><strong>代码：</strong></p><pre><code class="language-c">void BubbleSort_Node(list &amp;head){
	struct node *pre,*p,*q; 
	struct node *tail = NULL;			//尾指针，每次冒泡排序之后，最后一个元素都已经确定顺序 
	while(head-&gt;next!= tail){			//冒泡次数 
		pre = head;
		p = head-&gt;next;
		q = p-&gt;next;
		while(p-&gt;next!=tail){			//冒泡长度 
			if(p-&gt;data &gt; q-&gt;data){		//如果前一个数比后一个数大，交换指针 
				pre-&gt;next = q;
				p-&gt;next = q-&gt;next;
				q-&gt;next =  p; 
			}
			else{
				p = p-&gt;next;		//不用交换指针，继续往下找 
			}
			pre = pre-&gt;next;		//p指针已经在上面的if和else中移动了，无需再移动 
			q = p-&gt;next; 
		}
		tail = p;					//经过一次冒泡，当前最后一个元素已经排好序，tail前移 
	}
}
</code></pre><h5><a id="3__NlogN__108"></a>(3)二路归并排序 时间复杂度NlogN 在链表排序中属于较好的一种排序方式</h5><p><strong>思路：</strong></p><ol><li>利用快慢指针找到中点，将链表分为左右两个链表</li><li>递归找到左右链表的中点</li><li>当递归中只剩下一个节点时，合并链表节点</li></ol><p><strong>代码：</strong></p><pre><code class="language-c">list Merge_Node(list head1, list head2){			//合并两个有序链表 
	list newhead = (list)malloc(sizeof(struct node));
	list p = newhead;								//工作指针 
	while(head1 != NULL &amp;&amp; head2 !=NULL){
		if(head1-&gt;data &gt; head2-&gt;data){
			p-&gt;next = head2;
			head2 = head2-&gt;next;
		}
		else{
			p-&gt;next = head1;
			head1 = head1-&gt;next;
		}
		p = p-&gt;next;
	} 
	if(head1!=NULL) p-&gt;next = head1;
	if(head2!=NULL) p-&gt;next = head2;
	return newhead-&gt;next; 
} 

list TwoRoadMergeSort_Node(list head){
	if(head == NULL || head-&gt;next == NULL) return head;
	list fast = head;
	list slow = head;
	while(fast-&gt;next != NULL &amp;&amp; fast-&gt;next-&gt;next != NULL){
		fast = fast-&gt;next-&gt;next;
		slow = slow-&gt;next;
	} 
	list mid = slow-&gt;next;							//找到中点 
	slow-&gt;next = NULL;
	list left =  TwoRoadMergeSort_Node(head);		//递归找中点 
	list right = TwoRoadMergeSort_Node(mid);
	return Merge_Node(left, right);					//归并 
} 

</code></pre><h4><a id="t6"></a><a id="3_155"></a>3、给两个单链表，找到公共节点</h4><p><strong>思路：</strong></p><ul><li>找到长链表与短链表，长的链表先把长的走完，然后一起走，遇到相同的节点就返回，否则继续走</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">int Length_Node(list head){//不带头结点 	求链表长度
	int num = 0;
	list p = head;
	while(p!=NULL){
		num++;
		p = p-&gt;next;
	} 
	return num;
} 

list FindSameNode(list head1, list head2){
	int len1 = Length_Node(head1);
	int len2 = Length_Node(head2);
	list longlist, shortlist;
	int dist;
	if(len1&gt;len2){					//找到长的链表与短的链表 
		dist = len1 - len2;
		longlist = head1;
		shortlist = head2;
	}
	else{
		dist = len2 - len1;
		longlist = head2;
		shortlist = head1;
	}
	
	while(dist){					//长的链表先走完更长的那部分 
		longlist = longlist-&gt;next;
		dist--; 
	}
	while(longlist != NULL){		//找公共节点 
		if(longlist == shortlist){
			return longlist;
		}
		else{
			longlist = longlist-&gt;next;
			shortlist = shortlist-&gt;next; 
		}
	}
	return NULL;					//未找到 
} 
</code></pre><h4><a id="t7"></a><a id="4__209"></a>4、将一个链表带头结点的链表分解为两个链表，一个含有奇数序列 ，一个含有偶数序列</h4><p><strong>思路：</strong></p><ul><li>创建一个节点head2，用来当第二个链表的头结点</li><li>p指针指向所给链表head1的next，然后将head1-&gt;next置为空，方便后序插入</li><li>遍历p节点</li><li>添加计数器num <ul><li>如果是奇数就将p节点添加到head1的工作指针p1中</li><li>如果是偶数就将p节点添加到head2的工作指针p2中</li></ul></li></ul><p><strong>代码：</strong></p><pre><code class="language-c">list DivlistToTwo(list &amp;head1){
	list p = head1-&gt;next,q,p1,p2;	//p1,p2为head1，head2工作指针 
	list head2 = (list)malloc(sizeof(struct node));
	head1-&gt;next = NULL;
	p1 = head1;						//工作指针指向对应头结点 
	p2 = head2;	
	int num = 1;					//添加计数器 
	while(p!=NULL){					//遍历p节点 
		if(num%2==1){				//奇数节点 
			p1-&gt;next = p;
			p1 = p1-&gt;next;
		}
		else{						//偶数节点 
			p2-&gt;next = p;
			p2 = p2-&gt;next;
		}
		num++;						//继续遍历 
		p = p-&gt;next;
	}
	if(p1) p1-&gt;next =NULL;			//尾部置空 
	if(p2) p2-&gt;next =NULL;
	return head2;					//返回另外一个节点 
}
</code></pre><h4><a id="t8"></a><a id="5ABABCAB_248"></a>5、设A，B为两个单链表（带头结点），元素递增有序。设计一个算法，求A与B的公共元素，并产生单链表C，要求不破坏A,B的节点</h4><p><strong>思路：</strong></p><ul><li>两个工作指针，pa，pb，创建新的头结点C，另外设一个新的工作指针pc</li><li>pa，pb指针一起走，哪个指针小，哪个指针先走，直到相同，相同创建节点加入pc中</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">list FindPublicNode(list A, list B){
	list pa = A-&gt;next, pb = B-&gt;next,pc,temp;		//pa，pb,pc为A,B,C的工作指针,temp申请新的节点并入C中 
	list C = (list)malloc(sizeof(struct node));
	pc = C;
	while(pa != NULL &amp;&amp; pb != NULL){
		if(pa-&gt;data &lt; pb-&gt;data){			//pa小，pa往前走 
			pa = pa-&gt;next;
		}
		else if(pb-&gt;data &lt; pa-&gt;data){		//pb小，pb往前走 
			pb = pb-&gt;next;
		}
		else{								//两个节点相同 
			temp = (struct node *)malloc(sizeof(struct node));
			temp-&gt;data = pa-&gt;data; 			//加入C中 
			pc-&gt;next = temp;
			pc = pc-&gt;next;					//工作指针继续往后找 
			pa = pa-&gt;next;
			pb = pb-&gt;next; 
		} 
	}
	pc-&gt;next = NULL;
	return C;
} 
</code></pre><h4><a id="t9"></a><a id="6ABABA_283"></a>6、已知两个带头结点链表A，B分别表示两个集合，元素递增排序，求A与B的交集，并存放于A链表中</h4><p><strong>思路：</strong></p><ul><li>和上一题基本一致，存放于A链表中说明得释放A中多余节点，当pa较小时，删除pa节点，<strong>这里涉及删除节点，所以使用pa-&gt;next来遍历可以省略一个节点保存pa的前驱节点</strong></li><li><strong>同时在遍历完之后，如果pa指针不为空，记得需要删除后序的节点</strong></li></ul><p><strong>代码：</strong></p><pre><code class="language-c">void InterNode(list &amp;A, list B){
	list pa = A, pb = B-&gt;next,temp;			//两个工作指针
	while(pa-&gt;next!=NULL &amp;&amp; pb !=NULL){
		if(pa-&gt;next-&gt;data &lt; pb-&gt;data){		//pa更小，删除节点pa-&gt;next
			temp = pa-&gt;next;
			pa-&gt;next = pa-&gt;next-&gt;next; 
			free(temp);
		}
		else if(pb-&gt;data &lt; pa-&gt;next-&gt;data){//pb更小，继续往后找，看看有无更大的 
			pb = pb-&gt;next;
		} 
		else{								//相同了，就继续往后找 
			pb = pb-&gt;next;
			pa = pa-&gt;next;
		}
	}
	while(pa-&gt;next!=NULL){					//后面还有节点，继续删除 
		temp = pa-&gt;next;
		pa-&gt;next = pa-&gt;next-&gt;next;
		free(temp);
	} 
} 
</code></pre><h4><a id="t10"></a><a id="7KMP__A__a1_a2am__B__b1_b2bnBA_317"></a>7、链表的KMP算法 已知整数序列 A = a1, a2,…,am。 B = b1, b2,…,bn,存入两个单链表，判断B是否为A的连续子序列</h4><p><strong>思路</strong>：</p><ul><li>链表的朴素模式匹配算法</li><li>双指针pa，pb分别用来遍历，p指针用来记录下一次pa的指针指向</li><li>当两个节点值相同时，继续比较，不同pb重头开始比较，pa从下一个前面记录的下一个节点开始比较</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">bool IsPartNode(list A, list B){
	list pa = A-&gt;next, pb = B-&gt;next,p = A-&gt;next;		//pa，pb为比较节点， p为遍历节点 
	while(pa != NULL &amp;&amp; pb != NULL){					//遍历节点 
		if(pa-&gt;data == pb-&gt;data){						//相同就继续比较		
			pa = pa-&gt;next;		
			pb = pb-&gt;next;
		} 
		else{											//不同的话，pb从头开始比较，pa从下一个节点开始比较 
			p = p-&gt;next;
			pb = B-&gt;next;
			pa  = p;
		}
	}
	if(pb == NULL) return true;							//pb遍历完，说明找到了 
	else return false; 									//pb没遍历完，说明没找到 
} 
</code></pre><h4><a id="t11"></a><a id="8_1234521435_346"></a>8、 编写函数成反转链表，给定一个链表，从表头开始每两个相邻的节点为一对，反转每一对链表的两个节点，要求交换节点位置，不是交换节点的值，整体顺序不变末尾若是单个节点，则该节点位置不变，如12345，反转后为21435</h4><p><strong>思路：</strong></p><ul><li>反转两个链表需要三个指针prepre，pre，p</li><li>如果是不带头结点，需要注意<strong>第一次涉及到第一个节点的交换有一些不一样</strong></li><li>在下一次的指针分配时<strong>需要保证有后序指针才可以交换</strong>，如果已经交换完，或者只剩最后一个节点，直接break就可以了</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">void ReVerSeTwoNode(list &amp;head){
	int flag = 1;
	if(head == NULL ||head-&gt;next == NULL) return;		//只有一个节点,或者没有节点，直接返回 
	list p = head-&gt;next, pre = head,prepre=head;		//交换两个节点，需要保存三个节点 
	while(p!=NULL){
		if(flag){										//不带头结点的时候，第一次交换和后序交换有所区别 
			pre-&gt;next = p-&gt;next;
			p-&gt;next = pre;
			head = p;
			flag = 0;
		} 
		else{											//重新构建三个节点的指向 
			pre-&gt;next = p-&gt;next;
			p-&gt;next = pre;
			prepre-&gt;next = p; 
		}
		if(pre-&gt;next ==NULL ||pre-&gt;next-&gt;next == NULL) break;	//已经反转完或者只剩下一个节点，不用交换了 
		prepre = pre;									//重新分配三个节点
		pre = pre-&gt;next;
		p = pre-&gt;next;			 
	}	
}
</code></pre><h4><a id="t12"></a><a id="9_381"></a>9、链表的合并，将两个链表合并为一个升序链表（尾插法）（降序：头插法）</h4><p><strong>思路：</strong></p><ul><li>申请一个新的头结点用于存储结果</li><li>三个工作指针p1,p2,p</li><li>判断两个链表，每次将较小的节点加入p中，然后较小的指针往后走一步，如果两个都相同，则一起走一步</li><li>最后再将剩余的节点加入p指针中</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">list MergeTwoList(list head1, list head2){//默认不带头结点 
	list newhead = (struct node *)malloc(sizeof(struct node));
	list p1 = head1, p2 = head2,p = newhead; 
	while(p1 != NULL &amp;&amp; p2 != NULL){//合并两个链表 
		if(p1-&gt;data &gt; p2-&gt;data){	//p1大于p2 
			p-&gt;next = p2;
			p = p-&gt;next;
			p2 = p2-&gt;next;
		}
		else if(p1-&gt;data &lt; p2-&gt;data){//p2大于p1 
			p-&gt;next = p1;
			p = p-&gt;next;
			p1 = p1-&gt;next;
		}
		else{						//p1等于p2 
			p-&gt;next = p1;
			p = p-&gt;next;
			p1 = p1-&gt;next;
			p2 = p2-&gt;next;
		}
	}
	if(p1!=NULL){				//处理剩余节点 
		p-&gt;next = p1;
	}
	else{
		p-&gt;next = p2;
	} 
	return newhead-&gt;next;		//返回不带头结点的单链表 
} 
</code></pre><h4><a id="t13"></a><a id="10k_424"></a>10、查找链表的倒数第k个节点(不带头结点）</h4><p><strong>思路：</strong></p><ul><li>只需要遍历一次即可，在未遍历到第k节点之前，链表不存在倒数第k元素，计数器i加1</li><li>当计数器遍历到了第k个元素之后，第二个指针p2开始走，p1结束的时候p2所指的节点就是倒数第k个节点</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">bool FindResKNode(list head, int k){
	int i =0;
	list p1 = head, p2 = head;
	while(p1!=NULL){
		if(i&lt;k){			//没到p1继续走，计数器加1 
			i++;
		}
		else{				//到了，两个指针一起走 
			p2 = p2-&gt;next;
		} 
		p1 = p1-&gt;next;
	} 
	if(i == k){ 				//找到了，输出节点 返回1 
		printf(&quot;%d &quot;,p2-&gt;data); 
		return 1;
	}
	else{						//没找到，返回0 
		return 0;
	}
} 
</code></pre><h4><a id="t14"></a><a id="11_456"></a>11、找到链表中最小的节点并放到最前面</h4><p><strong>思路：</strong></p><ul><li>四个指针pre,p,minpre,minp</li><li>pre,p用来遍历 minp，minpre用来保存最小值节点</li><li><strong>找到后需要判断是否是头结点</strong>，如果是无需操作</li><li>不是的话，进行断链与接链，把最小值节点链接到表头</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">void FindMinNode(list &amp;head){
	list pre=head,p=head,minp = head,minpre = head;
	while(p!=NULL){
		if(p-&gt;data &lt; minp-&gt;data){	//找到最小节点 
			minpre = pre;
			minp = p;
		}
		pre = p;			//不断遍历 
		p = p-&gt;next;
	}
	if(minp == head) return;		//如果最小节点就是头结点，不用操作
	else{
		minpre-&gt;next = minp-&gt;next;	//链接到最前面 
		minp-&gt;next = head;
		head = minp;	
	} 
	visitnode(head); 
} 
</code></pre><h4><a id="t15"></a><a id="12__488"></a>12、 判断单链表是否有环，如果有的话，返回环的起始位置</h4><p><strong>思路：</strong></p><ul><li>设置快慢指针，如果存在环，快指针一定能够追上慢指针，如果相遇，则说明存在环</li><li>设置两个指针，一个p1指向头结点，一个p2指向相遇节点，然后一直走，走到相遇位置便是环的起始位置（具体证明可以看王道，由于得画图，这里就不详细说明了）</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">list IsLoopAndFindStart(list head){
	list slow = head, fast = head;	//快慢指针 
	while(fast!=NULL &amp;&amp; fast-&gt;next!=NULL){
		slow = slow-&gt;next;
		fast = fast-&gt;next-&gt;next;
		if(slow==fast){			//存在环 
			list p1 = head;
			list p2 = slow;
			while(p1!=p2){		//两个指针找到起始节点 
				p1 = p1-&gt;next;
				p2 = p2-&gt;next; 
			}
			return p1;			//返回起始位置节点 
		}
	}
} 
</code></pre><h4><a id="t16"></a><a id="13mdatann_516"></a>13、单链表保存m个整数，|data|&lt;n(n为正整数），设计一个时间复杂度尽量低的算法，对于链表中绝对值相等的节点，仅保存第一次出现的节点而删除其他绝对值相等的节点</h4><p><strong>思路：</strong></p><ul><li>由于给了数据域的范围，所以可以采用hash数组来统计个数，为链表与hash考点的结合</li><li>申请一个hash数组，下标代表值，数据域保存出现个数</li><li>遍历链表，当数据域的值未出现时，hash表对应下标值+1</li><li>当hash已经个数已经大于等于1时，删除该节点，（删除节点需要保存前驱节点）</li></ul><p><strong>代码</strong>：</p><pre><code class="language-c">void DelAbsSameNode(list &amp;head, int n){
	int hash[n+1] = {0};
	list p = head,pre;
	while(p!=NULL){
		if(hash[abs(p-&gt;data)] &lt; 1){			//如果只出现一次，继续往下找，hash表对应的数+1 
			hash[abs(p-&gt;data)]++;
			pre = p;
			p = p-&gt;next;
		}
		else{								//否则删除p节点，然后继续p重新指向 
			pre-&gt;next = p-&gt;next;
			free(p);
			p = pre-&gt;next;
		}
	} 
} 
</code></pre><h4><a id="t17"></a><a id="14_L__a1a2anO1LL__a1ana2an1a3an2_546"></a>14、设带头结点的单链表存储线性表 L = （a1,a2,…,an)设计空间复杂度为O(1)的算法，实现重新排列L中元素为L’ = （a1,an,a2,an-1,a3,an-2…)</h4><p><strong>思路：</strong></p><ul><li>观察两个链表之间的差别，可以发现，新的排列是由a1，an交替组成，因此可以先将L分为两个链表，同时后半段链表需要逆序</li><li>所以，实现方式为：找到中点，断链，后半段逆序，然后后半段链表插入到前半段链表中</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">void ResAndInsert(list &amp;L){
	list p,nextp,mid,slow = L-&gt;next,fast = L-&gt;next,nextmid;
	
	while(fast!=NULL &amp;&amp; fast-&gt;next!=NULL){		//找到中点 
		slow = slow-&gt;next;
		fast = fast-&gt;next-&gt;next;
	}
	mid = slow-&gt;next;
	slow-&gt;next = NULL;							//保存中点，然后断链
	p = mid-&gt;next;								//p为工作节点 
	mid-&gt;next = NULL;							//头插法到mid中				
	while(p!=NULL){
		nextp = p-&gt;next;
		p-&gt;next = mid;
		mid = p;
		p = nextp; 
	}
	p = L-&gt;next;								//准备插入 
	while(p!=NULL &amp;&amp; mid!=NULL){
		nextmid = mid-&gt;next;					//保存下一个节点 
		mid-&gt;next = p-&gt;next;					//插入 
		p-&gt;next = mid;
		p = p-&gt;next-&gt;next;						//p后移 
		mid = nextmid;							//mid后移 
	}
} 
</code></pre><h3><a id="t18"></a><a id="_584"></a>特殊链表</h3><h4><a id="t19"></a><a id="_586"></a>循环单链表</h4><h5><a id="1h1h2h2h1_588"></a>1、两个循环单链表h1，h2，编写函数实现将链表h2链接到h1之后，要求链接后的链表仍然保持循环链表形式</h5><p><strong>思路：</strong></p><ul><li>分别找到对应的尾结点，然后断链、接链</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">void LinkTwoNode(list &amp;h1, list h2){
	list tail1 = h1, tail2 = h2;
	while(tail1-&gt;next!=h1){			//找到 h1尾结点 
		tail1 = tail1-&gt;next;
	} 
	while(tail2-&gt;next!=h2){			//找到h2尾结点 
		tail2 = tail2-&gt;next;
	}
	tail1-&gt;next = h2;				//接链 
	tail2-&gt;next = h1; 
}
</code></pre><h5><a id="2_610"></a>2、带头结点的循环单链表，结点值均为正数，设计算法，找到结点值中最小的节点并输出，然后删除，直到单链表为空</h5><p><strong>思路：</strong></p><ul><li>找到单链表最小值，然后删除，然后继续找，循环结束条件，L-&gt;next!=L</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">void FindMinAndOut(list &amp;head){
	list pre = head,p = head-&gt;next,minp =head-&gt;next,minpre;
	while(head-&gt;next!=head){		//只有一个节点的时候跳出循环 
		pre = head;p = head-&gt;next;
		minpre= head; minp =head-&gt;next;
		while(p != head){			//循环找到最小元素 
			if(p-&gt;data &lt; minp-&gt;data){
				minp = p;			//有更小，进行更新 
				minpre = pre;
			} 
			pre = p;				//继续往下找 
			p = p-&gt;next;
		}
		printf(&quot;当前最小值为%d\\n&quot;,minp-&gt;data);
		minpre-&gt;next = minp-&gt;next;	//删除最小值 
		free(minp); 
	}
} 
</code></pre><h4><a id="t20"></a><a id="_639"></a>双链表</h4><h5><a id="1Trightleftkey_641"></a>(难）1、改造表头为T的双向链表，使其right域保持原来的位置关系，并且left域根据key值大小，从大到小排序</h5><p><strong>思路：</strong></p><ul><li>实质就是排序算法</li><li>先清除所有左指针</li><li>然后再遍历链表，找到最小值，将其左指针按照头插法链接到head中，得到从大到小的序列</li><li><strong>注意当左指针存在时，链表已经排好序，结束标志是min最小值未进行更新</strong></li></ul><p><strong>代码：</strong></p><pre><code class="language-c">typedef struct dnode{
	int data;
	int freq;
	struct dnode *llink, *rlink;
}*dlist; 

int LeverUp(dlist &amp;head){
	int min;
	dlist minp, p = head-&gt;right, tail = head;
	
	while(p!=NULL){					//先清除所有左指针 
		p-&gt;left = NULL;
		p = p-&gt;right; 
	}
	
	while(true){					//每次找最小 
		p = head-&gt;right;
		min = MAX;
		while(p-&gt;right != NULL){
			if(p-&gt;left!=NULL)  p = p-&gt;right;		//p左指针不为空，说明已经在序列中，不用排序
			else if(p-&gt;data &lt; min){					//记录更小值 
				min = p-&gt;data;	
				minp = p;
				p = p-&gt;right;
			} 
			else p = p-&gt;right;						//不是最小值继续找 
		} 
		if(min == MAX){
			return 1;								//遍历一轮没变化，说明已经排好序 
		} 
		minp-&gt;left = tail;							//头插法插入左指针 
		tail = minp; 
	}
} 
</code></pre><h5><a id="2l4llinkrlinkdatafreqLlfreq0locatex1llocateL_689"></a>(难）2、带头结点的双链表l，每个节点有4个数据成员，前驱节点llink，后继节点rlink，数据成员data，访问频度freq，且已知双向链表L中节点一直按访问频度递减的顺序排列且频繁访问的节点一直靠近表头，初始状态l中的所有节点freq的节点都为0，对双链表的locate操作，每操作一次，将数据值x的节点访问频度+1，设计一个算法，对双链表l的locate操作，要求操作后L中的节点仍然按照频度的递减顺序排列</h5><p><strong>思路：</strong></p><ul><li>先找到结点值为x的节点，频度加1，然后断链 <ul><li>如果是该节点前一个节点是头结点，不用操作</li></ul></li><li>然后找到需要插入的节点，<strong>分情况讨论</strong><ul><li>插在最后一个，只需接三条链</li><li>不是插在最后一个，需要接四条链</li></ul></li></ul><p><strong>代码：</strong></p><pre><code class="language-c">typedef struct dnode{
	int data;
	int freq;
	struct dnode *llink, *rlink;
}*dlist; 

void Locate(dlist head, int x){
	dlist p = head-&gt;rlink,q;
	while(p != NULL &amp;&amp; p-&gt;data != x) p = p-&gt;rlink;			//找到节点值为x的节点 			
	p-&gt;freq++;												//访问频度加1
	if(p!=NULL){											//找到节点 
		p-&gt;freq++;											//频度加1 
		if(p-&gt;llink == head) return;						//第一个节点，不用调整 
		q = p;												//保存需要操作的节点
		
		p-&gt;llink-&gt;rlink = p-&gt;rlink;							//断开p左右节点的链并接上 
		if(p-&gt;rlink!=NULL) 									//右链得保证存在才能接 
			p-&gt;rlink-&gt;llink = p-&gt;llink; 
			
		p = q-&gt;llink;										//从q的前一个结点找到q的freq大的节点 
		while(p != head &amp;&amp; p-&gt;freq &lt; q-&gt;freq) p = p-&gt;llink;	//找到需要插入的节点   
		if(p-&gt;rlink==NULL){									//q插到p节点前 ,注意这里的插法
			q-&gt;llink = p;
			q-&gt;rlink = p-&gt;rlink;			
			p-&gt;rlink = q;
		}
		else{												//不是插到最后一个节点 
			p-&gt;rlink-&gt;llink = q;
			q-&gt;llink = p;			
			q-&gt;rlink = p-&gt;rlink;
			p-&gt;rlink = q;
		}
	}		
}

</code></pre><h4><a id="t21"></a><a id="_741"></a>循环双链表</h4><h5><a id="1La1a2a3anLa1a3ana4a2_743"></a>1、带头结点的双向循环链表L(a1,a2,a3,…an),转化为L’（a1,a3,…an,…a4,a2)</h5><p><strong>思路：</strong></p><ul><li>添加计数器，如果是偶数则将该节点移出，并利用头插法，头插到最后一个节点的前面</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">dlist DNodeChange(dlist head){
	dlist tail = head-&gt;left,p=head-&gt;right;
	dlist q;
	int count = 1;							//从第一个节点开始计数 
	while(p!=tail){
		if(count%2==0){
			q = p-&gt;right;					//q保存下一个节点
			 
			p-&gt;left-&gt;right = p-&gt;right;		//先断链 
			p-&gt;right-&gt;left = p-&gt;left;
			
			p-&gt;right = tail-&gt;right;			//在尾指针进行头插法 
			tail-&gt;right = p;				
			p-&gt;right-&gt;left = p;
			p-&gt;left = tail;	
			
			p = q;							//p指向下一个节点 
		}
		else{
			p = p-&gt;right;
		}
		count++;
	}
	return head;
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const x=n(p,[["render",i]]);export{c as __pageData,x as default};
