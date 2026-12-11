import{_ as n,o as t,c as a,a2 as o}from"./chunks/framework.DZ4hGonn.js";const g=JSON.parse('{"title":"HASH以及leetcode刷题","description":"","frontmatter":{"title":"HASH以及leetcode刷题","customTag":"tech>数据结构和算法","source":"https://blog.csdn.net/m0_46335449/article/details/134888517","date":"2023-12-08 22:39:05"},"headers":[],"relativePath":"tech/csdn/134888517.md","filePath":"tech/csdn/134888517.md","lastUpdated":1797005230000}'),s={name:"tech/csdn/134888517.md"};function r(i,e,c,d,l,p){return t(),a("div",null,[...e[0]||(e[0]=[o(`<h1 id="hash以及leetcode刷题" tabindex="-1">HASH以及leetcode刷题 <a class="header-anchor" href="#hash以及leetcode刷题" aria-label="Permalink to &quot;HASH以及leetcode刷题&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/134888517" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="HASHleetcode_0"></a>HASH以及leetcode刷题</h2><h3><a id="t1"></a><a id="HASH_2"></a>HASH表知识点总结</h3><p>简单一句话说，就是键值对的映射。大部分都已经接触过了，这里主要就是对java的HASH，怎么申请进行一个总结。HASH表可以实现判断一个元素是否出现过，如果这个元素没有出现过，便将这个元素插入到HASH表中，方便下次的查询。</p><p><strong>目前实现HASH表有三种方式：</strong></p><ol><li>数组</li><li>hashmap</li><li>hashset（不允许重复元素的插入）</li></ol><p>数组整体实现相对比较简单，这里对hashmap和hashset进行一个介绍</p><h4><a id="t2"></a><a id="HashMap_14"></a>HashMap使用方法</h4><ol><li><p>HashMap定义:可以指定键（Key）和值（Value）的类型。</p> <pre><code class="language-java">HashMap&lt;KeyType, ValueType&gt; hashMap = new HashMap&lt;&gt;();
HashMap&lt;Integer, Integer&gt; map = new HashMap&lt;Integer,Integer&gt;();
</code></pre></li><li><p>添加元素：使用<code>put()</code>方法向哈希表中添加键值对。</p> <pre><code class="language-java">map.put(2,1);
</code></pre></li><li><p>获取元素：使用<code>get()</code>方法通过键获取对应的值。</p> <pre><code class="language-java">int value =  map.get(2);
</code></pre></li><li><p>删除元素：使用<code>remove()</code>方法通过键删除对应的键值对。</p> <pre><code>map.remove(2);
</code></pre></li><li><p>判断键是否存在：使用<code>containsKey()</code>方法检查某个键是否存在于哈希表中。</p> <pre><code>map.containsKey(2);
</code></pre></li><li><p>获取哈希表大小：使用<code>size()</code>方法获取哈希表中键值对的数量。</p> <pre><code>int n = map.size();
</code></pre></li><li><p>判断是否为空：使用<code>isEmpty()</code>方法检查<code>hashmap</code>是否为空。</p> <pre><code>map.isEmpty();
</code></pre></li><li><p>清空<code>hashmap</code>表：使用<code>clear()</code>方法清空<code>hashmap</code></p> <pre><code class="language-java">set.clear();
</code></pre></li></ol><h4><a id="t3"></a><a id="HashSet_67"></a>HashSet使用方法</h4><ol><li><p><code>HashSet</code>定义:可以指定键<code>（Key）</code>类型，没有值.使用<code>HashSet</code>类创建一个<code>HashSet</code>，用于存储特定类型的元素。<strong>用于存储不重复元素的集合。</strong></p> <pre><code class="language-java">HashSet&lt;ElementType&gt; hashSet = new HashSet&lt;&gt;();
HashSet&lt;Integer&gt; set = new HashSet&lt;Integer&gt;();
</code></pre></li><li><p>添加元素：使用<code>add()</code>方法添加指定元素</p> <pre><code class="language-java">set.add(4);
</code></pre></li><li><p>删除元素：使用<code>remove()</code>方法删除元素</p> <pre><code>set.remove(4);
</code></pre></li><li><p>判断元素是否存在：使用<code>contains()</code>方法检查元素是否存在</p> <pre><code>set.contains(4);
</code></pre></li><li><p>获取<code>set</code>表大小：使用<code>size()</code>方法获取哈希表中的数量。</p> <pre><code>int n = set.size();
</code></pre></li><li><p>判断是否为空：使用<code>isEmpty()</code>方法检查<code>hashset</code>是否为空。</p> <pre><code>map.isEmpty();
</code></pre></li><li><p>清空<code>set</code>表：使用<code>clear()</code>方法清空<code>hashset</code></p> <pre><code class="language-java">set.clear();
</code></pre></li></ol><h3><a id="t4"></a><a id="_114"></a>刷题</h3><h4><a id="t5"></a><a id="_116"></a>有效的字母异位词</h4><h5><a id="_118"></a>题目：</h5><p><a href="https://leetcode.cn/problems/valid-anagram/description/">力扣题目链接</a></p><p>给定两个字符串 <code>*s*</code> 和 <code>*t*</code> ，编写一个函数来判断 <code>*t*</code> 是否是 <code>*s*</code> 的字母异位词。</p><p>**注意：**若 <code>*s*</code> 和 <code>*t*</code> 中每个字符出现的次数都相同，则称 <code>*s*</code> 和 <code>*t*</code> 互为字母异位词。</p><p><strong>示例 1:</strong></p><pre><code>输入: s = &quot;anagram&quot;, t = &quot;nagaram&quot;
输出: true
</code></pre><p><strong>示例 2:</strong></p><pre><code>输入: s = &quot;rat&quot;, t = &quot;car&quot;
输出: false
</code></pre><p><strong>提示:</strong></p><ul><li><code>1 &lt;= s.length, t.length &lt;= 5 * 104</code></li><li><code>s</code> 和 <code>t</code> 仅包含小写字母</li></ul><h5><a id="_145"></a>思路：</h5><ul><li>由于字符串中只包含小写字符，所以可以直接通过<code>int</code>数组来模拟<code>hash</code>表的实现</li><li>具体实现，先将字符串类型转换为字符数组类型，然后遍历两个数组，一<strong>个数组从正向统计每个字符出现的次数，另一个数组从反向统计字符出现的次数。最后面，再遍历一次数组，判断是否出现不为0的符号，如果出现，说明不符合条件。</strong></li></ul><h5><a id="_150"></a>代码：</h5><pre><code class="language-java">class Solution {
    public boolean isAnagram(String s, String t) {
        //转为字符数组
        char[] sstr = s.toCharArray();
        char[] tstr = t.toCharArray();
        int slen = sstr.length;
        int tlen = tstr.length;

        //长度不同，不符合条件
        if(slen != tlen) return false;
        int hash[] = new int[26];

        //正向和反向统计出现的次数
        for(int i = 0; i &lt; slen; i++){
            hash[sstr[i]-&#39;a&#39;]++;
            hash[tstr[i]-&#39;a&#39;]--;
        }

        //hash表判断
        for(int i = 0; i &lt; 26; i++){
            if(hash[i] != 0) return false;
        }
        return true;
    }
}
</code></pre><h4><a id="t6"></a><a id="_182"></a>两个数组的交集</h4><h5><a id="_184"></a>题目：</h5><p><a href="https://leetcode.cn/problems/intersection-of-two-arrays/description/">力扣题目链接</a></p><ul><li><p>给定两个数组 <code>nums1</code> 和 <code>nums2</code> ，返回 <em>它们的交集</em> 。输出结果中的每个元素一定是 <strong>唯一</strong> 的。我们可以 <strong>不考虑输出结果的顺序</strong> 。</p> <p><strong>示例 1：</strong></p> <pre><code>输入：nums1 = [1,2,2,1], nums2 = [2,2]
输出：[2]
</code></pre><p><strong>示例 2：</strong></p> <pre><code class="language-java">输入：nums1 = [4,9,5], nums2 = [9,4,9,8,4]
输出：[9,4]
解释：[4,9] 也是可通过的
</code></pre></li></ul><h5><a id="_205"></a>思路：</h5><ul><li>首先先将一个数组放到<code>HashSet</code>当中，因为<code>set</code>有自助去重功能，可以利用一下这个作用，然后遍历第二个数组，如果第二个数组里面的元素，出现在了<code>HashSet</code>当中，便可以加到另外一个<code>HashSet</code>当中。然后将新的<code>HashSet</code>转为数组即可。</li><li><strong><code>HashSet</code>有自助去重功能。</strong></li></ul><pre><code class="language-java">class Solution {
    public int[] intersection(int[] nums1, int[] nums2) {
        //两个数组的交集
        Set&lt;Integer&gt; array = new HashSet&lt;Integer&gt;();
        Set&lt;Integer&gt; set = new HashSet&lt;Integer&gt;();

        //先将一个加入到hashset当中
        for(int x : nums1){
                set.add(x);
        }
        //判断另外一个
        for(int x : nums2){
            if(set.contains(x)){
                array.add(x);
            }
        }
        //转换为数组
        int n = array.size();
        int ans[] = new int[n];
        int index = 0;
        for(int x : array){
            ans[index++] = x;
        }
        return ans;
        // return array.stream().mapToInt(Integer::intValue).toArray();
    }
}
</code></pre><h4><a id="t7"></a><a id="_242"></a>快乐数</h4><h5><a id="_244"></a>题目：</h5><p><a href="https://leetcode.cn/problems/happy-number/">力扣题目链接</a></p><p>编写一个算法来判断一个数 <code>n</code> 是不是快乐数。</p><p><strong>「快乐数」</strong> 定义为：</p><ul><li>对于一个正整数，每一次将该数替换为它每个位置上的数字的平方和。</li><li>然后重复这个过程直到这个数变为 1，也可能是 <strong>无限循环</strong> 但始终变不到 1。</li><li>如果这个过程 <strong>结果为</strong> 1，那么这个数就是快乐数。</li></ul><p>如果 <code>n</code> 是 <em>快乐数</em> 就返回 <code>true</code> ；不是，则返回 <code>false</code> 。</p><p><strong>示例 1：</strong></p><pre><code>输入：n = 19
输出：true
解释：
12 + 92 = 82
82 + 22 = 68
62 + 82 = 100
12 + 02 + 02 = 1
</code></pre><p><strong>示例 2：</strong></p><pre><code>输入：n = 2
输出：false
</code></pre><h5><a id="_279"></a>思路：</h5><ul><li>首先，自己进行手动推导会发现，快乐数并不会一直增大，只会出现两种可能： <ul><li>不断循环出现之前出现过的数字</li><li>各位数字之和为1</li></ul></li><li>编写求各位数字之和的函数，然后利用hash表或者快慢指针进行寻找。 <ul><li>出现1，返回<code>true</code>，出现循环返回<code>false</code></li></ul></li></ul><pre><code class="language-java">class Solution {
    public int nextNum(int n){
        int next = 0;
        //求取n各个位置上的数，然后求平方
        while(n &gt; 0){
            int temp = n % 10;
            next += temp*temp;
            n /= 10;
        }
        return next;
    }

    public boolean isHappy(int n) {
        //注意，n要么一直被循环，要么就是为1，不会一直变大
        //方法一：Hash表
        //每次替换成数字的平方和
    //    HashSet&lt;Integer&gt; set = new HashSet&lt;Integer&gt;();
    //    while(true){
    //        if(n == 1) return true;
    //        if(!set.contains(n)){
    //            set.add(n);
    //        }
    //        else return false;
    //        n = nextNum(n);
    //    }
       //方法二：快慢指针
       int slow = n;
       int fast = n;
       while(true){
           slow = nextNum(slow);
           fast = nextNum(fast);
           fast = nextNum(fast);
           if(slow == 1 || fast == 1) return true;
           if(slow == fast) return false;
       }
    //    return true;
    }
}
</code></pre><h4><a id="t8"></a><a id="_330"></a>赎金信</h4><h5><a id="_332"></a>题目：</h5><p><a href="https://leetcode.cn/problems/ransom-note/description/">力扣题目链接</a></p><p>给你两个字符串：<code>ransomNote</code> 和 <code>magazine</code> ，判断 <code>ransomNote</code> 能不能由 <code>magazine</code> 里面的字符构成。</p><p>如果可以，返回 <code>true</code> ；否则返回 <code>false</code> 。</p><p><code>magazine</code> 中的每个字符只能在 <code>ransomNote</code> 中使用一次。</p><p><strong>示例 1：</strong></p><pre><code>输入：ransomNote = &quot;a&quot;, magazine = &quot;b&quot;
输出：false
</code></pre><p><strong>示例 2：</strong></p><pre><code>输入：ransomNote = &quot;aa&quot;, magazine = &quot;ab&quot;
输出：false
</code></pre><p><strong>示例 3：</strong></p><pre><code class="language-java">输入：ransomNote = &quot;aa&quot;, magazine = &quot;aab&quot;
输出：true
</code></pre><h5><a id="_367"></a>思路：</h5><ul><li>由于字符串中只包含小写字符，所以可以直接通过<code>int</code>数组来模拟<code>hash</code>表的实现</li><li>具体实现，先将字符串类型转换为字符数组类型，然后遍历两个数组，一<strong>个数组从正向统计每个字符出现的次数，另一个数组从反向统计字符出现的次数。最后面，再遍历一次数组，判断是否数组元素中出现小于0的符号，如果出现，说明不符合条件。</strong></li></ul><pre><code class="language-java">class Solution {
    public boolean canConstruct(String ransomNote, String magazine) {
        int nums[] = new int[26];
        char mag[] = magazine.toCharArray();
        char ransom[] = ransomNote.toCharArray();

        for(char x : mag){
            nums[x-&#39;a&#39;]++;
        }
        for(char x : ransom){
            nums[x-&#39;a&#39;]--;
            if(nums[x-&#39;a&#39;] &lt; 0) return false;
        }
        return true;
    }
}
</code></pre><h3><a id="t9"></a><a id="_391"></a></h3><h4><a id="t10"></a><a id="_393"></a>两数之和</h4><h5><a id="_395"></a>题目：</h5><p><a href="https://leetcode.cn/problems/two-sum/">力扣题目链接</a></p><p>给定一个整数数组 <code>nums</code> 和一个整数目标值 <code>target</code>，请你在该数组中找出 <strong>和为目标值</strong> <em><code>target</code></em> 的那 <strong>两个</strong> 整数，并返回它们的数组下标。</p><p>你可以假设每种输入只会对应一个答案。但是，数组中同一个元素在答案里不能重复出现。</p><p>你可以按任意顺序返回答案。</p><p><strong>示例 1：</strong></p><pre><code>输入：nums = [2,7,11,15], target = 9
输出：[0,1]
解释：因为 nums[0] + nums[1] == 9 ，返回 [0, 1] 。
</code></pre><p><strong>示例 2：</strong></p><pre><code>输入：nums = [3,2,4], target = 6
输出：[1,2]
</code></pre><p><strong>示例 3：</strong></p><pre><code>输入：nums = [3,3], target = 6
输出：[0,1]
</code></pre><h5><a id="_431"></a>思路：</h5><ul><li>利用hash表，牺牲空间换时间，遍历数组，如果该元素第一次出现，就放入hash表当中，存入的是<code>target-该元素的值</code></li><li>如果不是第一次出现，判断这个数是否出现在hash表中，如果出现，说明满足条件，返回。</li></ul><pre><code class="language-java">class Solution {
    public int[] twoSum(int[] nums, int target) {
        //hash表的使用刷题
        HashMap&lt;Integer, Integer&gt; map = new HashMap&lt;Integer, Integer&gt;();
        int ans[] = new int[2];
        for(int i = 0; i &lt; nums.length; i++){
            if(map.containsKey(nums[i])){
                return new int[]{i,map.get(nums[i])};
            }
            else{
                map.put(target-nums[i], i);
            }
        }
        return new int[0];
    }
}
</code></pre><h4><a id="t11"></a><a id="_457"></a>三数之和</h4><h5><a id="_459"></a>题目：</h5><p><a href="https://leetcode.cn/problems/3sum/description/">力扣题目链接</a></p><p>给你一个整数数组 <code>nums</code> ，判断是否存在三元组 <code>[nums[i], nums[j], nums[k]]</code> 满足 <code>i != j</code>、<code>i != k</code> 且 <code>j != k</code> ，同时还满足 <code>nums[i] + nums[j] + nums[k] == 0</code> 。请</p><p>你返回所有和为 <code>0</code> 且不重复的三元组。</p><p>**注意：**答案中不可以包含重复的三元组。</p><p><strong>示例 1：</strong></p><pre><code>输入：nums = [-1,0,1,2,-1,-4]
输出：[[-1,-1,2],[-1,0,1]]
解释：
nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0 。
nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0 。
nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0 。
不同的三元组是 [-1,0,1] 和 [-1,-1,2] 。
注意，输出的顺序和三元组的顺序并不重要。
</code></pre><p><strong>示例 2：</strong></p><pre><code>输入：nums = [0,1,1]
输出：[]
解释：唯一可能的三元组和不为 0 。
</code></pre><p><strong>示例 3：</strong></p><pre><code class="language-java">输入：nums = [0,0,0]
输出：[[0,0,0]]
解释：唯一可能的三元组和为 0 。
</code></pre><h5><a id="_500"></a>思路：</h5><ul><li>排序+双指针</li><li>首先对数组进行排序，排序后固定一个数 <code>nums[i]</code>，再使用左右指针指向nums[i]后面的两端，数字分别为 <code>nums[j]</code>和 <code>nums[k]</code>，计算三个数的和 sum 判断是否满足为 0，满足则添加进结果</li><li><strong>（重点）如果保证加入到结果数组里面的元素不重复：</strong><ul><li>如果 <code>nums[i] == nums[i−1]</code>，则说明该数字重复，会导致结果重复，所以应该跳过</li><li>如果 <code>nums[j] == nums[j-1]</code>，则说明该数字重复，会导致结果重复，所以应该跳过</li><li><strong>不找k吗？因为只要有一个<code>k</code>满足之后，就会加入到结果中，后面就不会继续遍历<code>k--</code>了</strong>。</li></ul></li><li><strong>注意可变长的二维数组的定义</strong></li></ul><pre><code class="language-java">class Solution {
    public List&lt;List&lt;Integer&gt;&gt; threeSum(int[] nums) {
        // 排序+双指针
        Arrays.sort(nums);
        int n = nums.length;
        List&lt;List&lt;Integer&gt;&gt; ans = new ArrayList&lt;List&lt;Integer&gt;&gt;();
        for(int i = 0; i &lt;  n; i++){

            //保证i不重复
            if( i &gt; 0 &amp;&amp; nums[i] == nums[i-1]) continue;

            //目标值
            int target = nums[i];

            //遍历j
            for(int j = i+1; j &lt; n; j++){
                //保证j不重复
                if( j &gt; i+1 &amp;&amp; nums[j] == nums[j-1]) continue;
                
                //遍历k
                int k = n - 1;
                while(k &gt; j &amp;&amp; nums[k] + nums[j] + target &gt; 0) k--;

                if(k == j) break;       //没有找到

                if(nums[k] + nums[j] + target == 0){
                    List&lt;Integer&gt; sum = new ArrayList&lt;Integer&gt;();
                    sum.add(nums[i]);
                    sum.add(nums[j]);
                    sum.add(nums[k]);
                    ans.add(sum);
                }
            }
        }
        return ans;
    }
}
</code></pre><h4><a id="t12"></a><a id="_552"></a>四数之和</h4><h5><a id="_554"></a>题目：</h5><p><a href="https://leetcode.cn/problems/4sum/description/">力扣题目链接</a></p><p>给你一个由 <code>n</code> 个整数组成的数组 <code>nums</code> ，和一个目标值 <code>target</code> 。请你找出并返回满足下述全部条件且<strong>不重复</strong>的四元组 <code>[nums[a], nums[b], nums[c], nums[d]]</code> （若两个四元组元素一一对应，则认为两个四元组重复）：</p><ul><li><code>0 &lt;= a, b, c, d &lt; n</code></li><li><code>a</code>、<code>b</code>、<code>c</code> 和 <code>d</code> <strong>互不相同</strong></li><li><code>nums[a] + nums[b] + nums[c] + nums[d] == target</code></li></ul><p>你可以按 <strong>任意顺序</strong> 返回答案 。</p><p><strong>示例 1：</strong></p><pre><code>输入：nums = [1,0,-1,0,-2,2], target = 0
输出：[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]
</code></pre><p><strong>示例 2：</strong></p><pre><code class="language-java">输入：nums = [2,2,2,2,2], target = 8
输出：[[2,2,2,2]]
</code></pre><h5><a id="_584"></a>思路：</h5><ul><li><p>排序+双指针，思路与三数之和类似。</p></li><li><p>首先对数组进行排序，排序后固定两个个数 <code>nums[i]</code>和<code>nums[j]</code>，再使用左右指针指向后面的两端，数字分别为 <code>nums[left]</code>和 <code>nums[right]</code>，计算四个数的和 sum 判断是否满足为 0，满足则添加进结果</p></li><li><p><strong>（重点）如果保证加入到结果数组里面的元素不重复：</strong></p><ul><li>如果 <code>nums[i] == nums[i−1]</code>，则说明该数字重复，会导致结果重复，所以应该跳过</li><li>如果 <code>nums[j] == nums[j-1]</code>，则说明该数字重复，会导致结果重复，所以应该跳过</li><li>如果<code>nums[left] == nums[left+1]</code>，则说明该数字重复，会导致结果重复，所以应该跳过</li><li>如果<code>nums[right] == nums[right-1]</code>，则说明该数字重复，会导致结果重复，所以应该跳过</li></ul></li><li><p><strong>剪枝</strong>：</p><ul><li>最小的四个数大于target退出循环</li><li>当前的数，与最后面的三个数小于target，跳出当前循环</li></ul></li></ul><pre><code class="language-java">class Solution {
    public List&lt;List&lt;Integer&gt;&gt; fourSum(int[] nums, int target) {
        //四数之和
        List&lt;List&lt;Integer&gt;&gt; ans = new ArrayList&lt;List&lt;Integer&gt;&gt;();
        Arrays.sort(nums);
        int n = nums.length;

        //遍历第一重i
        for(int i = 0; i &lt; n-3; i++){
            //排除重复项
            if(i &gt; 0 &amp;&amp; nums[i] == nums[i-1]) continue;

            //剪枝, 最小的四个数大于target退出循环
            if((long)nums[i] + nums[i+1] + nums[i+2] + nums[i + 3] &gt; target) break;
            //剪枝，当前的数，与最后面的三个数小于target，跳出当前循环
            if((long)nums[i] + nums[n - 3] + nums[n - 2] + nums[n -1] &lt; target) continue;

            //遍历第二重循环
            for(int j = i + 1; j &lt; n-2; j++){
                //排除重复项
                if(j &gt; i+1 &amp;&amp; nums[j] == nums[j-1]) continue;

                //剪枝, 最小的四个数大于target退出循环
                if((long)nums[i] + nums[j] + nums[j+1] + nums[j+2] &gt; target) break;
                //剪枝，当前的数，与最后面的两个数小于target，跳出当前循环
                if((long)nums[i] + nums[j] + nums[n - 2] + nums[n -1] &lt; target) continue;

                //双指针遍历第三个和第四个数
                int left = j + 1, right = n - 1;
                while(left &lt; right){
                    long sum = (long)(nums[i] + nums[j] + nums[left] + nums[right]);
                    //等于目标值，加入ans中
                    if( sum == target){
                        List&lt;Integer&gt; list = new ArrayList&lt;Integer&gt;();
                        list.add(nums[i]);
                        list.add(nums[j]);
                        list.add(nums[left]);
                        list.add(nums[right]);
                        ans.add(list);

                        //排除重复项
                        while(left &lt; right &amp;&amp; nums[left] == nums[left+1]) left++;
                        while(left &lt; right &amp;&amp; nums[right] == nums[right-1]) right--;
                        left++;
                        right--;
                    }
                    //继续往下找
                    else if(sum &lt; target) left++;
                    else right--;
                }
            }
        }
        return ans;
    }
}
</code></pre><h3><a id="t13"></a><a id="_662"></a></h3></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const m=n(s,[["render",r]]);export{g as __pageData,m as default};
