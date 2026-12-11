import{_ as n,o as i,c as a,a2 as e}from"./chunks/framework.DZ4hGonn.js";const p=JSON.parse('{"title":"c程序设计总结（红皮书+真题）","description":"","frontmatter":{"title":"c程序设计总结（红皮书+真题）","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/128260561","date":"2023-12-17 12:31:21"},"headers":[],"relativePath":"tech/csdn/128260561.md","filePath":"tech/csdn/128260561.md","lastUpdated":1797005230000}'),l={name:"tech/csdn/128260561.md"};function r(o,t,s,c,d,h){return i(),a("div",null,[...t[0]||(t[0]=[e(`<h1 id="c程序设计总结-红皮书-真题" tabindex="-1">c程序设计总结（红皮书+真题） <a class="header-anchor" href="#c程序设计总结-红皮书-真题" aria-label="Permalink to &quot;c程序设计总结（红皮书+真题）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/128260561" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p></p><div class="toc"><h4><a id="t0"></a>文章目录</h4><ul><li><a href="/blog/tech/csdn/128260561.html#c_1">c程序设计总结（红皮书+真题）</a></li><li><ul><li><ul><li><a href="/blog/tech/csdn/128260561.html#190902__3__3__5_3">1、将一个整数分解成质因数，相乘例如90打印出90=2 * 3 * 3 * 5</a></li><li><a href="/blog/tech/csdn/128260561.html#2MN_32">2、编写函数判断两个整数是否互质，使用辗转相除法求两个整数M,N的最大约数</a></li><li><a href="/blog/tech/csdn/128260561.html#3_48">3、给出年月日计算该日是该年的第几天</a></li><li><a href="/blog/tech/csdn/128260561.html#401n1_3_0_10120212_012_78">4、(二进制枚举)对输入的任意正整数，打印出几何{0,1，....,n-1}的所有子集 例如输入3 输出{}、{0}， {1}，{0,1},{2}，{0,2}，{1,2}， {0,1,2}</a></li><li><a href="/blog/tech/csdn/128260561.html#5an_b_113">5、将a进制的数n 转化为b进制数，并输出</a></li><li><a href="/blog/tech/csdn/128260561.html#6an_160">6、设计一个数组，将数组a[n]分为两部分，左边为奇数，右边的为偶数</a></li><li><a href="/blog/tech/csdn/128260561.html#7mnAswaoA__183">7、一个m行n列的整型矩阵A，编写一个swao函数，使得对A元素进行交换，第一个元素和倒数第一个元素交换，第二个元素和倒数第二个元素交换 ,不另外设置矩阵</a></li><li><a href="/blog/tech/csdn/128260561.html#8am_bn_c_205">8、两个升序数组a[m] b[n] 合并成一个升序数组c</a></li><li><a href="/blog/tech/csdn/128260561.html#91_236">9、1个整数数组，所有的偶数从小到大放在数组的前半部分，所有的奇数按从小到大存放在数组的后半部分</a></li><li><a href="/blog/tech/csdn/128260561.html#10_286">10、对数组进行右移操作</a></li><li><a href="/blog/tech/csdn/128260561.html#11_315">11、（不会）两个聊天机器人对话</a></li><li><a href="/blog/tech/csdn/128260561.html#12xy_362">12、从给定的向量中删除元素值为x到y之间的所有元素（向量要求元素之间不能有间断）</a></li><li><a href="/blog/tech/csdn/128260561.html#13_381">13、把整数数组中值相同的元素删除只剩下最后一个，并把剩余元素全部前移到前面</a></li><li><a href="/blog/tech/csdn/128260561.html#14abb_aa_397">14,a,b严格递增数组合并，b数组 合并在a数组中，不能申请额外的数组,保证合并后仍为严格递增，函数返回合并后a数组元素</a></li><li><a href="/blog/tech/csdn/128260561.html#15MN0MN100MN_417">15、使用数组精确计算M/N(0&lt;M&lt;N&lt;=100)的各位小数的值。如果M/N是无限不循环小数，则计算并输出它的第一循环小节，同时要求输出循环节的起止位置</a></li><li><a href="/blog/tech/csdn/128260561.html#1610105__5_456">16、编写程序生成和输出10*10螺旋矩阵，例如5 * 5的矩阵如下</a></li><li><a href="/blog/tech/csdn/128260561.html#17s1e6_496">17、输出s的值，精度为1e-6</a></li><li><a href="/blog/tech/csdn/128260561.html#18_514">18、输出魔方阵</a></li><li><a href="/blog/tech/csdn/128260561.html#19mn00_561">19、m行n列矩阵，编写程序将矩阵中值小于0的元所在行与列上的所有元素置为0，并输出</a></li><li><a href="/blog/tech/csdn/128260561.html#20SnaaSsan_607">20、设计字符串S以及长度为n的字符型一维数组a，编写一个函数，统计a中每个字符在字符串S中出现的次数，要求该函数以s,a,n为形参，一维整型数组为返回值</a></li></ul></li></ul></li></ul></div><p></p><h2><a id="t1"></a><a id="c_1"></a>c程序设计总结（红皮书+真题）</h2><h4><a id="t2"></a><a id="190902__3__3__5_3"></a>1、将一个整数分解成质因数，相乘例如90打印出90=2 * 3 * 3 * 5</h4><pre><code class="language-cpp">//将一个正整数分解成质因数
/*思路：
    1、从2开始的质因数不断除以该正整数n,能整除就输出，直到不能整除
    2、换下一个质因数去除，重复上述操作，直到输出最后一个质因数
*/
int main(){
    int i,n;
    printf(&quot;请输入n:&quot;);
    scanf(&quot;%d&quot;,&amp;n);
    printf(&quot;%d=&quot;,n);
    for(int i = 2; i &lt; n; i++){
        while(i){//一直循环到该质因数不能被整除后跳到else中
            if(n%i == 0){
            n=n/i;
            printf(&quot;%d*&quot;,i);
            }
            else{//该个质因数已经除完了，到下一个质因数
                break;
            }
        }
    }
    printf(&quot;%d&quot;,n);//只剩下最后一个质因数
    return 0;
}
</code></pre><h4><a id="t3"></a><a id="2MN_32"></a>2、编写函数判断两个整数是否互质，使用辗转相除法求两个整数M,N的最大约数</h4><pre><code class="language-cpp">//辗转相除法,m%n（m&gt;n），m = n, n = m%n 直到n为0
int prime(int m, int n){
    int temp;
    while(n!=0){
        temp = m%n;
        m = n;
        n = temp;
    }
    if(m ==1) return 1;
    else return 0;
}
</code></pre><h4><a id="t4"></a><a id="3_48"></a>3、给出年月日计算该日是该年的第几天</h4><pre><code class="language-cpp">//判断是否是闰年：能被4整除但是不能被100整除，或者是能被400整除
int leap_year(int year){
    if((year%4 == 0  &amp;&amp; year%100 != 0) || year%400 == 0){
        return 1;
    }
    else{
        return 0;
    }
}

int main(){
    //给出年月日，计算该日是该年的第几天
    int months[13] = {0,31,28,31,30,31,30,31,31,30,31,30,31};    //12月各月份天数
    int year,month,day,count = 0;
    scanf(&quot;%d%d%d&quot;,&amp;year,&amp;month,&amp;day);
    if(leap_year(year)){//闰年的二月多一天，不是闰年就28天
        months[2] += 1;
    }
    for(int i = 1; i &lt; month; i++){//统计每个月的天数
        count+=months[i];
    }
    count+=day;                     //加上最后一天的天数
    printf(&quot;有%d天&quot;,count);
    return 0;
}
</code></pre><h4><a id="t5"></a><a id="401n1_3_0_10120212_012_78"></a>4、(二进制枚举)对输入的任意正整数，打印出几何{0,1，…,n-1}的所有子集 例如输入3 输出{}、{0}， {1}，{0,1},{2}，{0,2}，{1,2}， {0,1,2}</h4><pre><code class="language-c">#include&lt;stdio.h&gt;


//对输入的任意正整数，打印出几何{0,1，....,n-1}的所有子集 
//例如输入3 输出{}、{0}， {1}，{0,1},{2}，{0,2}，{1,2}， {0,1,2} 
int main()
{
	//思路：二进制枚举，从0到2^n-1个数中，转换为二进制数后，什么位置是1组成了上述子集 
	//{}、{0}， {1}，{0,1},{2}，{0,2}，{1,2}， {0,1,2}  代表 0 1 10 11 110 101 110 111 
    int n;
    int flag;
    scanf(&quot;%d&quot;,&amp;n);
    for(int i = 0; i &lt; 1 &lt;&lt; n; i++){		//总共2^n个数，从0~2^n-1 
    	flag = 1;
    	printf(&quot;{&quot;); 
    	for(int j = 0; j &lt; n; j++){			
    		if(i &amp; (1 &lt;&lt; j)){				//判断第j位是不是0  1&lt;&lt;j 表示第j位为1 &amp; i 判断第j位是否为1 
    			if(flag){					//判断是否为第一位 
    				printf(&quot;%d&quot;,j);
    				flag = 0; 
				}
    			else{
    				printf(&quot;,%d&quot;,j);
				}
			}
		}
		printf(&quot;}\\n&quot;);
	}
    return 0;
}
</code></pre><h4><a id="t6"></a><a id="5an_b_113"></a>5、将a进制的数n 转化为b进制数，并输出</h4><pre><code class="language-c">#include&lt;stdio.h&gt;
#include&lt;string.h&gt;

//对输入a 进制的数 n 转换为 b进制的数 
int main()
{
	//算法思想，先把a进制的数转换为10进制的数，再把十进制的数转换为b进制的数 
	 int a,b;
	 char str[40];
	 while(scanf(&quot;%d%s%d&quot;,&amp;a,str,&amp;b)!=EOF){
	 	int tmp = 0, lenth = strlen(str);
	 	int weights = 1;
	 	for(int i = lenth - 1; i &gt;=0; i--){//从高位到低位计算十进制的数 
	 		int x;
	 		if(str[i] &gt;= &#39;0&#39; &amp;&amp; str[i] &lt;= &#39;9&#39;){//如果是0-9的数字 
	 			x = str[i] - &#39;0&#39;;
			 }
			 else if(str[i] &gt;= &#39;a&#39; &amp;&amp; str[i] &lt;= &#39;z&#39;){//如果是小写字母 
			 	x = str[i] - &#39;a&#39; + 10; 
			 } 
			 else{//剩下的就是大写字母 
			 	x = str[i] - &#39;A&#39; + 10;
			 }
			 tmp += x*weights;
			 weights *= a;			//计算下一轮权重的值 
		 }
		 char ans[40],size = 0;		//ans保存转换进制后的各位数
		 while(tmp != 0){			//将求得的十进制数转换为b进制数 
		 	int x = tmp%b;
		 	ans[size++] = x &lt; 10 ? x+&#39;0&#39; : x-10+&#39;A&#39;;
		 	tmp = tmp/b;
		 }
		 //输出
		 printf(&quot;%s 的%d进制数转换为%d数为：&quot;,str,a,b);
		 for(int i = size - 1; i &gt;= 0; i--){
		 	printf(&quot;%c&quot;,ans[i]);
		 } 
		 printf(&quot;\\n&quot;);
	 }
	  
    return 0;
}
</code></pre><h4><a id="t7"></a><a id="6an_160"></a>6、设计一个数组，将数组a[n]分为两部分，左边为奇数，右边的为偶数</h4><pre><code class="language-c">//设计一个数组，将数组a[n]左边为奇数，右边的为偶数 
void divide(int ans[], int n){
	//采用双指针解法，一个指针指向数组开头，一个指向末尾，向中间找，找到了就交换，类似于快速排序 
	int i = 0,j = n-1;
	while(i &lt; j){
		while(i &lt; j &amp;&amp; ans[i]%2 != 0){
			i++;
		}
		while(i &lt; j &amp;&amp; ans[j]%2 == 0){
			j--;
		}
		if(i &lt; j){
			int temp = ans[i];
			ans[i] =ans[j];
			ans[j] = temp;	
		}
	}
}
</code></pre><h4><a id="t8"></a><a id="7mnAswaoA__183"></a>7、一个m行n列的整型矩阵A，编写一个swao函数，使得对A元素进行交换，第一个元素和倒数第一个元素交换，第二个元素和倒数第二个元素交换 ,不另外设置矩阵</h4><pre><code class="language-c">#include&lt;stdio.h&gt;
#define m 3
#define n 4
void swap(int a[m][n]){
	//思路：对于前半部分的值与后半部分的值进行交换
	//添加一个计数器，计数到一半时，终止
	int i,j,temp,count = 0; 
	for(i = 0; i &lt; m; i++){
		for(j = 0; j &lt; n; j++){
			if(count == m*n/2) return;
			temp = a[i][j];
			a[i][j] = a[m-i-1][n-j-1];
			a[m-i-1][n-j-1] = temp;
			count++;
		}
	} 
}
</code></pre><h4><a id="t9"></a><a id="8am_bn_c_205"></a>8、两个升序数组a[m] b[n] 合并成一个升序数组c</h4><pre><code class="language-c">#include&lt;stdio.h&gt;
#define m 6
#define n 5
//两个升序数组a[m] b[n] 合并成一个升序数组c 
void fun(int a[], int b[], int c[]){
	//思路：双指针，看哪个先遍历完，遍历完之后，只剩下一个数组，再将剩下的数组放到c中
	int i=0,j=0,d=0, k=0;
	while(i &lt; m &amp;&amp; j &lt; n){
		if(a[i]&gt;b[j]){
			c[k++] = b[j++];
		}
		else{
			c[k++] = a[i++];
		}
	} 
	if(i == m){
		for(d = j; j &lt; n; j++){//之前写的是j-1,这里为j是因为j-1已经遍历过了，j是下一个元素 ，只需要对下一个元素进行操作即可 
			c[k++] = b[j];
		}
	}
	if(j == n){
		for(d = i; i &lt; m; i++){
			c[k++] = a[i];
		}
	}
}
</code></pre><h4><a id="t10"></a><a id="91_236"></a>9、1个整数数组，所有的偶数从小到大放在数组的前半部分，所有的奇数按从小到大存放在数组的后半部分</h4><pre><code class="language-c">#include&lt;stdio.h&gt;
#include&lt;string.h&gt;
#define N 7

void Sort(int *a, int m, int n){//冒泡排序进行排序
	int temp;
	for(int i = m; i &lt; n-1; i++){
		for(int j = m; j&lt; n-1-i+m;j++){//这里为 j &lt; n-1  如果为j &lt; n-i-1  那么j无法到达a数组末端，因为i不是从0开始的,所以要加上一个 m 
			if(a[j] &gt; a[j+1]){
				temp = a[j+1];
				a[j+1]= a[j];
				a[j] = temp;
			}
		}
	}
} 

int main()
{
	int i = 0, j = N-1, p = 0, q = 0;
	int a[N] = {7,9,3,2,5,4,1};
	while(i &lt; j){
		while(a[i]%2==0){
			i++;
			p++;
		}
		while(a[j]%2!=0){
			j--;
			q++; 
		}
		if(i &lt; j){
			int temp = a[i];
			a[i] = a[j];
			a[j] = temp;
			
		} 	 
	}
//	Sort(a,0,p-1);  Sort(1,p,p+q-1) p-1的话，会剩下一个数没被遍历到 ，不会被排序 
	Sort(a,0,p);
	Sort(a,p,p+q);
	for(int i = 0; i &lt; N; i++){
		printf(&quot;%d  &quot;,a[i]);
	}
    return 0;
}
</code></pre><h4><a id="t11"></a><a id="10_286"></a>10、对数组进行右移操作</h4><pre><code class="language-c">#include&lt;stdio.h&gt;
#define N 20

void move(int a[], int n, int offset){//直接模拟
	while(offset--){//右移次数 
		int temp = a[n-1];
		for(int i = n-1; i &gt; 0; i--){
			a[i] = a[i-1];
		}
		a[0]=temp;
	}
}
int main()
{
	int arr[N] = {1,2,3,4,5,6,7,8,9,10};
	move(arr,10,2);
	for(int i = 0; i &lt; 10; i++){
		printf(&quot;%d  &quot;,arr[i]); 
	}
    return 0;
}
//其实也是之前做的一个交换向量的题 a[a1,a2,an,b1,b2,bm],交换成a[b1,b2,bm,a1,a2,an],就是右移m的操作
//思路：对数组最后offset个数数组逆转，前半部分逆转，然后整个数组逆转，也可得到
//eg a[1,2,3,4,5,6,7] 右移三位 a[1,2,3,4,7,6,5] a[4,3,2,1,7,6,5] a[5,6,7,1,2,3,4]
</code></pre><h4><a id="t12"></a><a id="11_315"></a>11、（不会）两个聊天机器人对话</h4><p>1、M1只会说’Y’,‘N’,‘2’</p><p>2、M2只会说’y’,‘n’,‘1’</p><p>3、M1主动说话</p><p>4、当一个机器人说话讲的不是数字时，它必须继续说话，对方不能不说</p><p>5、当一个人说出数字时，它自己停止说话，对方可以接着说，也可以不说从而结束对话</p><pre><code class="language-c">#include&lt;stdio.h&gt;

int main(){
	//思路：首先判断是否为M1说话，如果不是则退出
	//然后继续判断是否是遇到数字后变成另外一个人说话， 期间只能是一个人说YN,如果不是，则进行判断是否结束，未结束，第二个人说话，同样判断条件，然后while循环，跳出循环后，如果str[i-1]不是数字字符，语法错，如果i不是结束字符，那么也错。
	int i = 0;
	char str[100];
	scanf(&quot;%s&quot;,str);
	while(str[i] != &#39;\\0&#39;){
		//M1先说，如果没说，不符合规则就break 
		while(str[i] == &#39;Y&#39; || str[i] == &#39;N&#39;) i++;		//M1一直说话 
		if(str[i] == &#39;2&#39;) i++;
		else break;
		
		//M1说完，M2说 
		while(str[i] == &#39;y&#39; || str[i] == &#39;n&#39;) i++;
		if(str[i] == &#39;1&#39;) i++;
		else break;
	} 
	if(str[i-1] == &#39;1&#39; || str[i-1] == &#39;2&#39;){
		if(str[i] == &#39;\\0&#39;){//已经结束对话 
			printf(&quot;是机器人对话\\n&quot;); 
		}
		else{
			printf(&quot;不是机器人对话\\n&quot;);
		}
	} 
	else{
		printf(&quot;不是机器人对话\\n&quot;);
	} 
	return 0;
} 
</code></pre><h4><a id="t13"></a><a id="12xy_362"></a>12、从给定的向量中删除元素值为x到y之间的所有元素（向量要求元素之间不能有间断）</h4><pre><code class="language-c">int del(int A[], int n, int x, int y){
	//思路：通过k统计删除的个数，然后这就是其下一个元素需要前移的位数
	int i,k=0;
	for(i = 0; i &lt; n; i++){
		if(A[i] &gt;= x &amp;&amp; A[i] &lt;= y){
			k++;
		}
		else{
			A[i-k] = A[i]; //后面元素前移的位数
		}
	}
	return n-k; 
} 

</code></pre><h4><a id="t14"></a><a id="13_381"></a>13、把整数数组中值相同的元素删除只剩下最后一个，并把剩余元素全部前移到前面</h4><pre><code class="language-c">//和前面思路类似，利用k来统计前移次数，但是得逐个比较，逐个前移
void fun(int a[], int n){
	int i,j,k = 0;
	for(i = 0; i &lt; n; i++){
		for(j = i+1; j &lt; n; j++){
			if(a[i] == a[j]) k++;
			else			 a[j-k] = a[j];
		}
		k=0; //统计个数重新清零 
	} 
}
</code></pre><h4><a id="t15"></a><a id="14abb_aa_397"></a>14,a,b严格递增数组合并，b数组 合并在a数组中，不能申请额外的数组,保证合并后仍为严格递增，函数返回合并后a数组元素</h4><pre><code class="language-c"> int sort(int a[], int m,int b[], int n){
	int i,j=0,k=0,len=m;					//需要一个新的len存储当前数组长度 
	for(i = 0; i &lt; n; i++){
		while(j &lt; len &amp;&amp; a[j] &lt; b[i]) j++;		//找到插入位置，j&lt;len和当前数组长度进行比较
		 
		if(a[j] == b[i]) continue;				//因为需要合并后仍然为严格递增，所以相等的情况忽略 
		
		for(k = len-1; k &gt;= j; k--){//后移 
			a[k+1] = a[k];
		}
		a[j] = b[i];
		len++;			//记录后移的最后一位 
	} 
	return len; 			//len表示当前数组长度 
} 
</code></pre><h4><a id="t16"></a><a id="15MN0MN100MN_417"></a>15、使用数组精确计算M/N(0&lt;M&lt;N&lt;=100)的各位小数的值。如果M/N是无限不循环小数，则计算并输出它的第一循环小节，同时要求输出循环节的起止位置</h4><pre><code class="language-c">#include&lt;stdio.h&gt;


int main(){
	int num, den,i=0,j=0,k = 0;
	int a[100];			//存放小数部分 
	int b[100]; 		//存放余数部分 
	scanf(&quot;%d%d&quot;, &amp;num, &amp;den);
	int s = 0;
	while(num &gt; den){
		s = num/den;		//整数部分 
		num = num%den;		//更小的分子
	}
	
	while(num != 0){
		num = num*10;
		a[i] = num/den;		//更新小数部分 
		num = num%den;
		b[i] = num;		//更新余数部分
		for(j = 0; j &lt; i; j++){
			if(b[j] == num){//出现余数相同，即开始出现循环小数 
				printf(&quot;从小数点%d位开始循环，到%d位结束&quot;,j+1, i);
				num = 0;
				break;
			}
		}
		i++; 
	}
	printf(&quot;%d.&quot;,s);
	for(j = 0; j &lt; i; j++){
		printf(&quot;%d&quot;,a[j]);
	}
	return 0; 
} 
</code></pre><h4><a id="t17"></a><a id="1610105__5_456"></a>16、编写程序生成和输出10*10螺旋矩阵，例如5 * 5的矩阵如下</h4><p class="csdn-missing-image">原文缺失图片：image-20221012214814424</p><pre><code class="language-c">#include&lt;stdio.h&gt;
#define N 10 

//生成螺旋矩阵 
int main(){
	//思路：模拟 
	int a[10][10];
	int i=0, j=0, k=0, num=1;
	 	
	for(k=0; k&lt;= N/2; k++){			//赋值N/2次，每一次都是一个矩阵环，奇数偶数一致 
	 
		for(i = k; i &lt;= N-k-1; i++){//最上一行赋值   这里赋值十个，后面 9个依次递减 
			a[k][i] = num++;
		}
		for(j = k+1; j &lt; N-k-1; j++){//最右一行赋值 这里要从k+1开始赋值，然后赋值 8个 
			a[j][N-1-k] = num++;
		} 
		for(i = N-k-1; i &gt; k; i--){//最下一行赋值 这里注意要位置递减赋值 ，赋值9个 
			a[N-1-k][i] = num++;
		} 
		for(j = N-k-1; j &gt; k; j--){//最左一行赋值 这里注意要位置递减赋值 ，赋值9个 
			a[j][k] = num++;
		} 
	}
	for(i = 0; i &lt; N; i++){
		for(j = 0; j &lt; N; j++){
			printf(&quot;%-5d&quot;, a[i][j]);
		}
		printf(&quot;\\n&quot;);
	}
	return 0; 
	 
} 
</code></pre><h4><a id="t18"></a><a id="17s1e6_496"></a>17、输出s的值，精度为1e-6</h4><p class="csdn-missing-image">原文缺失图片：image-20221015194332998</p><pre><code class="language-c">int main(){
	float term = 1,n = 0;
	int i;
	for(i = 1; term &gt; 1e-6; i++){
		//这里需要注意c语言中的float与int类型的转换，必须写1.0才表示为一个float型，不能写出1 
		term = 1.0/(2*i-1) * 2.0*i /(2.0*i-1);
		n += term;
	} 
	printf(&quot;%f &quot;, n);
	return 0;
} 
</code></pre><h4><a id="t19"></a><a id="18_514"></a>18、输出魔方阵</h4><pre><code class="language-c">//输出魔方阵
/*
1、第一行的中间一列为1，用j = n/2+1 确定a[1][j] = 1
2、每一个数存放的行比前一个数的行数减1， 列数加1 
3、一个数行数为第一行，下一个数行数为最后一行
4、一个列数为最后一列，下一个数列数为第一列
5、如果按上面的规则所确定的位置上已有数，或上一个数是第一行最后一列，则把下一个数放在上一个数的下面 
*/
void OutMagicCube(){
	int a[N][N]={0},i,j,k,n;
	n = 4;
	
	i = n+1;			//从最后一行开始存储 
	j = n/2+1;
	a[1][j] = 1; //第一行中间一列的值为1
	 
	for(k = 2; k &lt;= n*n; k++){
		i = i-1;				
		j = j+1;				//每一个数为 行数减1，列数加1 
		if((i&lt;1) &amp;&amp; (j&gt;n)){
			i = i+2;			//如果为最后一列并且为第一行 
			j = j-1;
		}
		else{
			if(i&lt;1) i = n;		//上个数第一行，下个数第n行 
			if(j&gt;n) j = 1;		//上个数第n列，下个数第一列 
		}
		if(a[i][j] == 0) a[i][j] = k;
		else{					//有数，放在下面 i+2本来是-1，然后行数要+2才是下一行，列不变，之前+1，现在-1 
			i = i+2;
			j = j-1;
			a[i][j] = k;
		}
	}
	
	for(i = 1; i &lt;= n; i++){
		for(j = 1; j&lt;=n; j++){
			printf(&quot;%-4d&quot;, a[i][j]);
		}
		printf(&quot;\\n&quot;);
	}
}
</code></pre><h4><a id="t20"></a><a id="19mn00_561"></a>19、m行n列矩阵，编写程序将矩阵中值小于0的元所在行与列上的所有元素置为0，并输出</h4><pre><code class="language-c">//思路：不能直接赋值为0，得先把0放到第一行或者第一列，然后还需要两个变量来保存第一行或者第一列来保存最开始的结果
 
void outQuadrix(int a[][N], int m, int n){
	int row = 0, col = 0;				//判断第一行或者第一列是否为0的标志 
	for(int i = 0; i &lt; m; i++){
		for(int j = 0; j &lt; n; j++){
			if(a[i][j]&lt;=0){
				if(i==0){
					row = 1;
				}
				if(j==0){
					col = 1;
				}
				a[0][j]=0;			//第一行的第j列置为0 
				a[i][0]=0;	 		//第一列的第i行置为0 
			}
		}
	}
	
	for(int i = 1; i &lt; m; i++){
		for(int j = 1; j &lt; n; j++){
			if(a[i][0]==0 || a[0][j]==0){		//如果该行或者该列存在0，则该行或者该列的元素全部置为0 
				a[i][j] = 0;
			}
		}
	}	
	
	if(col){
		for(int i = 0; i &lt; m; i++)
			a[i][0] = 0;
	}
	if(row){
		for(int i=0; i &lt; n; i++){
			a[0][i] = 0;
		}
	}
	for(int i = 0; i &lt; m; i++){
		for(int j = 0; j &lt; n; j++){
			printf(&quot;%-4d&quot;,a[i][j]);
		}
		printf(&quot;\\n&quot;);
	}
}
</code></pre><h4><a id="t21"></a><a id="20SnaaSsan_607"></a>20、设计字符串S以及长度为n的字符型一维数组a，编写一个函数，统计a中每个字符在字符串S中出现的次数，要求该函数以s,a,n为形参，一维整型数组为返回值</h4><pre><code class="language-c">//思路：先统计S中每个字符出现的次数，然后再遍历a，通过hash表反应a中每个字符在s中出现的次数 
int *count(char *s, char a[], int n){
	int *hash = (int *)malloc(sizeof(int)*255);		//C语言中char类型默认是有符号类型,字符串的ASCII码范围是0-255
	int *result = (int *)malloc(sizeof(int)*n);		//保存结果 
	memset(hash,0,sizeof(int)*255);					//初始化赋值 
	int i = 0;
	while(s[i]!=&#39;\\0&#39;){
		hash[s[i++]]++;
	}
	for(i=0; i &lt; n; i++){
		printf(&quot;%c在S中出现的次数为%d\\n&quot;,a[i],hash[a[i]]);
		result[i] = hash[a[i]]; 
	}
	return result;
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const u=n(l,[["render",r]]);export{p as __pageData,u as default};
