import{_ as e,o as t,c as s,a2 as i}from"./chunks/framework.DZ4hGonn.js";const p=JSON.parse('{"title":"力扣数据结构入门题目：合并两个有序的数组","description":"","frontmatter":{"title":"力扣数据结构入门题目：合并两个有序的数组","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/120541339","date":"2021-09-29 09:13:43"},"headers":[],"relativePath":"tech/csdn/120541339.md","filePath":"tech/csdn/120541339.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/120541339.md"};function r(m,n,o,u,d,l){return t(),s("div",null,[...n[0]||(n[0]=[i(`<h1 id="力扣数据结构入门题目-合并两个有序的数组" tabindex="-1">力扣数据结构入门题目：合并两个有序的数组 <a class="header-anchor" href="#力扣数据结构入门题目-合并两个有序的数组" aria-label="Permalink to &quot;力扣数据结构入门题目：合并两个有序的数组&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/120541339" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><p><a href="https://leetcode-cn.com/problems/merge-sorted-array/">力扣第88题<br></a></p><h3><a id="t0"></a><a id="_3"></a>思路：头双指针、尾双指针</h3><h4><a id="t1"></a><a id="_4"></a>头双指针</h4><p>对比于队列，队列是先进先出，由于我们遇到的是两个有序数组。所以，对于两个数组，我们只需要依次分别判断两个数组的头指针位置所指的元素大小，将小的元素先放入数组中。由于题目要求将新的数组放在nums1中，所以，使用头指针直接将元素放入到nums1中，会把nums1中的元素覆盖。<strong>解决方法：新开辟一个地址空间，大小为nums1的大小，用于暂时存储排序后的数组，最后for循环赋值。</strong><br> 对于思路很好理解，具体的实现方法，到自己手上又等了很久才想到。主要是逐步运算过程中出现的一些情况处理；普通的情况就是，<strong>nums1[i]与nums2[j]大小对比；哪个小，那个就放进数组中；但是在运算过程中，总会出现一个数组的值全部处理完之后的结果。所以需要加入判断条件：if(i == m),if(j == n)；这时候的一个情况处理</strong>。<br> 具体看代码：</p><pre><code>//正向双指针解法
void merge(int* nums1, int nums1Size, int m, int* nums2, int nums2Size, int n){
//nums1Size和nums2Size是不需要用到的，迷惑我们的
//我刚开始用了nums1Size，一直报错
    int i = 0, j = 0, a=0;  //a是新数组的下标值
    //新开辟的地址空间用于存储处理后的数组
    int sorted[m+n];
    while(i &lt; m || j &lt; n){
    //首先要判断nums1和nums2数组是否已经全部遍历
        if(i == m){
            sorted[a++] = nums2[j++];
        }else if(j == n){
            sorted[a++] = nums1[i++];
            //这里是原本的双指针处理方法
        }else if(nums1[i] &lt; nums2[j] ){
            sorted[a++] = nums1[i++];
        }else{
            sorted[a++] = nums2[j++];
        }
        //sorted[i+j-1] = a;
    }
    //for循环给nums1进行赋值
    for(i = 0; i != m+n; ++i){
        nums1[i] = sorted[i];
    }
}
</code></pre><h4><a id="t2"></a><a id="_38"></a>尾双指针</h4><p>从头指针可以发现对nums1来说，需要重新开辟一个新的地址空间。尾双指针可以解决这个问题。因为nums1后m个位置为空，所以，可以利用nums1尾部没有利用到的空间进行，那这里使用尾双指针。</p><h5><a id="_40"></a>思路</h5><p>跟头双指针的思路基本一致，仍然需要对一个数组已经遍历完的情况进行处理。<br> **注意点：**对于nums1下标值的处理，刚开始我是直接使用的nums1[i+j-1];后来发现一直报错，缓存溢出，找了很久没找到错误，跟正确答案对比了之后，发现自己的下标值其实是错的，因为 i 和 j 都已经减了1，再去用nums1的尾指针指向值不是最后一个，所以要修改一下</p><p>具体看代码：</p><pre><code>//逆向双指针解法
void merge(int* nums1, int nums1Size, int m, int* nums2, int nums2Size, int n){
    int i = m-1, j = n-1, a;
    int tail = n + m -1;
    while(i &gt;= 0 || j &gt;= 0){
        if(i == -1){
            a = nums2[j--];
        }else if(j == -1){
            a = nums1[i--];
        }else if(nums1[i] &lt; nums2[j] ){
            a = nums2[j--];
        }else{
            a = nums1[i--];
        }
        //注意不能用首位双指针的方法进行i+j-1
        //前面，i, j 都已经减1，然后运行过程中又减了一个1，所以需要+2
        //或者是nums1[tail--] = a;
        nums1[i+j+2] = a;
    }
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const _=e(a,[["render",r]]);export{p as __pageData,_ as default};
