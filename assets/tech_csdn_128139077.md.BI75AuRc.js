import{_ as n,o as a,c as s,a2 as e}from"./chunks/framework.DZ4hGonn.js";const u=JSON.parse('{"title":"堆栈队列应用","description":"","frontmatter":{"title":"堆栈队列应用","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/128139077","date":"2022-12-18 11:45:23"},"headers":[],"relativePath":"tech/csdn/128139077.md","filePath":"tech/csdn/128139077.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/128139077.md"};function i(l,t,o,c,p,h){return a(),s("div",null,[...t[0]||(t[0]=[e(`<h1 id="堆栈队列应用" tabindex="-1">堆栈队列应用 <a class="header-anchor" href="#堆栈队列应用" aria-label="Permalink to &quot;堆栈队列应用&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/128139077" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="_0"></a>堆栈与队列运用</h2><h3><a id="t1"></a><a id="1_2"></a>1、字符串匹配</h3><p><strong>思路：</strong></p><p><strong>按照要求模拟即可</strong>，主要是别忘了，在遇到运算符时，除了出在当前栈中，栈顶元素优先级较高的元素之外，还要将当前的运算符入栈</p><p>1、整体的规则，遇到字符直接输出<br> 2、遇到左括号直接入栈<br> 3、遇到右括号，直接出栈，直到出栈元素为左括号<br> 4、遇到 ‘<em>’ ‘/’ 将栈顶中符号为’</em>’ ‘/‘出栈，直到为空，或者遇到括号，<strong>然后将当前操作符入栈</strong><br> 5、遇到’+’,’-‘将栈顶中符号为 ‘+’,’-’，’*’ ‘/’ 全部出栈 ，<strong>然后将当前操作符入栈</strong><br> 6、<strong>最后栈不为空，输出所有元素</strong></p><p><strong>代码：</strong></p><pre><code class="language-c">char *InToPost(char *s){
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
</code></pre><h3><a id="t2"></a><a id="2_57"></a>2、括号匹配</h3><p><strong>思路：</strong></p><ul><li>两个函数，一个用来遍历，一个用来返回对应的左括号函数 <ul><li>左括号函数，如果当前的字符串为右括号，则返回对应的左括号，否则返回0</li><li>遍历函数 <ul><li>每次遍历将s[i]放入左括号函数中 <ul><li>如果是左括号，入栈</li><li>如果是右括号，和栈顶元素进行比较 <ul><li>如果栈已经空，或者匹配失败，匹配失败</li><li>匹配成功的话，出栈</li></ul></li></ul></li><li>遍历完，如果栈为空，说明匹配成功</li></ul></li></ul></li></ul><p><strong>代码：</strong></p><pre><code class="language-c">char Judge(char ch){				//返回对应的括号 
    if(ch == &#39;}&#39;)  return &#39;{&#39;;
    if(ch == &#39;]&#39;)  return &#39;[&#39;;
    if(ch == &#39;)&#39;)  return &#39;(&#39;;
    return 0;
}

bool IsValid(char * s){
    int len = strlen(s),top = 0;
    char stack[len+1],ch;
    if(len%2==1) return false;	//长度不符 
    for(int i = 0;i&lt;len;i++){
        ch = judge(s[i]);
        if(ch){					//当前返回的是左括号 
            if( top==0 || stack[top-1] != ch)		//匹配失败 
                return false;
            top--;				//匹配成功，出栈 
        }
        else{					//如果是左括号，入栈 
            str[top++] = s[i];
        }
    }
    return top==0;				//栈空才匹配成功 
}
</code></pre><h3><a id="t3"></a><a id="3_100"></a>3、进制转换</h3><p>十进制转为r进制</p><p>其实进制转换用不用栈都可以，只是栈比较形象些</p><p><strong>思路：</strong></p><ul><li>每次将十进制数对r取余得到的数入栈</li><li>十进制数除以r，再进行比较，直到为0</li><li>此时栈中元素为对应r进制的逆序数，只要出栈便可得到对应的r进制数</li></ul><p><strong>代码：</strong></p><pre><code class="language-c">// 10进制转为r进制 
int *BaseChange(int n, int r){
	int stack[maxsize], top = -1,num;
	while(n!=0){			
		num = n%r;			
		stack[++top] = num;
		n = n/r;
	}				//此时，栈中保存对应r进制数的逆序，不断出栈便可得到对应的r进制数 
    while(top!=-1){
        printf(&quot;%d&quot;,stack[top--]);
    }
} 
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const g=n(r,[["render",i]]);export{u as __pageData,g as default};
