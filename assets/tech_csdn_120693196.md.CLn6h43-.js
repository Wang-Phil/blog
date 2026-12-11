import{_ as t,o as a,c as n,a2 as s}from"./chunks/framework.DZ4hGonn.js";const m=JSON.parse('{"title":"力扣C语言hash表解决DNA序列重复问题","description":"","frontmatter":{"title":"力扣C语言hash表解决DNA序列重复问题","customTag":"tech>工程工具与算法","source":"https://blog.csdn.net/m0_46335449/article/details/120693196","date":"2021-10-10 21:59:51"},"headers":[],"relativePath":"tech/csdn/120693196.md","filePath":"tech/csdn/120693196.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/120693196.md"};function h(c,e,d,i,l,p){return a(),n("div",null,[...e[0]||(e[0]=[s(`<h1 id="力扣c语言hash表解决dna序列重复问题" tabindex="-1">力扣C语言hash表解决DNA序列重复问题 <a class="header-anchor" href="#力扣c语言hash表解决dna序列重复问题" aria-label="Permalink to &quot;力扣C语言hash表解决DNA序列重复问题&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/120693196" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p><a href="https://leetcode-cn.com/problems/repeated-dna-sequences/">力扣187题</a></p><h4><a id="t0"></a><a id="ChashCuthash_1"></a>这题思路很清晰，但是要使用C语言原生的hash表相对比较困难，这里采用了C语言uthash函数库</h4><h4><a id="t1"></a><a id="_2"></a>思路：</h4><p>依次使用字符串数组保存十个字符，存储到hash表当中，并判断是否有重复，如果有重复，将标记位置为1，并将该序列输出</p><h4><a id="t2"></a><a id="_5"></a>困扰点：</h4><h5><a id="_6"></a>一、解决返回双指针问题：定义一个指针数组，数组里面存放相应的字符串数组</h5><h5><a id="_7"></a>二、结构体不能够初始化，所以标记位需要通过后面的赋值来实现</h5><h5><a id="0_8"></a>三、一个字符串数组结束的标志位‘\\0’,需要多申请一个位置留给标志位</h5><h5><a id="_9"></a>详见代码：</h5><pre><code>/**
 * Note: The returned array must be malloced, assume caller calls free().
 */
#define MAX_SIZE 10000
 //哈希表
 struct hashmap{
     //结构体声明不能初始化
     char str[11];
     int judge;
     UT_hash_handle hh;
 };
char *des[10000];


char ** findRepeatedDnaSequences(char * s, int* returnSize){
    if(strlen(s) &lt; 10){
        *returnSize = 0;
        return NULL;
    }

    struct hashmap *m = NULL;
    char ch[11];
    int md = 0;
    for(int i = 0; i + 10 &lt;= strlen(s); i++){
        struct hashmap *tmp = NULL;
        strncpy(ch, s+i, 10);
        ch[10] = &#39;\\0&#39;;

        HASH_FIND_STR(m, ch, tmp);
        if(tmp == NULL){
            tmp = (struct hashmap *)malloc(sizeof(struct hashmap));
            strncpy(tmp-&gt;str, ch, 11);
            HASH_ADD_STR(m, str, tmp);
        }
        else if(tmp -&gt; judge != 1  &amp;&amp; tmp != NULL){
            des[md++] = tmp -&gt; str;
            tmp -&gt; judge = 1;
        }
        else{
            continue;
        }
    }
    *returnSize = md;
    return des;
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const _=t(r,[["render",h]]);export{m as __pageData,_ as default};
