import{_ as a,o as e,c as n,a2 as i}from"./chunks/framework.DZ4hGonn.js";const _=JSON.parse('{"title":"国庆每日一题，旅游的终点是哪个？","description":"","frontmatter":{"title":"国庆每日一题，旅游的终点是哪个？","customTag":"tech>工程工具与算法","source":"https://blog.csdn.net/m0_46335449/article/details/120576493","date":"2021-10-01 11:34:40"},"headers":[],"relativePath":"tech/csdn/120576493.md","filePath":"tech/csdn/120576493.md","lastUpdated":1797005230000}'),p={name:"tech/csdn/120576493.md"};function s(r,t,h,c,o,l){return e(),n("div",null,[...t[0]||(t[0]=[i(`<h1 id="国庆每日一题-旅游的终点是哪个" tabindex="-1">国庆每日一题，旅游的终点是哪个？ <a class="header-anchor" href="#国庆每日一题-旅游的终点是哪个" aria-label="Permalink to &quot;国庆每日一题，旅游的终点是哪个？&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/120576493" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p>给你一份旅游线路图，该线路图中的旅行线路用数组 paths 表示，其中 paths[i] = [cityAi, cityBi] 表示该线路将会从 cityAi 直接前往 cityBi 。请你找出这次旅行的终点站，即没有任何可以通往其他城市的线路的城市。</p><p>题目数据保证线路图会形成一条不存在循环的线路，因此恰有一个旅行终点站。<br> <a href="https://leetcode-cn.com/problems/destination-city/">力扣143题<br></a></p><p>这题比较简单，我用了两种思路用来解题。目前对于C语言的一个hash表的增加和查找有了一个基本的认识。</p><h5><a id="_8"></a>第一种思路</h5><p>双重for循环，只需要第重循环遍历完第二个元素，然后第二重循环遍历第一个元素，利用字符串对比函数，如果发现第二重循环里面，没有找到，则第一重循环里面的元素就是我们需要找的。</p><p>具体见代码：</p><pre><code>char * destCity(char *** paths, int pathsSize, int* pathsColSize){
    //思路.双重for循环，找到只有终点的结点即可。
    //这种方法的时间复杂度较大，为n**2
    int i, j;
    int flag = 0;
    for(i = 0; i &lt; pathsSize; i++){
        flag = 0;
        for(j = 0; j &lt; pathsSize; j++){
            if(strcmp(paths[j][0],paths[i][1]) == 0){
            flag = 1;
            }
        }
        if(flag == 0){
            return paths[i][1];
        }          
    }
    return NULL;
}
</code></pre><h5><a id="_33"></a>第二种思路</h5><p>hash表的使用，思路超简单，只需要将先将每个起点放入hash表中，然后再利用寻找函数，寻找每个终点，如果发现终点不在起点里面，则说明这个终点是最后的终点。</p><p>具体见代码：</p><pre><code>struct hashmap{
    char *p;
    UT_hash_handle hh;
};

char * destCity(char *** paths, int pathsSize, int* pathsColSize){
    //哈希表：先对其中一个头元素存入哈希表中，然后尾元素再存入进去
    //如果找到了，则说明，可以，没找到，说明是终点
    struct hashmap *map = NULL;
    struct hashmap *tmp = NULL;
    for(int i = 0; i &lt; pathsSize; i++){
        HASH_FIND_STR(map, paths[i][0], tmp);
        if(tmp == NULL){
            tmp =  (struct hashmap*)malloc(sizeof(struct hashmap));
            tmp -&gt; p = paths[i][0];
            HASH_ADD_STR(map, p, tmp);
        }
    }
        for(int i = 0; i &lt; pathsSize; i++){
        HASH_FIND_STR(map, paths[i][1], tmp);
        if(tmp == NULL){
            return paths[i][1];
        }
    }
    return NULL;
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const m=a(p,[["render",s]]);export{_ as __pageData,m as default};
