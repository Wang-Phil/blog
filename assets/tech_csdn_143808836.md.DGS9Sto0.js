import{_ as t,o as n,c as a,a2 as o}from"./chunks/framework.DZ4hGonn.js";const u=JSON.parse('{"title":"LeetCode Hot 100 题解[java版本，冲大厂]","description":"","frontmatter":{"title":"LeetCode Hot 100 题解[java版本，冲大厂]","customTag":"tech>数据结构和算法","source":"https://blog.csdn.net/m0_46335449/article/details/143808836","date":"2024-11-17 23:23:04"},"headers":[],"relativePath":"tech/csdn/143808836.md","filePath":"tech/csdn/143808836.md","lastUpdated":1797005230000}'),s={name:"tech/csdn/143808836.md"};function i(p,e,c,r,d,h){return n(),a("div",null,[...e[0]||(e[0]=[o(`<h1 id="leetcode-hot-100-题解-java版本-冲大厂" tabindex="-1">LeetCode Hot 100 题解[java版本，冲大厂] <a class="header-anchor" href="#leetcode-hot-100-题解-java版本-冲大厂" aria-label="Permalink to &quot;LeetCode Hot 100 题解[java版本，冲大厂]&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/143808836" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="LeetCode_Hot_100_java_0"></a><code>LeetCode</code> Hot 100 题解[<code>java</code>版本，冲大厂]</h2><h3 id="seo-anchor-143808836-1"><a id="1_httpsleetcodecnproblemstwosumenvTypestudyplanv2envIdtop100liked_2"></a>1. <a href="https://leetcode.cn/problems/two-sum/?envType=study-plan-v2&amp;envId=top-100-liked">两数之和</a></h3><h4 id="seo-anchor-143808836-2"><a id="_4"></a>题目描述</h4><blockquote><p>给定一个整数数组 <code>nums</code> 和一个整数目标值 <code>target</code>，请你在该数组中找出 <strong>和为目标值</strong> <em><code>target</code></em> 的那 <strong>两个</strong> 整数，并返回它们的数组下标。</p><p>你可以假设每种输入只会对应一个答案，并且你不能使用两次相同的元素。</p><p>你可以按任意顺序返回答案。</p></blockquote><h4 id="seo-anchor-143808836-3"><a id="_14"></a>思路：</h4><blockquote><p>使用<code>HashMap</code>构建哈希表，然后需要注意一下里面的键值对。</p><p>每遍历一个元素，看看 <code>hashMap</code> 中是否存在满足要求的目标数字。</p><p>注意查询的时候，查询的是<code>target - nums[i]</code></p><p>时间复杂度为O(n),空间复杂度也为O（n)</p></blockquote><h4 id="seo-anchor-143808836-4"><a id="_26"></a>代码：</h4><pre><code class="language-java">class Solution {
    public int[] twoSum(int[] nums, int target) {
        //哈希表思路
        HashMap&lt;Integer, Integer&gt; map = new HashMap&lt;&gt;();
        int n = nums.length;
        for(int i = 0; i &lt; n; i++){
            if(map.containsKey(target - nums[i])){
                return new int[]{map.get(target - nums[i]), i};
            }else{
                map.put(nums[i], i);
            }
        }
        return new int[]{};
    }
}
</code></pre><h3 id="seo-anchor-143808836-5"><a id="2_httpsleetcodecnproblemsgroupanagramsdescriptionenvTypestudyplanv2envIdtop100liked_48"></a>2. <a href="https://leetcode.cn/problems/group-anagrams/description/?envType=study-plan-v2&amp;envId=top-100-liked">字母异位词分组</a></h3><h4><a id="_50"></a>题目描述</h4><blockquote><p>给你一个字符串数组，请你将 <strong>字母异位词</strong> 组合在一起。可以按任意顺序返回结果列表。</p><p><strong>字母异位词</strong> 是由重新排列源单词的所有字母得到的一个新单词。</p></blockquote><h4><a id="_56"></a>思路：</h4><blockquote><p>属于hash表的题目，只不过需要注意一下，传入hash里面的键值对的形式。</p><p>传入的键是排序好的字符；传入的值是没有排序的字符的list表</p><p>每次遍历字符串数组得到的字符串，先对其进行排序，排序之后，在将其插入hash表中</p><p>注意hash表中一个比较好的用法就是<code>getOrDefault</code>，如果没有，我们就new一个新的<code>ArrayList</code></p><p>最后面，hash的值就是我们要返回的数据，可以直接使用<code>values()</code>方法获取到<code>hash</code>表当中的值</p></blockquote><h4><a id="_70"></a>代码：</h4><pre><code class="language-java">class Solution {
    public List&lt;List&lt;String&gt;&gt; groupAnagrams(String[] strs) {
        //对每个字符串进行排序,排序完之后，加入hash表
        HashMap&lt;String, ArrayList&lt;String&gt;&gt; map = new HashMap&lt;&gt;();
        for(String str : strs){
            char ch[] = str.toCharArray();      //先转化为字符数组，方便排序
            Arrays.sort(ch);                    //排序
            String compare = new String(ch);    //再转化为string，方便hash表比较
            ArrayList&lt;String&gt; list = map.getOrDefault(compare, new ArrayList&lt;String&gt;());
            list.add(str);
            map.put(compare, list);             //将新的list插入hash表
        }
        return new ArrayList&lt;&gt;(map.values());   //将hash表的值作为返回值，返回
    }
}
</code></pre><h3 id="seo-anchor-143808836-9"><a id="3_httpsleetcodecnproblemslongestconsecutivesequencedescriptionenvTypestudyplanv2envIdtop100liked_89"></a>3. <a href="https://leetcode.cn/problems/longest-consecutive-sequence/description/?envType=study-plan-v2&amp;envId=top-100-liked">最长连续序列</a></h3><h4><a id="_91"></a>题目描述</h4><blockquote><p>给定一个未排序的整数数组 <code>nums</code> ，找出数字连续的最长序列（不要求序列元素在原数组中连续）的长度。</p><p>请你设计并实现时间复杂度为 <code>O(n)</code> 的算法解决此问题。</p></blockquote><h4><a id="_97"></a>思路：</h4><blockquote><p>一开始这里本来想着可以尝试使用数组模拟hash表的实现。</p><p>但是写完之后，发现这个数组里面的元素可能是负数就不好处理。</p><p>然后就使用<code>hashset</code>,但是由于<code>hashset</code>的话，不好判断是不是起点。</p><p>所以这里有一步是比较关键就是<code>set.contains(x-1).</code></p><p>如果这个都不存在，那么说明x就是整个连续序列的起点。</p></blockquote><h4><a id="_111"></a>代码：</h4><pre><code class="language-java">class Solution {
    public int longestConsecutive(int[] nums) {
        //最长连续序列，采用整数数组模拟hash表,有负数怎么处理？不好处理负数，采用hashset，
        //采用hashset怎么按断是起点，看看前一个结点在不在hashset当中，如果前一个结点不在hashset当中，说明就是起点
        HashSet&lt;Integer&gt; set = new HashSet&lt;&gt;();
        //先全部存入hashset当中，然后再遍历hashset
        for(int x : nums){
            set.add(x);
        }
        int ans = 0;                     //返回的最长的连续序列的长度
        for(int x : nums){
            if(!set.contains(x-1)){     //不存在前一个结点，说明是起点
                int len = 0;
                while(set.contains(x)){
                    x++;
                    len++;
                }
                ans = Math.max(ans, len);       //保存更长的长度
            }
        }
        return ans;
    }
}
</code></pre><h3 id="seo-anchor-143808836-13"><a id="4_httpsleetcodecnproblemsmovezeroesdescriptionenvTypestudyplanv2envIdtop100liked_141"></a>4. <a href="https://leetcode.cn/problems/move-zeroes/description/?envType=study-plan-v2&amp;envId=top-100-liked">移动零</a></h3><h4><a id="_143"></a>题目描述</h4><blockquote><p>给定一个数组 <code>nums</code>，编写一个函数将所有 <code>0</code> 移动到数组的末尾，同时保持非零元素的相对顺序。</p><p><strong>请注意</strong> ，必须在不复制数组的情况下原地对数组进行操作。</p></blockquote><h4><a id="_149"></a>思路：</h4><p>双指针解法的话，就是多使用一个变量k来保留变量。</p><p>但是就是有一个问题，后面k之后的怎么变成数字零。</p><p>比较暴力的解法就是，在全部非零数字往前移动了之后，直接再来一个<span class="words-blog hl-git-1">for循环</span>，从k开始遍历，往后的元素全部置为零。</p><p>还有一个就是比较优雅的解法。</p><p>就是采用一个临时变量，先保存这个元素的值，然后再对其进行赋值。</p><h4 id="seo-anchor-143808836-16"><a id="_161"></a>解法一代码：</h4><pre><code class="language-java">class Solution {
    public void moveZeroes(int[] nums) {
        //双指针类型的题目，移动0，需要保持非零元素的相对顺序
        int k = 0;
        //先将非0元素往前移动
        for(int i =0; i &lt; nums.length; i++){
            if(nums[i] != 0){
                nums[k++] = nums[i];
            }
        }
        //然后再对后面的元素进行赋值为0
        for(int i = k; i &lt; nums.length; i++){
            nums[i] = 0;
        }

    }
}
</code></pre><h4 id="seo-anchor-143808836-17"><a id="_185"></a>解法二代码：</h4><pre><code class="language-java">class Solution {
    public void moveZeroes(int[] nums) {
        //双指针类型的题目，移动0，需要保持非零元素的相对顺序
        int k = 0;
        for(int i =0; i &lt; nums.length; i++){
            if(nums[i] != 0){
                int temp = nums[i];     //先保留这个位置的元素的值
                nums[i] = 0;            //直接将这个位置的元素置为0，方便后序不需要再for循环置为0
                nums[k++] = temp;       //这里就利用前面保留的值，进行赋值。
            }
        }
    }
}
</code></pre><h3 id="seo-anchor-143808836-18"><a id="5_httpsleetcodecnproblemscontainerwithmostwaterenvTypestudyplanv2envIdtop100liked_205"></a>5. <a href="https://leetcode.cn/problems/container-with-most-water/?envType=study-plan-v2&amp;envId=top-100-liked">盛最多水的容器</a></h3><h4><a id="_207"></a>题目描述</h4><blockquote><p>给定一个长度为 <code>n</code> 的整数数组 <code>height</code> 。有 <code>n</code> 条垂线，第 <code>i</code> 条线的两个端点是 <code>(i, 0)</code> 和 <code>(i, height[i])</code> 。</p><p>找出其中的两条线，使得它们与 <code>x</code> 轴共同构成的容器可以容纳最多的水。</p><p>返回容器可以储存的最大水量。</p><p>**说明：**你不能倾斜容器。</p></blockquote><h4><a id="_217"></a>思路：</h4><p>这个就是比较典型的左右双指针解法。</p><p>左指针和右指针，看谁的高度更低，就走哪个。</p><p>然后<span class="words-blog hl-git-1">计算</span>容器的高度也是看更低的那个。</p><p>整个代码都比较简单。</p><h4><a id="_227"></a>代码：</h4><pre><code class="language-java">class Solution {
    public int maxArea(int[] height) {
        //双指针解法，左指针和右指针，看哪个比较短，短的先走
        int n = height.length;
        int left = 0,  right  = n - 1;
        int maxWater = 0;
        while(left &lt; right){
            //高度取较低的那个
            int len = height[left] &gt; height[right] ? height[right] : height[left];
            int curWater = len *  (right - left);
            maxWater = Math.max(curWater, maxWater);
            //高度更新较低的那个，这样才能保证下次找到更大的
            if(height[left] &gt; height[right]){
                right--;
            }else{
                left++;
            }
        }
        return maxWater;
    }
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const g=t(s,[["render",i]]);export{u as __pageData,g as default};
