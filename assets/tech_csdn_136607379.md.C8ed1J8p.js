import{_ as n,o as e,c as a,a2 as i}from"./chunks/framework.DZ4hGonn.js";const p=JSON.parse('{"title":"Java泛型的使用","description":"","frontmatter":{"title":"Java泛型的使用","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/136607379","date":"2024-03-10 19:43:54"},"headers":[],"relativePath":"tech/csdn/136607379.md","filePath":"tech/csdn/136607379.md","lastUpdated":1797005230000}'),l={name:"tech/csdn/136607379.md"};function s(r,t,o,g,c,d){return e(),a("div",null,[...t[0]||(t[0]=[i(`<h1 id="java泛型的使用" tabindex="-1">Java泛型的使用 <a class="header-anchor" href="#java泛型的使用" aria-label="Permalink to &quot;Java泛型的使用&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/136607379" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="_0"></a>泛型</h2><h4><a id="t1"></a><a id="1_2"></a>1、泛型介绍</h4><p>泛型（Generics）是一种强大的 Java 编程语言特性，它允许在**定义类、接口和方法时使用类型参数。**通过使用泛型，可以使代码更加通用、类型安全，并提高代码的可读性和重用性。泛型又称为参数化类型，是Jdk5.0出现的新特性。</p><h5><a id="1_6"></a>（1）传统方法问题</h5><ul><li>不能对加入集合ArrayList等中的数据类型进行约束（不安全）</li><li>遍历的时候，需要进行类型转换，如果集合中的数据量较大，对效率有一定影响</li></ul><h5><a id="2_11"></a>（2）泛型方法优点</h5><ul><li>编译时，检查添加元素的类型，提高了安全性</li><li>减少了类型转换的次数，提高了效率</li><li>不再提示编译警告</li></ul><p><strong>举例：</strong></p><pre><code class="language-java">public class Generic01 {
    public static void main(String[] args) {
        //1、常见集合使用了泛型： public class ArrayList&lt;E&gt;，这里指定E为Integer类型
        List list = new ArrayList&lt;Integer&gt;();
        //E在定义的时候，也就是编译的时候确定E为String类型
        Person&lt;String&gt; person = new Person&lt;String&gt;(&quot;Jack&quot;);     
    }
}

//创建类或者接口的时候可以使用泛型
class Person&lt;E&gt; {   //泛型在编译时，确定类型
    E s;
    public Person(E s) {    //可以是参数类型
        this.s = s;
    }
    //方法也可以使用泛型
    public E function01(){
        return s;           //可以是返回类型
    }
}
</code></pre><h4><a id="t2"></a><a id="2_43"></a>2、泛型语法</h4><h5><a id="1__44"></a>（1） 泛型的声明</h5><pre><code class="language-java">interface 接口&lt;T&gt;{} 	//里面可以有多个
class 类&lt;K,V&gt;{}
说明：
（1）T,K,V不代表值，而是表示类型
（2）任意字母都可以，常用T表示，是Type的缩写
</code></pre><h5><a id="2_53"></a>（2）泛型的实例化</h5><pre><code class="language-java">需要在类名后面的泛型中给定一个具体的类型，比如：
List&lt;String&gt; list = new ArrayList&lt;String&gt;();
Iterator&lt;Customer&gt; iterator = customer.iterator();
</code></pre><p><strong>举例</strong></p><pre><code class="language-java">public static void main(String[] args) {
    HashSet&lt;Student&gt; students = new HashSet&lt;Student&gt;();
    students.add(new Student(&quot;jack&quot;, 18));
    students.add(new Student(&quot;tom&quot;, 28));
    students.add(new Student(&quot;mary&quot;, 19));

    //增强for循环遍历
    for(Student s : students){
        System.out.println(s);
    }

    //public class HashMap&lt;K,V&gt; ,这里String -&gt; K  , Student -&gt; V
    HashMap&lt;String, Student&gt; hashMap = new HashMap&lt;String, Student&gt;();
    hashMap.put(&quot;jack&quot;,new Student(&quot;jack&quot;, 18));
    hashMap.put(&quot;tom&quot;, new Student(&quot;tom&quot;, 28));
    hashMap.put(&quot;mary&quot;,new Student(&quot;mary&quot;, 19));

    //迭代器遍历
    //public Set&lt;Map.Entry&lt;K,V&gt;&gt; entrySet() ，这里String -&gt; K  , Student -&gt; V
    Set&lt;Map.Entry&lt;String, Student&gt;&gt; entries = hashMap.entrySet();
    // public final Iterator&lt;Map.Entry&lt;K,V&gt;&gt; iterator()，这里String -&gt; K  , Student -&gt; V
    Iterator&lt;Map.Entry&lt;String, Student&gt;&gt; iterator = entries.iterator();
    while (iterator.hasNext()) {
        Map.Entry&lt;String, Student&gt; next =  iterator.next();
        System.out.println(next);
    }
}
</code></pre><h5><a id="3_93"></a>（3）泛型使用细节以及注意事项</h5><ul><li><p>泛型中的类型只能是引用类型</p><ul><li><pre><code class="language-java">List&lt;Integer&gt; list1 = new ArrayList&lt;Integer&gt;();//正确
List&lt;int&gt; list2 = new ArrayList&lt;int&gt;();		//编译报错
</code></pre></li></ul></li><li><p>在给泛型指定具体类型后，可以传入该类型或者其子类类型</p><ul><li><pre><code class="language-java">List&lt;Map&gt; listMaps = new ArrayList&lt;&gt;();
listMaps.add(new HashMap());        //可以传入该其子类类型
</code></pre></li></ul></li><li><p>泛型使用形式</p><ul><li><pre><code class="language-java">List&lt;Integer&gt; list1 = new ArrayList&lt;Integer&gt;();	
List&lt;Integer&gt; list2 = new ArrayList&lt;&gt;();    //推荐这种，方便
List arrayList = new ArrayList();       //默认泛型为&lt;E&gt; 即Object
</code></pre></li></ul></li></ul><h4><a id="t3"></a><a id="3_119"></a>3、自定义泛型</h4><h5><a id="1_121"></a>（1）自定义泛型类基本语法</h5><pre><code class="language-java">class 类名&lt;T,R...&gt;{//...表示可以有多个泛型
成员
}
</code></pre><h5><a id="2_129"></a>（2）注意事项与细节</h5><ol><li>普通成员可以使用泛型（属性，方法）</li><li>使用泛型的数组，不能初始化</li><li>静态方法中不能使用类的泛型</li><li>泛型类的类型，是在创建对象的时候确定的</li><li>如果在创建对象时，没有指定类型，默认为Object</li></ol><p><strong>举例：</strong></p><pre><code class="language-java">//Tiger 后面的为泛型，Tiger就称为自定义泛型类
//T,R,M 为泛型的标识符，一般是单个的大写字母
//普通成员可以使用泛型（属性，方法）
class Tiger&lt;T,R,M&gt;{
    String name;
    T t;        //属性使用泛型
    R r;
    M m;
//    T[] t1 = new T[8];  //报错，无法确定数组类型，数组不知道开辟多大空间
    public Tiger(String name, T t, R r, M m) {  //方法使用泛型
        this.name = name;
        this.t = t;
        this.r = r;
        this.m = m;
    }
    //静态方法，静态属性，是在类加载的时候进行的，但是对象还没有创建，JVM就无法初始化
//    static R r2;
//    public static void m1(T t){}
}
</code></pre><h5><a id="3_161"></a>（3）自定义泛型接口基本语法</h5><pre><code class="language-java">interface 接口名&lt;T,R...&gt;{
    
}
</code></pre><h5><a id="4_169"></a>（4）注意事项与细节</h5><ul><li>接口中，静态成员不能使用泛型</li><li>泛型接口的类型，在<strong>继承接口或者实现接口时确定</strong></li><li>没有指定类型，默认为Object</li></ul><p><strong>举例：</strong></p><pre><code class="language-java">//接口中，成员属性时默认静态的 final static
interface IUsb&lt;U,R&gt;{
    //普通方法，可以使用泛型接口
//    U name; //报错，成员属性时默认静态的 final static
    void run(R r1,U u1);
    //在jdk8中，可以在接口中，使用默认方法，也是可以使用泛型
    default R method(U u){
        return null;
    }
}

//继承接口时，指定类型 U-&gt;String, R-&gt;Double
interface AUsb extends IUsb&lt;String, Double&gt;{}

//实现接口时，指定类型 U-&gt;String, R-&gt;Double
class BUsb implements IUsb&lt;String, Double&gt;{
    @Override
    public void run(Double r1, String u1) { //自动填充类型
    }
}
//未指定，默认为Object
class CUsb implements IUsb{
    @Override
    public void run(Object r1, Object u1) {//默认为Object
    }
}
</code></pre><h5><a id="5_206"></a>（5）自定义泛型方法基本语法</h5><pre><code class="language-java">修饰符&lt;T,R,...&gt; 返回类型 方法名（参数列表）{
    
}
</code></pre><h5><a id="6_214"></a>（6）注意事项和使用方法</h5><ul><li>泛型方法可以定义在普通类中，也可以定义在泛型类中</li><li>当泛型方法被调用时，类型被确定</li><li>public void eat(E e){}，修饰符后面没有&lt;T,R…&gt;，这里的方法不是泛型方法，而是使用了泛型</li><li>泛型方法可以使用自己的泛型，也可以使用类声明的泛型</li></ul><p><strong>举例：</strong></p><pre><code class="language-java">public class CustomMethodGeneric {
    public static void main(String[] args) {
        Car car = new Car();
        //调用方法，传入参数，编译器，就会确定类型
        car.run(&quot;run&quot;); //调用的时候指定泛型的类型
        new Fish&lt;Integer&gt;().swim1(2);
        Fish fish = new Fish&lt;Integer&gt;();
        fish.swim(2,new ArrayList());
    }
}

class Car{//普通类的泛型方法
    public&lt;E&gt; void run(E e){
        System.out.println(&quot;泛型方法类型为&quot;+e.getClass());
    }
}

class Fish&lt;T&gt;{//泛型类里面的泛型方法
    public&lt;U&gt; void swim(U u, T t){  //泛型使用了泛型类的泛型，也可以使用自己方法里面的泛型
        System.out.println(u.getClass());
        System.out.println(t.getClass());
    }
    public  void swim1(T t){    //使用了泛型，但是不是泛型方法
        System.out.println(t.getClass());
    }
}
</code></pre><h4><a id="t4"></a><a id="4_254"></a>4、泛型继承与通配符</h4><ol><li><p>泛型不具备继承性</p><pre><code class="language-java">List&lt;Object&gt; list = new ArrayList&lt;String&gt;(); //不可以报错
</code></pre></li><li><p><code>&lt;?&gt;</code>:支持任意泛型的类型</p></li><li><p><code>&lt;? extends A&gt;</code>:支持A类以及A类的子类，规定了泛型的上限</p></li><li><p><code>&lt;? super B&gt;</code>:支持A类以及A类的父类，不限于直接父类，规定了泛型的下限</p></li></ol><p><strong>举例：</strong></p><pre><code class="language-java">public class GeneralGeneric {
    public static void main(String[] args) {
        //&lt;?&gt; 可以接受任意类型的泛型
        method1(new ArrayList&lt;Object&gt;());
        method1(new ArrayList&lt;String&gt;());
        method1(new ArrayList&lt;A&gt;());
        
        //&lt;? extends A&gt;可以接受其本身或者子类的泛型
        method2(new ArrayList&lt;A&gt;());
        method2(new ArrayList&lt;B&gt;());
//        method2(new ArrayList&lt;String&gt;());   //报错

        //&lt;? super A&gt;可以接受其本身或者父类的泛型
        method3(new ArrayList&lt;A&gt;());
        method3(new ArrayList&lt;Object&gt;());
//        method2(new ArrayList&lt;B&gt;());   //报错
    }
    public static void method1(List&lt;?&gt; list){}
    public static void method2(List&lt;? extends A&gt; list){}
    public static void method3(List&lt;? super A&gt; list){}
}

class A{}
class B extends A{}
</code></pre><h4><a id="t5"></a><a id="5JUNIT_299"></a>5、JUNIT</h4><h5><a id="1_301"></a>（1）简介</h5><p>一个类有很多功能代码需要测试，为了测试，就需要加入main方法之中</p><p>如果有很多的功能代码需要测试，就需要来回注销，切换比较麻烦</p><p>如果可以直接运行一个方法，就可以很方便，于是便有了JUnit</p><ul><li>JUnit是一个Java语言的单元测试框架</li><li>多数Java的开发环境都搭建好了JUnit作为单元测试的工具</li></ul><p><strong>举例：</strong></p><pre><code class="language-java">public class JUnitMethod {
    public static void main(String[] args) {
        //传统方法
        new JUnitMethod().method1();
        new JUnitMethod().method2();
    }
    //JUnit方法，比较方便，直接加入一个@Test就可以
    @Test
    public void method1(){
        System.out.println(&quot;测试方法1&quot;);
    };
    public void method2(){
        System.out.println(&quot;测试方法2&quot;);
    };
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const h=n(l,[["render",s]]);export{p as __pageData,h as default};
