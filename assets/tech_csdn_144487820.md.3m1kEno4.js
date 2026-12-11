import{_ as a,o as n,c as e,a2 as o}from"./chunks/framework.DZ4hGonn.js";const m=JSON.parse('{"title":"Java Stream 流的使用","description":"","frontmatter":{"title":"Java Stream 流的使用","customTag":"tech>Java集合","source":"https://blog.csdn.net/m0_46335449/article/details/144487820","date":"2024-12-15 15:46:41"},"headers":[],"relativePath":"tech/csdn/144487820.md","filePath":"tech/csdn/144487820.md","lastUpdated":1797005230000}'),i={name:"tech/csdn/144487820.md"};function r(s,t,l,g,c,d){return n(),e("div",null,[...t[0]||(t[0]=[o(`<h1 id="java-stream-流的使用" tabindex="-1">Java Stream 流的使用 <a class="header-anchor" href="#java-stream-流的使用" aria-label="Permalink to &quot;Java Stream 流的使用&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/144487820" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="Java_Stream__0"></a>Java Stream 流的使用</h2><blockquote><p>在实际生产中，几乎很少使用for循环的结构进行操作，Java 8 提供的Stream可以大大提高程序员的生产力，由于自己之前对于Stream 流使用的并不是很熟练，所以在这里进行简单的总结归纳。</p><p>最后熟练的使用Stream流，不仅仅是对基础的熟悉，还是需要对于业务的一些理解需要比较深刻。</p></blockquote><h3><a id="t1"></a><a id="Stream__6"></a>一、Stream 流的介绍</h3><p>Stream流是类似于SQL语句，可以通过一种比较直观的方式对java的集合进行运算。</p><p>Stream 流，就是将要处理的元素看作是一种流，这个流在管道中运输，我们可以在管道中对管道中的节点进行处理，比如 <strong>筛选、排序、聚合</strong> 等等。</p><p>可以通过以下图，了解流的使用：</p><pre><code class="language-java">+--------------------+       +------+   +------+   +---+   +-------+
| stream of elements +-----&gt; |filter+-&gt; |sorted+-&gt; |map+-&gt; |collect|
+--------------------+       +------+   +------+   +---+   +-------+
</code></pre><p>Stream流有以下特点：</p><ul><li>元素是特定类型的对象，形成一个队列。Java的Stream流不会存储元素，而是按需计算。</li><li>Stream数据流的来源，可以是集合、数组，I/O，产生器等等。</li><li>聚合操作包括filter， map， reduce， find， match， sorted等等。</li></ul><h4><a id="t2"></a><a id="_26"></a>生成流</h4><ul><li>stream() 为集合创建<strong>串行流</strong>；目前基本都是串行流</li><li>parallelStream() 为集合创建<strong>并行流</strong>；</li></ul><h3><a id="t3"></a><a id="_31"></a>二、使用方式介绍</h3><h4><a id="t4"></a><a id="forEach_33"></a>forEach</h4><p>forEach可以迭代流中的每个元素。</p><pre><code class="language-java">Random random = new Random();
random.ints().limit(10).forEach(System.out::println);
</code></pre><h4><a id="t5"></a><a id="map_44"></a>map</h4><p>map用于映射每个元素对应的结果。</p><pre><code class="language-java">List&lt;Integer&gt; numbers = Arrays.asList(3, 2, 2, 3, 7, 3, 5);
// 获取对应的平方数
List&lt;Integer&gt; squaresList = numbers.stream().map( i -&gt; i*i).distinct().collect(Collectors.toList());
</code></pre><h4><a id="t6"></a><a id="filter_56"></a>filter</h4><p>filter可以设置过滤条件。</p><pre><code class="language-java">List&lt;String&gt;strings = Arrays.asList(&quot;abc&quot;, &quot;&quot;, &quot;bc&quot;, &quot;efg&quot;, &quot;abcd&quot;,&quot;&quot;, &quot;jkl&quot;);
// 获取空字符串的数量
long count = strings.stream().filter(string -&gt; string.isEmpty()).count();
</code></pre><h4><a id="t7"></a><a id="limit_68"></a>limit</h4><p>limit可以用于获取指定数量的流。</p><pre><code class="language-java">Random random = new Random();
random.ints().limit(10).forEach(System.out::println);
</code></pre><h4><a id="t8"></a><a id="sorted_79"></a>sorted</h4><p>sorted可以对流里面的对象进行排序</p><pre><code class="language-java">Random random = new Random();
random.ints().limit(10).sorted((x,y) -&gt; x.getWeight() - y.getWeight()).forEach(System.out::println);
</code></pre><h4><a id="t9"></a><a id="Collectors_90"></a>Collectors</h4><p>Collectors实现了很多归约操作，可以将流对象转换成集合，hash表（Map）、set、List等等</p><pre><code class="language-java">List&lt;String&gt;strings = Arrays.asList(&quot;abc&quot;, &quot;&quot;, &quot;bc&quot;, &quot;efg&quot;, &quot;abcd&quot;,&quot;&quot;, &quot;jkl&quot;);
List&lt;String&gt; filtered = strings.stream().filter(string -&gt; !string.isEmpty()).collect(Collectors.toList());
 
System.out.println(&quot;筛选列表: &quot; + filtered);
String mergedString = strings.stream().filter(string -&gt; !string.isEmpty()).collect(Collectors.joining(&quot;, &quot;));
System.out.println(&quot;合并字符串: &quot; + mergedString);
</code></pre><h3><a id="t10"></a><a id="_105"></a>三、实战举例</h3><h4><a id="t11"></a><a id="1__107"></a>1. 创建实体类</h4><pre><code class="language-java">public class Organization {
    /**
     * 自增主键
     */
    private Long id;

    /**
     * 组织id
     */
    private Long orgId;

    /**
     * 组织名称
     */
    private String orgName;

    /**
     * 组织简称
     */
    private String simpleName;

    /**
     * 组织标签
     */
    private String labels;

    /**
     * 组织行业
     */
    private String industry;

    /**
     * 状态，1为删除，0为正常
     */
    private Integer status;

    /**
     * 创建时间
     */
    private Long createTime;

    /**
     * 更新时间
     */
    private Long updateTime;
}

</code></pre><h4><a id="t12"></a><a id="2__161"></a>2. 创建流</h4><p>Stream流有两种类型，串行流，大部分基本都是串行流，小部分是并行流。</p><pre><code class="language-java">List&lt;Organization&gt; organizationList = new ArrayList&lt;&gt;();
//1. 创建一个串行stream对象
Stream&lt;Organization&gt; stream = organizationList.stream();
//2. 创建一个并行stream对象
Stream&lt;Organization&gt; parallelStream = organizationList.parallelStream();
</code></pre><h4><a id="t13"></a><a id="3_filter_175"></a>3. filter</h4><p>filter 主要是做筛选, filter括号里面结果满足返回true 不满足返回false，返回结果为return true筛选后的结果</p><pre><code class="language-java">//filter 过滤
organizationList = organizationList.stream().filter(organization -&gt; organization.getId() &gt; 5).collect(Collectors.toList());

//以下是等价的：
organizationList = organizationList.stream().filter(organization -&gt; {
            if (organization.getId() &gt; 5) {
                return true;
            } else {
                return false;
            }
        }).collect(Collectors.toList());
</code></pre><h4><a id="t14"></a><a id="4_forEach_197"></a>4. forEach</h4><p>forEach主要用来遍历</p><pre><code class="language-java">//forEach 遍历
organizationList.stream().forEach(System.out::println);
</code></pre><h4><a id="t15"></a><a id="5_map_210"></a>5. map</h4><p>map可以对里面的对象进行操作，设置元素值，也可以获取对象里面的特定属性，转换为一个集合。</p><h5><a id="1_214"></a>（1）获取自己想要的值</h5><pre><code class="language-java">//获取industry属性，并将其转换为list
List&lt;String&gt; industryList = organizationList.stream()
                .map(organization -&gt; organization.getIndustry())
                .collect(Collectors.toList());
        industryList.stream().forEach(System.out::println);
</code></pre><h5><a id="2__224"></a>（2） 设置里面的元素的属性</h5><pre><code class="language-java">// 将orgName属性设置为New Name + id
organizationList = organizationList.stream().map(organization -&gt; {
            organization.setOrgName(&quot;New Name &quot; + organization.getId());
            return organization;
        }).collect(Collectors.toList());
</code></pre><h4><a id="t16"></a><a id="6controller_238"></a>6.controller</h4><p><strong>特别重要的</strong>，需要掌握的一点。可以将流对象转化为各种形式，比如map， list， set等等。</p><pre><code class="language-java">//collect 将流转换为其他形式，如list、set、map等
Map&lt;Long, Organization&gt; organizationMap = organizationList.stream()
        .collect(Collectors.toMap(Organization::getId, organization -&gt; organization));

// map中key重复用这个加(oldValue, newValue) -&gt; oldValue 的方法,保留旧的值
organizationMap = organizationList.stream()
        .collect(Collectors.toMap(Organization::getId, organization -&gt; organization, (oldValue, newValue) -&gt; oldValue));

// 将流转换为list
List&lt;Long&gt; idList = organizationList.stream().map(Organization::getId).collect(Collectors.toList());

// 将流转换为set
Set&lt;Long&gt; idSet = organizationList.stream().map(Organization::getId).collect(Collectors.toSet());
</code></pre><h4><a id="t17"></a><a id="7sorted_262"></a>7.sorted</h4><p>可以对流中的元素进行排序。可以正序，逆序。</p><pre><code class="language-java">//sorted 对流中的元素进行排序
organizationList = organizationList.stream().sorted((o1, o2) -&gt; {
    if (o1.getId() &gt; o2.getId()) {
        return 1;
    } else {
        return -1;
    }
}).collect(Collectors.toList());
//根据Id进行增序排序
organizationList.stream().sorted((o1, o2) -&gt; (int)(o1.getId() - o2.getId())).collect(Collectors.toList());
//根据Id进行降序排序
organizationList.stream().sorted((o1, o2) -&gt; (int)(o2.getId() - o1.getId())).collect(Collectors.toList());
</code></pre><h4><a id="t18"></a><a id="8_count_285"></a>8. count</h4><p>count可以获取到数量，进行计数</p><pre><code class="language-java">//统计流中的元素数量
long count = organizationList.stream().count();
</code></pre><h4><a id="t19"></a><a id="9limit_298"></a>9.limit</h4><p>limit可以限制在stream流中获取的个数</p><pre><code class="language-java">//最多获取到前五个数据
organizationList = organizationList.stream().limit(5).collect(Collectors.toList());
</code></pre><h4><a id="t20"></a><a id="10skip_311"></a>10.skip</h4><p>skip可以跳过数据的个数</p><pre><code class="language-java">//跳过第1个元素
organizationList = organizationList.stream().skip(1).collect(Collectors.toList());
</code></pre><h3><a id="t21"></a><a id="_324"></a>四、组合复杂运算</h3><pre><code class="language-java">//1.根据orgId进行分组，分组之后，再将他所属的Id组合起来，将其转换为&lt;Map&lt;Long, List&lt;Long&gt;&gt;形式
Map&lt;Long, List&lt;Long&gt;&gt; getUserList = organizationList.stream()
                .collect(Collectors.groupingBy(
                        Organization::getOrgId,
                        Collectors.mapping(
                                Organization::getId,
                                Collectors.toList()
                        )
                ));

//2.
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const u=a(i,[["render",r]]);export{m as __pageData,u as default};
