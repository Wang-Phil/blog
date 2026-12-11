import{_ as n,o as e,c as a,a2 as s}from"./chunks/framework.DZ4hGonn.js";const u=JSON.parse('{"title":"21 软专","description":"","frontmatter":{"title":"21 软专","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127758205","date":"2022-11-08 20:42:06"},"headers":[],"relativePath":"tech/csdn/127758205.md","filePath":"tech/csdn/127758205.md","lastUpdated":1797005230000}'),p={name:"tech/csdn/127758205.md"};function o(r,t,i,c,g,l){return e(),a("div",null,[...t[0]||(t[0]=[s(`<h1 id="_21-软专" tabindex="-1">21 软专 <a class="header-anchor" href="#_21-软专" aria-label="Permalink to &quot;21 软专&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127758205" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>数据结构</h3><h4><a id="t1"></a><a id="_1"></a>第一题</h4><p>1、非递归算法计算二叉树先序的第k个节点</p><p><strong>思路：</strong></p><ol><li>直接套二叉树先序非递归遍历的算法，先不断访问左子树，入栈，如果为空，出栈，然后访问右子树</li></ol><p><strong>代码</strong></p><pre><code class="language-cpp">typedef struct tnode{
	int data;
	struct tnode *left, *right;
}*tree; 

tnode *preorder(tree root,int k){
	//利用前序的非递归遍历 
	tree stack[maxsize]; 
	int top = -1,count=0;
	tnode  *p = root;
	
	while(p || top != -1){		//栈非空时或者p节点不为空 
		if(p!=NULL){			//当前节点不为空，访问并不断入栈，转为左子树继续访问 
			count++;
			if(count==k){
				break;
			}
			stack[++top] = p;
			p = p-&gt;left;
		}
		else{					//当前节点为空，出栈转为右子树继续访问 
			p = stack[top--];
			p = p-&gt;right;
		}
	}
	printf(&quot;%d&quot;, p-&gt;data);
	return p; 
}
</code></pre><h4><a id="t2"></a><a id="_40"></a>第二题</h4><p>2、中缀转后缀表达式的算法</p><p><strong>思路</strong></p><p><strong>按照要求模拟即可</strong>，主要是别忘了，在遇到运算符时，除了出在当前栈中，栈顶元素优先级较高的元素之外，还要将当前的运算符入栈</p><p>1、整体的规则，遇到字符直接输出<br> 2、遇到左括号直接入栈<br> 3、遇到右括号，直接出栈，直到出栈元素为左括号<br> 4、遇到 ‘<em>’ ‘/’ 将栈顶中符号为’</em>’ ‘/‘出栈，直到为空，或者遇到括号，<strong>然后将当前操作符入栈</strong><br> 5、遇到’+’,‘-‘将栈顶中符号为 ‘+’,’-’，‘*’ ‘/’ 全部出栈 ，<strong>然后将当前操作符入栈</strong><br> 6、<strong>最后栈不为空，输出所有元素</strong></p><p><strong>代码：</strong></p><pre><code class="language-cpp">char *InToPost(char *s){
	int n = strlen(s),top=-1,i=0,j=0;
	char stack[maxsize];
	char *ans = (char *)malloc(sizeof(char)*n);
	while(s[i]!=&#39;\\0&#39;){
		if((s[i]&gt;&#39;a&#39; &amp;&amp; s[i] &lt; &#39;z&#39;) || (s[i]&gt;&#39;A&#39; &amp;&amp; s[i] &lt; &#39;Z&#39;)){		//1、如果是字符 ，直接输出 
			ans[j++] = s[i];
			i++;
		}
		else if(s[i]==&#39;(&#39;){												//2、如果是左括号，直接入栈 
			stack[++top] = s[i++];	
		}
		else if(s[i]==&#39;)&#39;){												//3、如果是右括号，出栈 
			while(stack[top]!=&#39;(&#39;){
				ans[j++] = stack[top--];
			}
			top--;					//将&#39;(&#39;出栈 
			i++;
		}
		else if(s[i] == &#39;*&#39; || s[i]==&#39;/&#39;){								//4、如果是乘法，或者除法 
			while(top!=-1 &amp;&amp;( stack[top]==&#39;*&#39; || stack[top] == &#39;/&#39;)){
				ans[j++] = stack[top--];
			}
			stack[++top] = s[i++]; 		//将当前操作符，入栈 
		}
		else{															//5、如果是减法、加法 
			while(top!=-1 &amp;&amp; stack[top]!=&#39;(&#39;){
				ans[j++] = stack[top--];
			}
			stack[++top] = s[i++];		//将当前操作符，入栈 
		} 
	}
	while(top!=-1){														//6、输出栈中剩余元素 
		ans[j++] = stack[top--];
	} 
	return ans; 
} 
</code></pre><h3><a id="t3"></a><a id="_95"></a>高级程序语言</h3><h4><a id="t4"></a><a id="_96"></a>第一题</h4><p>3、一个二维数组，每一行存放一个字符串，比较字符串并排序</p><p><strong>思路：</strong> 使用strcmp函数以及strcpy函数完成字符串的交换与比较</p><p><strong>代码：</strong></p><pre><code class="language-cpp">void exchange(char a[][maxsize], int n){		//n为字符串个数
	int i,j;
	char *temp = (char *)malloc(sizeof(char)*maxsize);
	for(i=0; i &lt; n-1; i++){					//冒泡排序 
		for(j=0; j &lt; n-i-1; j++){
			if(strcmp(a[j],a[j+1])&gt;0){			//递增排序 
				strcpy(temp,a[j]);			//交换值 
				strcpy(a[j],a[j+1]);
				strcpy(a[j+1],temp);
			}
		}
	} 
} 
</code></pre><h4><a id="t5"></a><a id="_118"></a>第二题</h4><p>4、一行n个框，三个颜色，每个相邻的框颜色不能相同，用递归写出有多少种方法</p><p><strong>思路：</strong> 没啥好说的，就是直接模拟，不过刚开始没想到</p><pre><code class="language-cpp">int color(int n){
	if(n==1) return 3;
	return color(n-1)*2;
}
</code></pre><h4><a id="t6"></a><a id="_128"></a>第三题</h4><p>5、定义结构体，链表输入学生数据，再输入到文件中</p><pre><code class="language-cpp">typedef struct student{
	char name[20];
	char ID[20];
	int sex;			//1为男，0为女 
	int age;
	struct student *next;
}*slist;

slist built_list(slist head,int n){
	struct student *q;
	struct student *p;
	head = (struct student*)malloc(sizeof(struct student));
	scanf(&quot;%s %s %d %d&quot;,head-&gt;name,head-&gt;ID,&amp;head-&gt;sex,&amp;head-&gt;age);
	n--;
	head-&gt;next  = NULL;
	q = head;
	while(n &gt; 0){				//尾插法建立单链表 	
		p = (slist)malloc(sizeof(struct student));
		scanf(&quot;%s%s%d%d&quot;,p-&gt;name,p-&gt;ID,&amp;p-&gt;sex,&amp;p-&gt;age);
		p-&gt;next = q-&gt;next;
		q-&gt;next = p;
		q = p;
		n--;
	}
	return head;
}

void save(slist head){
	FILE *fp;
	student *p = head;
	fp = fopen(&quot;student.txt&quot;, &quot;w&quot;);
	if(fp == NULL){
		printf(&quot;OPEN FILES FAIL&quot;);
		return;
	}
	while(p!=NULL){
		fprintf(fp,&quot;%s  %s  %d  %d  &quot;,p-&gt;name,p-&gt;ID,p-&gt;sex,p-&gt;age);
		p = p-&gt;next;
	}
	fclose(fp);
}
</code></pre><p>6、将该链表按性别拆分成两个链表并排序，在写到两个文件中</p><p><strong>思路：</strong></p><p>主要是链表的排序没怎么掌握好，这里使用链表的冒泡排序，使用三个指针比较简单易懂。<br> 还有一个是链表的拆分，可以先申请两个带头结点的指针进行操作，这样比较容易进行操作</p><p><strong>排序算法：</strong></p><pre><code class="language-cpp">slist sort_list(slist head){//采用带头结点的链表进行冒泡排序 
	struct student *pre,*p,*q; 
	struct student *tail = NULL;		//尾指针，每次冒泡排序之后，最后一个元素都已经确定顺序 
	while(head-&gt;next!= tail){			//冒泡次数 
		pre = head;
		p = head-&gt;next;
		q = p-&gt;next;
		while(p-&gt;next!=tail){			//冒泡长度 
			if(p-&gt;age &gt; q-&gt;age){		//如果前一个数比后一个数大，交换指针 
				pre-&gt;next = q;
				p-&gt;next = q-&gt;next;
				q-&gt;next =  p; 
			}
			else{
				p = p-&gt;next;		//不用交换指针，继续往下找 
			}
			pre = pre-&gt;next;		//q指针已经在上面的if和else中移动了，无需再移动 
			q = p-&gt;next; 
		}
		tail = p;					//经过一次冒泡，当前最后一个元素已经排好序，tail前移 
	}
	return head-&gt;next; 				//返回不带头结点的链表，方便后序写入文件中 
}	
</code></pre><p><strong>拆分链表以及写入文件</strong></p><pre><code class="language-cpp">void div_write(slist head){
	slist woman=(slist)malloc(sizeof(struct student));
	slist man=(slist)malloc(sizeof(struct student));
	struct student *w=woman,*m=man,*p=head;		//工作指针 
	while(p!=NULL){
		if(p-&gt;sex == 1){
			m-&gt;next = p;
			m = p;
		}
		if(p-&gt;sex == 0){
			w-&gt;next = p;
			w = p;
		}
		p = p-&gt;next;
	}
	w-&gt;next = NULL;  m-&gt;next = NULL;
	woman = sort_list(woman);
	man = sort_list(man);
	
	FILE *fw, *fm;
	fw = fopen(&quot;woman.txt&quot;,&quot;w&quot;);
	fm = fopen(&quot;man.txt&quot;,&quot;w&quot;);
	if(fw==NULL &amp;&amp; fm == NULL){
		printf(&quot;OPEN FILES FAIL&quot;);
		return;
	}
	while(woman!=NULL){
		fprintf(fw,&quot;  %s  %s  %d  %d  &quot;,woman-&gt;name,woman-&gt;ID,woman-&gt;sex,woman-&gt;age);
		woman = woman-&gt;next;
	}
	while(man!=NULL){
		fprintf(fm,&quot;  %s  %s  %d  %d  &quot;,man-&gt;name,man-&gt;ID,man-&gt;sex,man-&gt;age);
		man = man-&gt;next;
	}
	fclose(fw);
	fclose(fm);
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const m=n(p,[["render",o]]);export{u as __pageData,m as default};
