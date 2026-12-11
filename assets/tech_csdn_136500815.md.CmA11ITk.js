import{_ as e,o as n,c as r,a2 as i}from"./chunks/framework.DZ4hGonn.js";const p=JSON.parse('{"title":"java常用类（重点是Arrays类，装箱以及拆箱，String，StringBuffer，StringBuilder等）","description":"","frontmatter":{"title":"java常用类（重点是Arrays类，装箱以及拆箱，String，StringBuffer，StringBuilder等）","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/136500815","date":"2024-03-06 11:25:53"},"headers":[],"relativePath":"tech/csdn/136500815.md","filePath":"tech/csdn/136500815.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/136500815.md"};function o(l,t,d,g,c,s){return n(),r("div",null,[...t[0]||(t[0]=[i(`<h1 id="java常用类-重点是arrays类-装箱以及拆箱-string-stringbuffer-stringbuilder等" tabindex="-1">java常用类（重点是Arrays类，装箱以及拆箱，String，StringBuffer，StringBuilder等） <a class="header-anchor" href="#java常用类-重点是arrays类-装箱以及拆箱-string-stringbuffer-stringbuilder等" aria-label="Permalink to &quot;java常用类（重点是Arrays类，装箱以及拆箱，String，StringBuffer，StringBuilder等）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/136500815" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>常用类</h3><h4><a id="t1"></a><a id="1_wrapper_2"></a>1、包装类 （wrapper）</h4><h5><a id="1_4"></a>（1）基本概念</h5><p>Java的包装类是用来把基本数据类型转换为对象的类。在Java中，基本数据类型是不具备面向对象的特性的，不能直接参与面向对象的操作。为了能够方便地将基本数据类型作为对象来处理，Java提供了对应的包装类。当基本数据类型有了类的特点之后，就可以调用类中的方法</p><p>Java的包装类一共有八个，分别对应八种基本数据类型。</p><div class="table-box"><table><thead><tr><th>基本数据类型</th><th>包装类</th></tr></thead><tbody><tr><td>boolean</td><td>Boolean</td></tr><tr><td>char</td><td>Character</td></tr><tr><td>byte</td><td>Byte</td></tr><tr><td>short</td><td>Short</td></tr><tr><td>int</td><td>Integer</td></tr><tr><td>long</td><td>Long</td></tr><tr><td>float</td><td>Float</td></tr><tr><td>double</td><td>Double</td></tr></tbody></table></div><h5><a id="2_21"></a>（2）装箱和拆箱</h5><ul><li>包装类和基本数据的转换</li><li><code>jdk5</code>之前的手动装箱和拆箱方式，装箱：基本类型-&gt;包装类型；拆箱：包装类型-&gt;基本类型</li><li><code>jdk5</code>以后的自动装箱和拆箱方式</li><li>自动装箱底层调用的事<code>valueOf</code>方法，比如<code>Integer.valueOf(）</code></li></ul><p><strong>举例：</strong></p><pre><code class="language-java">public class Integer01 {
    //演示int &lt; -- &gt; Integer 的装箱和拆箱
    //jdk5前是手动装箱和拆箱
    //手动装箱,int -&gt; Integer
    int n1 = 100;
    Integer integer = new Integer(n1);
    Integer integer1 = Integer.valueOf(n1);
    //手动拆箱 Integer -&gt; int
    int i = integer.intValue();

    //jdk5之后就是可以自动装箱和拆箱，底层还是原来的函数
    int n2 = 200;
    //自动装箱： int -&gt; Integer
    Integer integer2 = n2;  //底层使用的是 Integer.valueOf(n2)方法
    //自动拆箱 Integer -&gt; int
    int n3 = integer2;      //底层使用的是 intValue()方法
}
</code></pre><h5><a id="3String_50"></a>（3）包装类型转换为String的常用方法</h5><pre><code class="language-java">public class WrapperVSString {
    public static void main(String[] args) {
        //包装类型和String类型的相互转换
        //包装类（Integer）-&gt; String
        Integer integer = 100;
        //方式1：
        String str1 = integer + &quot;&quot;;
        //方式2：
        String str2 = integer.toString();
        //方式3：
        String str3 = String.valueOf(integer);

        //String-&gt;Integer
        String string = &quot;12345&quot;;
        Integer integer1 = Integer.parseInt(string);    //使用到了自动装箱
        Integer integer2 = new Integer(string);         //使用构造器
    }
}
</code></pre><h5><a id="4_IntegerCharacter_73"></a>（4） Integer和Character常用方法</h5><pre><code class="language-java">public class WrapperMethod {
    public static void main(String[] args) {
        //Integer和Character类一些常用的方法
        System.out.println(Integer.MAX_VALUE);      //最大值
        System.out.println(Integer.MIN_VALUE);      //最小值
        System.out.println(Character.isDigit(&#39;a&#39;));     //是否是数字
        System.out.println(Character.isLetter(&#39;a&#39;));    //是否是字母
        System.out.println(Character.isUpperCase(&#39;a&#39;)); //是否是大写
        System.out.println(Character.isLowerCase(&#39;a&#39;)); //是否是小写
    }
}
</code></pre><h4><a id="t2"></a><a id="2String__91"></a>2、String 类</h4><p><code>String</code>对象用于保存字符串，也就是一组字符序列。字符串常量常用双引号括起来。例如：“你好”，&quot;hello&quot;等</p><p>字符串的字符使用<code>Unicode</code>编码，一个字符占两个字节。</p><h5><a id="1_97"></a>（1）注意事项</h5><ol><li><code>String</code>有很多构造器，可以根据不同的构造器构建字符串对象。</li><li><code>String</code>类实现了结构<code>Serializable</code>，可以串行化，可以在网络上传输</li><li>实现了<code>Comparable</code>接口，对象可以比较大小</li><li><code>string</code>是<code>final</code>类，不可以被继承</li><li><code>String</code> 有属性 <code>private final char value[]</code>，用于存放字符串内容(说明其本质还是char数组)</li><li><code>value</code>数组是一个<code>final</code>类型，不可以修改（内容可以修改，地址不可以修改）</li></ol><h5><a id="2String_106"></a>（2）创建String的两种方式</h5><pre><code class="language-java">//方式1：直接赋值
String name = &quot;jack&quot;;
//方式2：调用构造器
String s1 = new String(&quot;jack&quot;);
</code></pre><p>对比：</p><ol><li>方式一：首先从常量池中查看是否有“jack”数据空间，如果有，直接指向；如果没有则重新创建，然后指向；<strong>最终s指向的是常量池的空间地址。</strong></li><li>方式二：先在堆中创建空间，里面维护了value属性，指向常量池的jack空间，如果常量池中没有jack，重新创建，如果有，直接通过value指向。<strong>最终指向的是堆中的空间地址。</strong></li></ol><h4><a id="t3"></a><a id="3_122"></a>3、字符串特性</h4><ol><li><p>String是一个final类，代表不可变的字符序列</p></li><li><p>字符串是不可变的。一个字符串对象一旦被分配，其内容是不可变的。</p><p><strong>理解字符串在内存中是怎么存放的，比较关键。</strong></p></li></ol><h4><a id="t4"></a><a id="4String__132"></a>4、String 类常用方法</h4><p><code>String</code>用于保存字符串常量。<strong>每次更新都需要重新开辟空间，效率较低</strong>，java设计者设计了StringBuilder和StringBuffer来增强String的功能。</p><p>String有很多方法，这里列举一下比较常用的方法》</p><p><strong>String的常用方法举例：</strong></p><pre><code class="language-java">public static void main(String[] args) {
    //equals函数，比较内容是否相同，区分大小写
    String a = &quot;hello&quot;;
    String b = &quot;hello&quot;;
    System.out.println(a.equals(b));

    //equalsIgnoreCase函数，比较内容是否相同，不区分大小写
    System.out.println(a.equalsIgnoreCase(b));

    //length函数，获取字符串的长度
    System.out.println(a.length());

    //indexOf函数，获取字符在字符串中第一次出现的索引，从0开始找，没有找就返回-1
    String str = &quot;ashodba;hdoad;nihao&quot;;
    System.out.println(str.indexOf(&#39;;&#39;));

    //lastIndexOf函数，获取字符在字符串最后一次出现的索引，从0开始找，没有找到就返回-1
    System.out.println(str.lastIndexOf(&#39;;&#39;));

    //substring函数，截取指定范围字符串
    System.out.println(str.substring(0,7));

    //trim去除前后的空格,中间的不去除
    String str1 = &quot; daho adhaof ahdoaf &quot;;
    System.out.println(str1.trim());

    //charAt函数，获取某索引处的字符
    System.out.println(str1.charAt(4));

    //toUpperCase函数，转换成大写
    System.out.println(str1.toUpperCase());

    //toLowerCase函数，转换成小写
    System.out.println(str1.toLowerCase());

    //concat函数，字符串拼接
    System.out.println(str.concat(str1));

    //replace函数，字符串的替换,将原来字符串中的内容换成替换后的内容
    System.out.println(str.replace(&quot;nihao&quot;,&quot;hao&quot;));

    //split函数，分割字符串，根据特定字符串进行分割，如果有特定字符，需要加转义字符/
    String poem  = &quot;锄禾日当午，汗滴禾下土，谁知盘中餐，粒粒皆辛苦&quot;;
    String[] poem1 = poem.split(&quot;，&quot;);
    for(String x : poem1){
        System.out.println(x);
    }

    //compareTo，比较两个字符串的大小。
    System.out.println(str.compareTo(str1));

    //toCharArray，转换为字符数组
    char[] array = str.toCharArray();
    System.out.println(array);

    //format，格式匹配
    String name = &quot;jack&quot;;
    char sex = &#39;男&#39;;
    int age = 18;
    double score = 67.22;
    String formatStr = &quot;我的姓名是%s，性别为%c,芳龄%d,本次考试成绩为%.2f&quot;;
    System.out.println(String.format(formatStr, name,sex,age,score));
}
</code></pre><h4><a id="t5"></a><a id="5StringBuffer__208"></a>5、StringBuffer 类</h4><p><code>java.lang.StringBuffer</code>代表可变的字符序列，可以对字符串内容进行增删。它的很多方法都与String相同，但是<strong>StringBuffer是可变长度的。</strong><code>StringBuffer</code>是一个容器。</p><h5><a id="1__212"></a>（1） 类解读</h5><ol><li><code>StringBuffer</code>的直接父类是<code>AbstractStringBuilder</code></li><li><code>AbstractStringBuilder</code><strong>含有属性 <code>char[] value</code>,不是<code>final</code>类型，可以更改</strong></li><li><code>StringBuffer</code>是<code>final</code>类型，不能被继承</li></ol><h5><a id="2_String_VS_StringBuffer_218"></a>（2） String VS StringBuffer</h5><ol><li>String保存的就是字符串常量，里面的值不能更改，每次String类的更新实际上就是更改地址，效率较低 <ul><li><code>private final char value[]</code></li></ul></li><li>StringBuffer保存的事字符串变量，里面的值可以更改，<strong>每次StringBuffer的更新实际上可以更新内容，不用每次更新地址，效率较高</strong><ul><li><code>char value[] //存放在堆中</code></li></ul></li></ol><h5><a id="3StringStringBuffer_225"></a>（3）String与StringBuffer相互转换</h5><pre><code class="language-java">//String与StringBUffer的相互转换
//1、String转StringBuffer
//采用构造器方法
String str = new String(&quot;hello&quot;);
StringBuffer stringBuffer4 = new StringBuffer(str);
//采用append方法
StringBuffer stringBuffer5 = new StringBuffer();
stringBuffer5.append(str);

//2、StringBuffer转为String方法
//采用构造器方法
String string = new String(stringBuffer5);
//采用toString方法
String string2 = stringBuffer1.toString();
</code></pre><h5><a id="4_StringBuffer_244"></a>（4） StringBuffer的常用方法</h5><pre><code class="language-java">public static void main(String[] args) {
    //增,append里面的参数类型可以多种
    StringBuffer s = new StringBuffer(&quot;hello&quot;);
    s.append(&quot;一号&quot;).append(105);
    System.out.println(s);

    //删，delete删除从某个索引到另外一个索引之间的值,左闭右开
    s.delete(3,5);
    System.out.println(s);

    //改，replace，替换索引之间的值
    s.replace(1,5,&quot;中国航天&quot;);
    System.out.println(s);

    //查，indexOf，查找子串在字符串第一次出现的索引，找不到就返回-1
    int index = s.indexOf(&quot;中国&quot;);
    System.out.println(index);

    //插入，insert，从某个下标插入字符串
    s.insert(5,&quot;牛逼&quot;);
    System.out.println(s);

    //获取长度，length
    System.out.println(s.length());
}
</code></pre><h4><a id="t6"></a><a id="6StringBuilder__276"></a>6、StringBuilder 类</h4><p>StringBuilder是<strong>一个可变的字符序列</strong>，此类提供一个与StringBuffer兼容的API（方法一样），不保证同步**（不是线程安全）**，该类被设计成一个StringBuffer的简易替换，<strong>用在字符串缓冲区被单个线程使用的时候</strong>，如果可能，建议优先采取该类，因为在大多数实现中，它比StringBuffer要快。</p><p>主要方法就是append和insert，可重载这些方法，可以接受任意数据类型。</p><p>StingBuilder方法，没有做互斥的处理，<strong>即没有synchronized关键字，因此在单线程的情况下使用。</strong></p><h5><a id="1StringStringBuilderStringBuffer_284"></a>（1）String、StringBuilder和StringBuffer的比较</h5><ol><li>String：不可变字符序列，效率低，但是复用率高</li><li>StringBuffer：可变的字符序列，效率较高（增删），线程安全</li><li>StringBuilder：可变的字符序列，效率最高，线程不安全</li><li>StringBuffer和StringBuilder非常类似，方法一样</li><li>对于需要对String大量修改的情况，尽量不用String，采用StringBuffer和StringBuilder</li></ol><h5><a id="2StringStringBuilderStringBuffer_292"></a>（2）String、StringBuilder和StringBuffer如何选择</h5><p>使用原则：</p><ol><li>如果字符串存在大量的修改操作，一般使用StringBuilder或StringBuffer</li><li>如果字符串存在大量的修改操作，并在单线程情况，使用StringBuilder</li><li>如果字符串存在大量的修改操作，并在多线程情况下，使用StringBuffer</li><li>如果字符串很少修改，被多个对象引用，使用String，比如配置信息。</li></ol><h4><a id="t7"></a><a id="7Math_303"></a>7、Math类</h4><p>Math类包含用于执行基本数学运算的方法。比如初等函数，对数，平方根和三角函数。</p><p><strong>常用方法举例</strong></p><pre><code class="language-java">public static void main(String[] args) {
    System.out.println(Math.abs(-1));       //绝对值abs
    System.out.println(Math.max(10,11));    //求最大值max
    System.out.println(Math.min(9,10));     //求最小值min
    System.out.println(Math.floor(5.4));    //向下取整floor
    System.out.println(Math.ceil(5.4));     //向上取整ceil
    System.out.println(Math.pow(2,4));      //求幂，pow
    System.out.println(Math.round(5.5));    //四舍五入round
    System.out.println(Math.random());      //求随机数，范围是0-1
}
</code></pre><h4><a id="t8"></a><a id="8Arrays__324"></a>8、Arrays 类</h4><p>用于管理和操作数组的类，包含了较多的静态方法。</p><p><strong>常用方法举例</strong></p><pre><code class="language-java">public static void main(String[] args) {
    Integer[] arr = {1,2,3,4};
    //1、toString返回数组的字符串形式
    System.out.println(Arrays.toString(arr));
    //2、sort排序方法
    Integer[] arr1 = {1, -1, 7, 0, 89};
    Arrays.sort(arr1);
    //定制排序，传入两个参数，第一个是排序的数组，第二个是comparator匿名内部类
    Arrays.sort(arr1, new Comparator&lt;Integer&gt;() {
        @Override
        public int compare(Integer o1, Integer o2) {
            Integer i1 = (Integer) o1;
            Integer i2 = (Integer) o2;
            return i2 - i1;
        }
    });
    //3、binarySearch，二分搜索进行查找，arr必须排好序
    int index = Arrays.binarySearch(arr1, 3);
    //4、copyOf，数组的复制
    Integer[] array = Arrays.copyOf(arr1,3);
    //5、数组的填充
    Arrays.fill(array, 100);
    //6、equals，比较两个数组元素是否一致
    boolean isequal = Arrays.equals(array, arr1);
    //7、aslist 将一组转为list
    List&lt;Integer&gt; list = Arrays.asList(1,2,3,4);
}
</code></pre><h4><a id="t9"></a><a id="9System__362"></a>9、System 类</h4><p><code>System</code>类是一个包含一些有用的系统级操作的工具类。它提供了标准输入、标准输出、错误输出流的访问，以及一些与运行时环境和系统交互的方法。</p><p>以下是<code>System</code>类的一些常见方法和功能：</p><ol><li><strong><code>out</code>、<code>err</code>和<code>in</code>字段：</strong><ul><li><code>System.out</code>：标准输出流，用于将文本数据输出到控制台。</li><li><code>System.err</code>：标准错误输出流，用于输出错误信息到控制台。</li><li><code>System.in</code>：标准输入流，用于从控制台读取用户输入。</li></ul></li><li><strong><code>currentTimeMillis()</code>方法：</strong><ul><li><code>System.currentTimeMillis()</code>返回当前时间（以毫秒为单位）。</li></ul></li></ol><pre><code>long currentTime = System.currentTimeMillis();
</code></pre><p>​ 3.<strong><code>arraycopy()</code>方法：</strong></p><ul><li><code>System.arraycopy()</code>用于复制数组的一部分到另一个数组。</li></ul><pre><code>int[] sourceArray = {1, 2, 3, 4, 5};
int[] destinationArray = new int[5];
System.arraycopy(sourceArray, 0, destinationArray, 0, 5);
</code></pre><p>​ 4.<strong><code>gc()</code>方法：</strong></p><ul><li><code>System.gc()</code>用于请求垃圾回收，但并不能保证立即执行。</li></ul><pre><code class="language-java">System.gc();
</code></pre><p>​ 5.<strong><code>getProperty()</code>方法：</strong></p><ul><li><code>System.getProperty()</code>用于获取系统属性，如操作系统名称、版本等。</li></ul><pre><code>String osName = System.getProperty(&quot;os.name&quot;);
</code></pre><ol start="6"><li><strong><code>exit()</code>方法：</strong></li></ol><ul><li><code>System.exit()</code>用于终止程序的运行。传递不同的退出码可以表示不同的程序状态。</li></ul><pre><code>System.exit(0); // 正常退出
System.exit(1); // 异常退出
</code></pre><p><code>System</code>类的这些方法和字段使得程序可以与系统进行交互，并执行一些基本的系统级操作。然而，在一般的应用程序中，需要谨慎使用<code>exit()</code>方法，以避免不必要的程序终止。</p><h4><a id="t10"></a><a id="10BigIntegerBigDecimal_418"></a>10、BigInteger类和BigDecimal类</h4><p><code>BigInteger</code>和<code>BigDecimal</code>是Java中<code>java.math</code>包提供的两个重要的类，用于处理大整数和大浮点数的精确运算，适用于需要高精度数学计算的场景。</p><ol><li><p><strong><code>BigInteger</code>：</strong></p><ul><li><code>BigInteger</code>是用于表示任意精度整数的类。它支持基本的整数运算，如加法、减法、乘法和除法，而不会丢失精度。</li><li><code>BigInteger</code>对象是不可变的，意味着一旦创建，它的值就不能被修改。</li><li>示例：</li></ul><pre><code class="language-java">import java.math.BigInteger;

public class BigIntegerExample {
    public static void main(String[] args) {
        BigInteger bigInteger1 = new BigInteger(&quot;123456789012345678901234567890&quot;);
        BigInteger bigInteger2 = new BigInteger(&quot;987654321098765432109876543210&quot;);

        //add，subtract,multiply,divide,加减乘除
        // 加法
        BigInteger sum = bigInteger1.add(bigInteger2);

        // 乘法
        BigInteger product = bigInteger1.multiply(bigInteger2);

        // 输出结果
        System.out.println(&quot;Sum: &quot; + sum);
        System.out.println(&quot;Product: &quot; + product);
    }
}
</code></pre></li><li><p><strong><code>BigDecimal</code>：</strong></p><ul><li><code>BigDecimal</code>是用于表示任意精度的十进制浮点数的类。它对于需要确保高精度计算的金融和科学应用非常有用。</li><li><code>BigDecimal</code>同样是不可变的，支持基本的算术运算以及其他数学运算。</li><li>示例：</li></ul><pre><code class="language-java">import java.math.BigDecimal;

public class BigDecimalExample {
    public static void main(String[] args) {
        BigDecimal bigDecimal1 = new BigDecimal(&quot;123.456&quot;);
        BigDecimal bigDecimal2 = new BigDecimal(&quot;789.012&quot;);

        // 加法
        BigDecimal sum = bigDecimal1.add(bigDecimal2);

        // 乘法
        BigDecimal product = bigDecimal1.multiply(bigDecimal2);

        // 输出结果
        System.out.println(&quot;Sum: &quot; + sum);
        System.out.println(&quot;Product: &quot; + product);
    }
}
</code></pre></li></ol><p>这两个类对于精确计算非常有用，尤其是在需要避免浮点数舍入误差的情况下。它们提供了一系列方法来执行高精度的算术运算，但由于其相对复杂的实现，执行速度可能比基本数据类型稍慢。在选择使用<code>BigInteger</code>和<code>BigDecimal</code>时，开发人员应该权衡精度需求和性能考虑。</p><h4><a id="t11"></a><a id="11_481"></a>11、日期类</h4><p>在Java中，主要有两套日期类，一套是旧版的<code>java.util</code>包中的<code>Date</code>和<code>Calendar</code>类，另一套是较新的<code>java.time</code>包中的日期和时间API。以下是这两套日期类的简要介绍：</p><h5><a id="1Date_485"></a>（1）第一代日期Date</h5><p>旧版的日期类 (<code>java.util</code> 包)</p><ul><li><code>java.util.Date</code>是最早引入的日期类，它表示特定的瞬间，以毫秒为单位。</li><li>由于<code>Date</code>类设计存在一些问题，因此在实际开发中不太推荐使用。</li></ul><p><strong>常用方法介绍：</strong></p><pre><code class="language-java">public static void main(String[] args) throws ParseException {
    //获取当前的时间，但是格式是美国格式，需要根据中文的格式进行匹配
    Date d1 = new Date();
    //指定毫秒数获取时间,从1970-01-01开始计算
    Date d2 = new Date(13223);
    System.out.println(d2);
    //中文格式，指定格式,字符根据jdk官方文档进行查询，不能乱写
    SimpleDateFormat sdf = new SimpleDateFormat(&quot;yyyy 年 MM 月 dd 日 hh:mm:ss E&quot;);
    String format = sdf.format(d1);     //将英文格式转换为中文格式
    System.out.println(&quot;当前的格式为&quot;+format);
    //将string转为日期格式，parse函数
    String s = &quot;1996 年 01 月 01 日 10:20:30 星期一&quot;;
    Date parse = sdf.parse(s);
    System.out.println(&quot;parse=&quot; + sdf.format(parse));
}
</code></pre><h5><a id="2Calendar_512"></a>（2）第二代日期Calendar</h5><ul><li><code>java.util.Calendar</code>是<code>Date</code>的抽象类子类，提供了对日期和时间进行操作的方法。</li><li><code>Calendar</code>存在一些不直观的设计，而且在并发环境中使用时需要格外小心。</li></ul><p><strong>常用方法介绍：</strong></p><pre><code class="language-java">public static void main(String[] args) {
    //第二代日期类，Calendar类
    Calendar c = Calendar.getInstance();  //创建日历类对象//比较简单，自由
    System.out.println(&quot;c=&quot; + c);
    //2.获取日历对象的某个日历字段
    System.out.println(&quot;年：&quot; + c.get(Calendar.YEAR));
    // 这里为什么要 + 1, 因为Calendar 返回月时候，是按照 0 开始编号
    System.out.println(&quot;月：&quot; + (c.get(Calendar.MONTH) + 1));
    System.out.println(&quot;日：&quot; + c.get(Calendar.DAY_OF_MONTH));
    System.out.println(&quot;小时：&quot; + c.get(Calendar.HOUR));
    System.out.println(&quot;分钟：&quot; + c.get(Calendar.MINUTE));
    System.out.println(&quot;秒：&quot; + c.get(Calendar.SECOND));
    //Calender 没有专门的格式化方法，所以需要程序员自己来组合显示
    System.out.println(c.get(Calendar.YEAR) + &quot;-&quot; + (c.get(Calendar.MONTH) + 1) + &quot;-&quot; +c.get(Calendar.DAY_OF_MONTH)+
            &quot; &quot; + c.get(Calendar.HOUR_OF_DAY) + &quot;:&quot; + c.get(Calendar.MINUTE) + &quot;:&quot; + c.get(Calendar.SECOND) );
}
</code></pre><h5><a id="3_538"></a>（3）第三代日期</h5><p>新版的日期类位于<code>java.time</code>包，提供了更为清晰、健壮和易于使用的API。在新的代码中，建议使用<code>java.time</code>包中的日期类，以避免旧版日期类的问题。这些类支持不可变性，线程安全，并且提供了更直观的操作方式。</p><p><code>LocalDate</code>：表示日期，不包含时间信息。</p><p><code>LocalTime</code>：表示时间，不包含日期信息。</p><p><code>LocalDateTime</code>：结合了<code>LocalDate</code>和<code>LocalTime</code>，表示日期和时间。</p><p><code>ZonedDateTime</code>表示带有时区信息的日期和时间。</p><p><code>Instant</code>：表示从<code>1970-01-01T00:00:00Z</code>起的时间戳。</p><p><code>Period</code>：表示日期间隔。</p><p><code>Duration</code>：表示时间间隔。</p><p><code>DateTimeFormatter</code>：用于格式化和解析日期时间对象的类。</p><p><strong>举例:</strong></p><pre><code class="language-java">public static void main(String[] args) {
    //获取日期，不包含时间
    LocalDate ld = LocalDate.now();
    //获取时间，不包含日期
    LocalTime lt = LocalTime.now();
    //获取时间与日期
    LocalDateTime ldt = LocalDateTime.now();
    //采用DateFormat进行格式化
    DateTimeFormatter dtf = DateTimeFormatter.ofPattern(&quot;yyyy-MM-dd HH:mm:ss&quot;);
    String format = dtf.format(ldt);
    //获取年月日
    System.out.println(&quot;年:&quot;+ldt.getYear()+&quot; 月：&quot;+ldt.getMonth()+&quot; 日：&quot;+ldt.getDayOfMonth());
    System.out.println(format);
    //plus或者minus,获取之前或者之后的时间
    LocalDateTime ldt1 = ldt.plusDays(8931);
    LocalDateTime ldt2 = ldt.minusMinutes(21893);
}
</code></pre><h3><a id="t12"></a><a id="_580"></a></h3></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const S=e(a,[["render",o]]);export{p as __pageData,S as default};
