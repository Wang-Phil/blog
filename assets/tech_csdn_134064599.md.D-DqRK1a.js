import{_ as t,o as i,c as e,a2 as l}from"./chunks/framework.DZ4hGonn.js";const d=JSON.parse('{"title":"数组知识点以及leetcode刷题","description":"","frontmatter":{"title":"数组知识点以及leetcode刷题","customTag":"tech>数据结构和算法","source":"https://blog.csdn.net/m0_46335449/article/details/134064599","date":"2023-11-16 22:04:27"},"headers":[],"relativePath":"tech/csdn/134064599.md","filePath":"tech/csdn/134064599.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/134064599.md"};function r(o,n,s,g,h,m){return i(),e("div",null,[...n[0]||(n[0]=[l(`<h1 id="数组知识点以及leetcode刷题" tabindex="-1">数组知识点以及leetcode刷题 <a class="header-anchor" href="#数组知识点以及leetcode刷题" aria-label="Permalink to &quot;数组知识点以及leetcode刷题&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/134064599" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="_1"></a>数组</h2><hr><h3><a id="t1"></a><a id="_7"></a>二分查找</h3><h4><a id="t2"></a><a id="_9"></a>题目</h4><p><a href="https://leetcode.cn/problems/binary-search/description/">力扣题目链接</a></p><p>给定一个 n 个元素有序的（升序）整型数组 nums 和一个目标值 target ，写一个函数搜索 nums 中的 target，如果目标值存在返回下标，否则返回 -1。</p><h4><a id="t3"></a><a id="_15"></a>适用范围</h4><p><strong>数组有序，数组中无重复元素</strong></p><h4><a id="t4"></a><a id="_19"></a>思路</h4><p>每次找数组的中点，然后与目标值进行对比。</p><ul><li>if(nums[mid] &gt; target ) high = mid - 1</li><li>else if((nums[mid] &lt; target )) low = mid + 1</li><li>else 找到，返回对应下标</li></ul><p>循环终止条件判断，while(low &lt;= high) <strong>此时low == high有意义，所以要加等号。</strong></p><h4><a id="t5"></a><a id="C_29"></a>C++代码</h4><pre><code class="language-c++">class Solution { 
    public:     
    int search(vector&lt;int&gt;&amp; nums, int target) {         
        //二分查找         
        int n = nums.size();         
        int left = 0, right = n - 1;                    //定义初始查找边界为左闭右闭
        while(left &lt;= right){                           //等号要加上             
            int mid = left + (right - left)/2;          //等同于 (left+right)/2，防止数组溢出
            if(nums[mid] &gt; target) right = mid - 1;     //在左半部分查找             
            else if(nums[mid] &lt; target) left = mid + 1; //在右半部分查找             
            else return mid;                            //找到，返回对应下标         
        }         
        return -1;                                      //未找到，返回-1      
    } 
};

//在c++的语法当中，存在内置函数进行二分的查找，在编程的时候可以采用内置函数的方法
//lower_bound(val),在数组中找到大于等于val值的第一个元素下标位置
//upper_bound(val),在数组中找到大于val值的第一个元素下标位置
//时间复杂度为O(logn)
//空间复杂度为O(1)
</code></pre><h4><a id="t6"></a><a id="JAVA_55"></a>JAVA代码</h4><pre><code class="language-java">class Solution {
    public int search(int[] nums, int target) {
        int len = nums.length;
        int low = 0, high = len - 1, mid;
        while(low &lt;= high){
            mid = low + (high - low)/2;
            if(nums[mid] &gt; target) high = mid - 1;
            else if(nums[mid] &lt; target) low = mid + 1;
            else return mid;
        }
        return -1;
    }
}
</code></pre><h3><a id="t7"></a><a id="_73"></a>移除元素</h3><h4><a id="t8"></a><a id="_75"></a>题目</h4><p><a href="https://leetcode.cn/problems/remove-element/description/">力扣题目链接</a></p><p>给你一个数组 nums 和一个值 val，你需要 原地 移除所有数值等于 val 的元素，并返回移除后数组的新长度。 不要使用额外的数组空间，你必须仅使用 O(1) 额外空间并原地修改输入数组。</p><h4><a id="t9"></a><a id="_81"></a>思路</h4><p>数组的元素在内存地址中是连续的，不能单独删除数组中的某个元素，只能覆盖。</p><p>所以采用双指针的写法对原先的内存进行覆盖</p><h4><a id="t10"></a><a id="C_87"></a>C++代码</h4><h5><a id="_89"></a>写法一</h5><ul><li><strong>定义快慢指针</strong><ul><li><strong>left指针作为慢指针，用来更新元素下标，存储不等于val值的元素</strong></li><li><strong>right指针作为快指针，用来遍历数组</strong></li></ul></li></ul><p><strong>一次循环，只有在right指针不等于值val的情况下，left才进行移动。</strong></p><pre><code class="language-c++">class Solution { 
    public:     
    int removeElement(vector&lt;int&gt;&amp; nums, int val) {         
        //双指针,当数组下表为val的时候，left不移动，只有当数组值不为val的时候，left才进行移动
        int n = nums.size();         
        int left=0;         //left作为数组的存储下标，存储不等于val值的元素                  
        int right = 0;      //right作为遍历数组的下标          
        for(right = 0; right &lt; n; right++){             
            if(nums[right] != val){                 
                nums[left++] = nums[right];             
            }         
        }         
        return left;     
    } 
};
// 时间复杂度：O(n) 
// 空间复杂度：O(1)
</code></pre><h4><a id="t11"></a><a id="JAVA_119"></a>JAVA代码</h4><pre><code class="language-java">class Solution {
    public int removeElement(int[] nums, int val) {
        //双指针
        int left = 0, right = 0;
        int n = nums.length;
        while(right &lt; n){
            if(nums[right] != val){
                nums[left++] = nums[right];
            }
            right++;
        }
        return left;
    }
}
</code></pre><h5><a id="_138"></a>写法二</h5><p>类似于快速排序的思想，左指针用来寻找等于val值的元素，右指针来寻找不等于val值的元素，然后找到之后，进行元素之间的交换,<strong>这个写法改变了元素之间的相对位置。</strong></p><pre><code class="language-c++">    class Solution { 
    public:     
    int removeElement(vector&lt;int&gt;&amp; nums, int val) {     
		/*写法二
        也是双指针写法，但是与第一种有些区别。左右指针，一个从头开始找元素等于val，一个从末尾开始找不是val的，然后元素之间的值进行交换
        */
        int n = nums.size();
        int left = 0, right = n - 1;
        while(left &lt;=  right){
            while(left &lt;= right &amp;&amp; nums[left] != val) left++;
            while(left &lt;= right &amp;&amp; nums[right] == val) right--;
            if(left &lt;= right){
                nums[left++] = nums[right--];
            }
        }
        return left;
    }
};
</code></pre><h4><a id="t12"></a><a id="JAVA_163"></a>JAVA代码</h4><pre><code class="language-java">class Solution {
    public int removeElement(int[] nums, int val) {
        int n = nums.length;
        int left = 0, right = n - 1;
        while(left &lt;=  right){
            while(left &lt;= right &amp;&amp; nums[left] != val) left++;
            while(left &lt;= right &amp;&amp; nums[right] == val) right--;
            if(left &lt;= right){
                nums[left++] = nums[right--];
            }
        }
        return left;
    }
}
</code></pre><h5><a id="_182"></a></h5><h3><a id="t13"></a><a id="_184"></a>有序数组的平方</h3><h4><a id="t14"></a><a id="_186"></a>题目</h4><p><a href="https://leetcode.cn/problems/squares-of-a-sorted-array/">力扣题目链接</a></p><p>给你一个按 <strong>非递减顺序</strong> 排序的整数数组 <code>nums</code>，返回 <strong>每个数字的平方</strong> 组成的新数组，要求也按 <strong>非递减顺序</strong> 排序。</p><h4><a id="t15"></a><a id="_192"></a>思路</h4><p>双指针解法</p><p>一个指针从头开始比较，</p><p>一个指针从尾开始比较，</p><p>大的数的话，放在最后面，然后对应下标减去1，</p><p>一个指针在每次比较的时候往后移，用于计数。</p><h4><a id="t16"></a><a id="C_204"></a>C++代码</h4><ul><li><strong>定义左右指针</strong><ul><li><strong>i指针作为左指针，比较负数的最大元素</strong></li><li><strong>j指针作为右指针，用来比较正数的最大元素</strong></li><li><strong>pos指针用来模拟下标的移动</strong></li></ul></li></ul><pre><code class="language-c++">class Solution {
public:
    vector&lt;int&gt; sortedSquares(vector&lt;int&gt;&amp; nums) {
        //双指针解法
        int n = nums.size();
        vector&lt;int&gt; ans(n,0);
        int i = 0, j = n - 1, pos = n - 1;
        while(pos &gt;= 0){
            if(nums[i] * nums[i] &gt; nums[j] * nums[j]){
                ans[pos--] = nums[i]*nums[i];
                i++;
            }
            else{
                ans[pos--] = nums[j]*nums[j];
                j--;
            }
        }
        return ans;
    }
};
// 时间复杂度：O(n) 
// 空间复杂度：O(n)
</code></pre><h4><a id="t17"></a><a id="Java_236"></a>Java代码</h4><pre><code class="language-java">class Solution {
    public int[] sortedSquares(int[] nums) {
         //双指针解法
        int n = nums.length;
        int ans[] = new int[n];
        int i = 0, j = n - 1, pos = n - 1;
        while(pos &gt;= 0){
            if(nums[i] * nums[i] &gt; nums[j] * nums[j]){
                ans[pos--] = nums[i]*nums[i];
                i++;
            }
            else{
                ans[pos--] = nums[j]*nums[j];
                j--;
            }
        }
        return ans;
    }
}
</code></pre><h3><a id="t18"></a><a id="_260"></a>长度最小的子数组</h3><h4><a id="t19"></a><a id="_262"></a>题目</h4><p><a href="https://leetcode.cn/problems/minimum-size-subarray-sum/description/">力扣题目链接</a></p><p>给定一个含有 <code>n</code> <code>个正整数的数组和一个正整数</code> <code>target</code> <strong>。</strong></p><p>找出该数组中满足其总和大于等于 <code>target</code> 的长度最小的 <strong>连续子数组</strong> <code>[numsl, numsl+1, ..., numsr-1, numsr]</code> ，并返回其长度**。**如果不存在符合条件的子数组，返回 <code>0</code> 。</p><h4><a id="t20"></a><a id="_270"></a>思路</h4><p>经典滑动窗口思路题</p><p>也是类似于双指针的解法，定义两个指针<code>left</code>和<code>right</code>，分别代表滑动窗口的左右边界，同时维护一个变量sum存储子数组，也就是滑动窗口的元素之和。</p><ul><li>刚开始，<code>left</code>和<code>right</code>都指向0</li><li>然后右指针不断往前走，然后<code>num[end]</code>加到<code>sum</code>中</li><li>如果说<code>sum</code>大于<code>s</code>，说明此时可以对左边界指针也就是<code>left</code>进行更新，此时获取当前最短的滑动窗口值，然后左指针不断进行移动。此时需要将已经不在滑动窗口里面的值减去</li><li>不断地进行迭代，直到右指针走到了数组的末尾，就可以结束了。</li></ul><h4><a id="t21"></a><a id="c_281"></a>c++代码</h4><ul><li><strong>定义左右指针</strong><ul><li><strong>i指针作为左指针，作为滑动窗口的左边界</strong></li><li><strong>j指针作为右指针，作为滑动窗口的右边界</strong></li><li><strong>sum用来计算滑动窗口的总合，方便左右指针进行更新</strong></li></ul></li></ul><pre><code class="language-c++">class Solution {
public:
    int minSubArrayLen(int target, vector&lt;int&gt;&amp; nums) {
        //滑动窗口典型代表题目
        int n = nums.size();
        int minSize = n + 1;            //初始化滑动窗口的长度为n+1
        int flag = 0;
        int i = 0, j = 0;
        int sum = 0;
        while(j &lt; n){
                sum+=nums[j++];         //右指针往后移动
            while(sum &gt;= target){       //滑动窗口总和大于target时，可以求最小滑动窗口的长度，以及更新左指针
                minSize = min(j - i, minSize);
                sum -= nums[i++];       //左指针不断往后移动
            }
        }
        //三目运算符，如果滑动窗口的值没有进行改变的话，说明是不存在
        return minSize == n + 1 ? 0 : minSize;
    }
};
</code></pre><h4><a id="t22"></a><a id="Java_311"></a>Java代码</h4><pre><code class="language-java">class Solution {
    public int minSubArrayLen(int target, int[] nums) {
        //滑动窗口典型代表题目
        int n = nums.length;
        int minSize = n + 1;            //初始化滑动窗口的长度为n+1
        int flag = 0;
        int i = 0, j = 0;
        int sum = 0;
        while(j &lt; n){
                sum+=nums[j++];         //右指针往后移动
            while(sum &gt;= target){       //滑动窗口总和大于target时，可以求最小滑动窗口的长度，以及更新左指针
                minSize = Math.min(j - i, minSize);
                sum -= nums[i++];       //左指针不断往后移动
            }
        }
        //三目运算符，如果滑动窗口的值没有进行改变的话，说明是不存在
        return minSize == n + 1 ? 0 : minSize;
    }
}
</code></pre><h2><a id="t23"></a><a id="II_337"></a>螺旋矩阵II</h2><h4><a id="t24"></a><a id="_339"></a>题目</h4><p><a href="https://leetcode.cn/problems/spiral-matrix-ii/description/">力扣题目链接</a></p><p>给你一个正整数 <code>n</code> ，生成一个包含 <code>1</code> 到 <code>n2</code> 所有元素，且元素按顺时针顺序螺旋排列的 <code>n x n</code> 正方形矩阵 <code>matrix</code> 。</p><h4><a id="t25"></a><a id="_345"></a>思路一</h4><ul><li><p>模拟题，这里设置了一个loop代表顺时针转了几圈，然后根据圈的数量进行模拟左右边界。</p></li><li><p>模拟顺时针画矩阵的过程:</p><ul><li>填充上行从左到右</li><li>填充右列从上到下</li><li>填充下行从右到左</li><li>填充左列从下到上</li></ul></li><li><p>这里有一个比较值得注意的点是，这里需要保持一个代码规划，就是左右边界的问题，<strong>每条边都需要遵循左闭右开的原则。</strong></p></li><li><p>还有一个需要注意的就是这里loop循环一圈是单数，所以如果n为奇数的话，会剩下最后一个中间的数没有填充，所以最后面还需要判断n是否为奇数。</p></li></ul><h4><a id="t26"></a><a id="C_362"></a>C++代码</h4><pre><code class="language-c++">class Solution {
public:
    vector&lt;vector&lt;int&gt;&gt; generateMatrix(int n) {
        vector&lt;vector&lt;int&gt;&gt; matrix(n, vector&lt;int&gt;(n));
        int i = 0, j = 0, loop = 0;
        int num = 1;
        //螺旋矩阵，最重要的几个点，根据圈数来决定是否要结束循环
        //每次循环的左右边界都需要确定好，是左闭右开，还是左闭右闭
        //圈数如果为偶数，直接循环遍历，但是如果圈数为奇数的话，就需要对最里面的一个数单独赋值
        while(loop &lt; n/2){
            //最上面的一行，根据圈数来决定起始位置\\终止位置和每圈的个数，列在增大
            for(i = loop; i &lt; n-loop-1; i++)  matrix[loop][i] = num++;

            //最右边的一行，根据圈数来决定起始位置\\终止位置和每圈的个数,行在增大
            for(j = loop; j &lt; n-loop-1; j++) matrix[j][n-loop-1] = num++;

            //最下面的一行，根据圈数来决定起始位置\\终止位置和每圈的个数,列在减小，初始值可以利用前面的i
            for(;i &gt; loop; i--)  matrix[n-loop-1][i] = num++;

            //最左边的一行，根据圈数来决定起始位置\\终止位置和每圈的个数,行在减小，初始值可以利用前面的j
            for(;j &gt; loop; j--) matrix[j][loop] = num++;

            //循环完一圈，继续下一圈
            loop++;
        }

        //如果圈数为奇数，需要对最里面的数单独赋值
        if(n % 2)
            matrix[loop][loop] = num;
        return matrix;
    }
};
</code></pre><h4><a id="t27"></a><a id="Java_399"></a>Java代码</h4><pre><code class="language-java">class Solution {
    public int[][] generateMatrix(int n) {
        int matrix[][] = new int[n][n];
        int i = 0, j = 0, loop = 0;
        int num = 1;
        //螺旋矩阵，最重要的几个点，根据圈数来决定是否要结束循环
        //每次循环的左右边界都需要确定好，是左闭右开，还是左闭右闭
        //圈数如果为偶数，直接循环遍历，但是如果圈数为奇数的话，就需要对最里面的一个数单独赋值
        while(loop &lt; n/2){
            //最上面的一行，根据圈数来决定起始位置\\终止位置和每圈的个数，列在增大
            for(i = loop; i &lt; n-loop-1; i++)  matrix[loop][i] = num++;

            //最右边的一行，根据圈数来决定起始位置\\终止位置和每圈的个数,行在增大
            for(j = loop; j &lt; n-loop-1; j++) matrix[j][n-loop-1] = num++;

            //最下面的一行，根据圈数来决定起始位置\\终止位置和每圈的个数,列在减小，初始值可以利用前面的i
            for(;i &gt; loop; i--)  matrix[n-loop-1][i] = num++;

            //最左边的一行，根据圈数来决定起始位置\\终止位置和每圈的个数,行在减小，初始值可以利用前面的j
            for(;j &gt; loop; j--) matrix[j][loop] = num++;

            //循环完一圈，继续下一圈
            loop++;
        }

        //如果圈数为奇数，需要对最里面的数单独赋值
        if(n % 2 == 1)
            matrix[loop][loop] = num;
        return matrix;
    }
}
</code></pre><h4><a id="t28"></a><a id="_437"></a>思路二</h4><ul><li>设置上下左右边界，四个值进行模拟。整体理解难度和模拟难度要比思路一要简单很多，<strong>代码实现的话同样需要遵守边界一致性原则，这里采用的是左闭右闭。</strong></li><li>模拟顺时针画矩阵的过程: <ul><li>填充上行从左到右</li><li>填充右列从上到下</li><li>填充下行从右到左</li><li>填充左列从下到上</li></ul></li></ul><h4><a id="t29"></a><a id="C_446"></a>C++代码</h4><pre><code class="language-c++">class Solution {
public:
    vector&lt;vector&lt;int&gt;&gt; generateMatrix(int n) {
        vector&lt;vector&lt;int&gt;&gt; matrix(n, vector&lt;int&gt;(n));
        //模拟，设置上下左右边界，每次遍历完某一行或者某一列，边界进行换
        int num = 1;
        //设置上下左右边界
        int left = 0, high = 0, right = n - 1, low = n - 1;
        while(true){
            for(int i = left; i &lt;= right; i++) matrix[high][i] = num++;
            if(++high &gt; low)  break;

            for(int j = high; j &lt;= low; j++) matrix[j][right] = num++;
            if(--right &lt; left) break;

            for(int i = right; i &gt;= left; i--) matrix[low][i] = num++;
            if(--low &lt; high) break;

            for(int j = low; j &gt;= high; j--) matrix[j][left] = num++;;
            if(++left &gt; right) break;
        }
        return matrix;
    }
};
</code></pre><h4><a id="t30"></a><a id="Java_475"></a>Java代码</h4><pre><code class="language-java">class Solution {
    public int[][] generateMatrix(int n) {
        int matrix[][] = new int[n][n];
        //模拟，设置上下左右边界，每次遍历完某一行或者某一列，边界进行换
        int num = 1;
        //设置上下左右边界
        int left = 0, high = 0, right = n - 1, low = n - 1;
        while(true){
            for(int i = left; i &lt;= right; i++) matrix[high][i] = num++;
            if(++high &gt; low)  break;

            for(int j = high; j &lt;= low; j++) matrix[j][right] = num++;
            if(--right &lt; left) break;

            for(int i = right; i &gt;= left; i--) matrix[low][i] = num++;
            if(--low &lt; high) break;

            for(int j = low; j &gt;= high; j--) matrix[j][left] = num++;;
            if(++left &gt; right) break;
        }
        return matrix;
    }
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const c=t(a,[["render",r]]);export{d as __pageData,c as default};
