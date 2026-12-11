import{_ as n,o as t,c as a,a2 as o}from"./chunks/framework.DZ4hGonn.js";const g=JSON.parse('{"title":"枚举与注解（枚举可以重点看一下，注解还是比较简单的）","description":"","frontmatter":{"title":"枚举与注解（枚举可以重点看一下，注解还是比较简单的）","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/135395676","date":"2024-01-04 20:41:35"},"headers":[],"relativePath":"tech/csdn/135395676.md","filePath":"tech/csdn/135395676.md","lastUpdated":1797005230000}'),i={name:"tech/csdn/135395676.md"};function l(r,e,s,c,p,d){return t(),a("div",null,[...e[0]||(e[0]=[o(`<h1 id="枚举与注解-枚举可以重点看一下-注解还是比较简单的" tabindex="-1">枚举与注解（枚举可以重点看一下，注解还是比较简单的） <a class="header-anchor" href="#枚举与注解-枚举可以重点看一下-注解还是比较简单的" aria-label="Permalink to &quot;枚举与注解（枚举可以重点看一下，注解还是比较简单的）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/135395676" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>枚举与注解</h3><h4><a id="t1"></a><a id="1_2"></a>1、枚举</h4><h5><a id="1_4"></a>（1）基本介绍</h5><p>Java的枚举（Enumerations）被用来创建自己的数据类型，例如月份，星期，日志等。它是一种特殊的类，可以有自己的常量和方法。枚举提供了一种限制变量只能是预设的几个值之一的方式。<strong>枚举是一组常量的集合。</strong></p><p><strong>理解：</strong> 枚举是一种特殊的类，里面只包含一组有限的特定的对象。</p><h5><a id="2__10"></a>（2） 两种实现方式</h5><ul><li><p>自定义实现枚举：</p><p><strong>实现步骤：</strong></p><ul><li>构造器私有化</li><li>本类内部创建一组对象</li><li>对外暴露对象（通过为对象加入<code>public final static</code> 修饰符）</li><li>可以提供<code>get</code>方法，但是不能提供<code>set</code>方法</li></ul><p><strong>注意事项：</strong></p><ol><li><strong>枚举对象名通常使用全部大写，常量的命名规范</strong>。</li><li>枚举对象根据需要，<strong>也可以有多个属性</strong></li></ol></li></ul><p>​ <strong>举例：</strong></p><pre><code class="language-java">/演示自定义枚举
class Season{
    private String name;
    private String desc;//描述

    //定义四个对象
    public final static Season SPRING = new Season(&quot;春天&quot;, &quot;温暖&quot;);
    public final static Season SUMMER = new Season(&quot;夏天&quot;, &quot;炎热&quot;);
    public final static Season AUTUMN = new Season(&quot;秋天&quot;,&quot;凉爽&quot;);
    public final static Season WINTER = new Season(&quot;冬天&quot;,&quot;寒冷&quot;);

    //1、将构造器私有化，防止直接new
    //2、去掉SetXXX方法，防止属性被修改
    //3、在Seaon内部，直接创建固定的对象。
    //4、可以加入final修饰符，进行优化
    private Season(String name, String desc) {
        this.name = name;
        this.desc = desc;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
</code></pre><ul><li><p>使用<code>enum</code>关键字实现枚举</p><p><strong>实现步骤：</strong></p><ol><li>换成枚举类，用<code>enum</code>替换<code>class</code>,默认是继承<code>Enum</code> 类，而且还是一个<code>final</code> 类,<strong>所以不能继续继承其他类，但是可以实现一些接口。</strong></li><li>定义常量名，定义方式为常量名（参数列表），必须写在前面</li><li>有多个对象，需要使用逗号，进行间隔</li><li>枚举对象必须放在枚举类的首行</li><li>如果使用无参构造器创建枚举对象，则实参列表和小括号都可以省略。</li></ol><p><strong>举例：</strong></p><pre><code class="language-java">//演示枚举关键字实现
enum Season2{
    SPRING(&quot;春天&quot;, &quot;温暖&quot;),SUMMER(&quot;夏天&quot;, &quot;炎热&quot;), AUTUMN(&quot;秋天&quot;,&quot;凉爽&quot;),WINTER(&quot;冬天&quot;,&quot;寒冷&quot;);
    private String name;
    private String desc;//描述
    //1、将class 用enum替换
    //2、定义常量名，定义方式为常量名（参数列表），必须写在前面
    //3、有多个对象，需要使用逗号，进行间隔
    //4、如果是无参构造器，直接可以省略括号。

    private Season2(String name, String desc) {
        this.name = name;
        this.desc = desc;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
}
</code></pre></li></ul><h5><a id="3__95"></a>（3） 枚举类的常用方法说明</h5><p><strong>1. values()</strong></p><p>此方法返回枚举类中所有值的数组，数组中的值的顺序与它们在enum中声明的顺序相同。</p><pre><code class="language-java">Day[] days = Day.values();
for (Day day: days) {
    System.out.println(day);
</code></pre><p>在此例中，将输出：</p><pre><code class="language-java">SUNDAY
MONDAY
TUESDAY
WEDNESDAY
THURSDAY
FRIDAY
SATURDAY
</code></pre><ol start="2"><li><strong>valueOf(String s)</strong></li></ol><p>这个方法返回指定名称的枚举常量，该名称必须与在此类型中声明的枚举常量标识符完全匹配。如果找不到匹配的常量，将抛出<code>IllegalArgumentException</code></p><pre><code class="language-java">Day day = Day.valueOf(&quot;MONDAY&quot;);
System.out.println(day);
</code></pre><p>在此例中，将输出</p><pre><code class="language-java">MONDAY
</code></pre><ol start="3"><li><strong>ordinal()</strong></li></ol><p>该方法返回枚举常量的序数（在枚举声明中的位置，序数值从零开始）。</p><pre><code class="language-java">Day day = Day.MONDAY;
System.out.println(day.ordinal()) 
</code></pre><p>在此例中，将输出：</p><pre><code class="language-plaintext">1
</code></pre><ol start="4"><li><strong>compareTo(E o)</strong></li></ol><p>跟所有实现Java <code>Comparable</code> 接口的类一样，枚举的此方法会比较枚举与指定对象的顺序。返回的是一个负整数、零，或一个正整数，这取决于此枚举常量是小于、等于还是大于指定的对象。</p><ol start="5"><li><strong>name() 和 toString()</strong></li></ol><p><code>name()</code> 方法返回此枚举常量的名称，与它的枚举声明中的名称完全相同。<code>toString()</code> 方法返回枚举常量的名称，它在Object类中被覆盖。</p><h4><a id="t2"></a><a id="2Annotation_159"></a>2、注解（Annotation）</h4><h5><a id="1_161"></a>（1）基本介绍</h5><p>注解（Annotation）又被称为元数据（Metadata），用于修饰包、类、方法、属性、构造器、局部变量等数据信息。和注释一样，注解不影响程序逻辑，但是注解可以被编译和运行，相当于嵌入在代码中的补充信息。</p><p><strong>注解本身是没有作用的，仅仅起到标识的作用，通常我们使用注解可以包含一些元信息，例如配置信息、函数签名、要执行的静态代码等。</strong></p><p>在<code>JavaSE</code>中，注解使用比较简单，主要包括标记过时的功能，忽略警告等，在<code>JavaEE</code>中担任更重要的角色，配置应用程序的任何切面，代替<code>Java EE</code>旧版中繁冗的代码的<code>XML</code>配置。</p><h5><a id="1Override_169"></a>（1）@Override</h5><p>限定某个方法，重写父类的方法，该注解只能用于方法</p><p><strong>举例：</strong></p><pre><code class="language-java">class Father{
    public void fly(){
        System.out.println(&quot;父类的飞&quot;);
    }
}
class Son extends Father{
    //重写父类的方法，不写也会重写
    // 但是写了Override注解，编译器就会去检查是否真的重写
    //如果的确重写了，编译器通过，如果没有重写，就会编译错误
    /* 如果发现了一个@interface，说明是一个注解类
    源码：
        @Target({ElementType.METHOD})  //说明只能修饰方法
        @Retention(RetentionPolicy.SOURCE)
        public @interface Override
     */
    @Override
    public void fly() {
        System.out.println(&quot;子类重写了父类的方法&quot;);
    }
}
</code></pre><p><strong>注意事项：</strong></p><ol><li><code>@Override</code>只能修饰方法，不能修饰其他类、包、属性等等</li><li><code>@Target</code> 是修饰注解的注解，称为元注解</li></ol><h5><a id="2_Deprecated_203"></a>（2） @Deprecated</h5><p>用于表示某个程序元素（类，方法等）已经过时</p><p><strong>举例：</strong></p><pre><code class="language-java">//表示某个元素已经过时了，不推荐使用，但是仍然可以使用
//可以修饰方法，类，字段，包，参数，等等
//可以用来版本升级兼容过渡使用
/*源码
@Documented 
@Retention(RetentionPolicy.RUNTIME) 
@Target({ElementType.CONSTRUCTOR,ElementType.FIELD,ElementType.LOCAL_VARIABLE,ElementType.METHOD,ElementType.PACKAGE,ElementType.PARAMETER,ElementType.TYPE}) 
 */
@Deprecated
class A{
    public int n1 = 10;
    public void hi(){
    }
}
</code></pre><p><strong>注意事项：</strong></p><ol><li>可以修饰方法，类，字段，包，参数，等等</li><li><code>@Deprecated</code>可以用来新旧版本的兼容与过渡</li></ol><h5><a id="3SuppressWarning_231"></a>（3）@SuppressWarning</h5><p>抑制编译器的警告</p><p><strong>举例</strong>：</p><pre><code class="language-java">public class SuppressWarnings_ {
    @SuppressWarnings(&quot;all&quot;)
    public static void main(String[] args) {
        //1、不希望看到警告信息，可以加入SuppressWarning注解抑制警告信息
        //2、在{&quot;&quot;}中，可以写入你希望抑制（不显示）的警告信息
        //3、可以指定很多警告类型
        /*源码
        @Target({ElementType.TYPE,ElementType.FIELD,ElementType.METHOD,ElementType.PARAMETER,ElementType.CONSTRUCTOR,ElementType.LOCAL_VARIABLE})
        @Retention(RetentionPolicy.SOURCE)
        public @interface SuppressWarnings
         */
        @SuppressWarnings({&quot;unused&quot;, &quot;rawtypes&quot;})
        List list = new ArrayList();
        list.add(&quot;jack&quot;);
        int i = 1;
        System.out.println(list.get(i));
    }
}
</code></pre><h5><a id="4__258"></a>（4） 元注解（了解即可）</h5><p>注解的注解。本身作用不大，在看源码是，可以知道这个是干啥的</p><p><strong>元注解的种类：</strong></p><ol><li><code>Retention</code> 指定注解的范围，三种（SOURCE、CLASS、RUNTIME）</li><li><code>Target</code> 指定注解在哪些地方使用（TYPE、FIELD、METHOD等等）</li><li><code>Documented</code> 指定注解是否会在javadoc中体现</li><li><code>Inherited</code> 子类会继承父类的注解</li></ol></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const m=n(i,[["render",l]]);export{g as __pageData,m as default};
