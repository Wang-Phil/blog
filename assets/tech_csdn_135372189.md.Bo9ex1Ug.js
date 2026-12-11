import{_ as t,o as i,c as e,a2 as o}from"./chunks/framework.DZ4hGonn.js";const l="/blog/assets/e5203abd541eb775b590196a.Cfu67opi.png",m=JSON.parse('{"title":"面向对象编程（高级）","description":"","frontmatter":{"title":"面向对象编程（高级）","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/135372189","date":"2024-01-03 20:22:20"},"headers":[],"relativePath":"tech/csdn/135372189.md","filePath":"tech/csdn/135372189.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/135372189.md"};function s(c,n,r,p,d,u){return i(),e("div",null,[...n[0]||(n[0]=[o(`<h1 id="面向对象编程-高级" tabindex="-1">面向对象编程（高级） <a class="header-anchor" href="#面向对象编程-高级" aria-label="Permalink to &quot;面向对象编程（高级）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/135372189" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>面向对象编程（高级）</h3><h4><a id="t1"></a><a id="1_2"></a>1、类变量和类方法</h4><h5><a id="1__4"></a>（1） 概念</h5><p>类变量，也称为<strong>静态变量</strong>，是指在类级别声明的变量。它们与特定类相关联，而不是与类的实例（对象）相关联。每个类变量只有一份副本，它<strong>被类的所有实例共享。</strong></p><blockquote><p>static 变量保存在Class实例的尾部。而class对象确实存在堆中，所以，可以认为，static放在堆中</p></blockquote><p><strong>理解：</strong></p><ul><li><code>static</code>变量是同一个类所有对象共享</li><li><code>static</code>类变量，在类加载的时候就生成了</li></ul><p>类方法（静态方法）是与类本身相关联的方法，而不是与类的实例（对象）相关联。它们<strong>可以直接通过类名调用</strong>，<strong>不需要实例化对象。<strong>当方法中</strong>不涉及到任何对象相关的成员，就可以将方法设计成静态方法</strong>，提高开发效率。</p><blockquote><p>举例：比如工具类里面的方法utils，Math类、Arrays类、Collections集合</p></blockquote><h5><a id="2_19"></a>（2）定义</h5><pre><code class="language-java">类变量语法：
   1、 访问修饰符 static 数据类型 变量名;(推荐)
   2、 static 访问修饰符 数据类型 变量名;

类方法语法：
   1、 访问修饰符 static 数据返回类型 方法名（）{};(推荐)
   2、 static 访问修饰符 数据返回类型 方法名（）{};
</code></pre><h5><a id="3_31"></a>（3）访问</h5><pre><code class="language-java">类变量访问：
   1、 类名.类变量名  (推荐)  静态变量的访问修饰符的访问权限和范围和普通变量是一样的。
   2、 对象名.类变量名
    
类方法访问：
   1、 类名.类方法名  (推荐)  静态变量的访问修饰符的访问权限和范围和普通变量是一样的。
   2、 对象名.类方法名 
</code></pre><p><strong>举例：</strong></p><p><strong>类变量：</strong></p><pre><code class="language-java">public class StaticTest {
    public static void main(String[] args) {
        //类名.类变量名
        //类变量是随着类的加载而创建，不用创建对象也可以访问
        System.out.println(A.name);
        A a = new A();
        //通过对象名.类变量名也可以访问
        System.out.println(a.name);
    }
}

class A{
    //类变量也需要遵循相关的访问权限
    public static String name = &quot;你好&quot;;
    //普通属性/普通成员变量/非静态属性/非静态成员变量
    private int num = 10;
}
</code></pre><p><strong>类方法：</strong></p><pre><code class="language-java">public class Student {
    public static void main(String[] args) {
        //类.类方法进行调用
        Stu.Pay(100);
        Stu.Pay(200);
        Stu.Show();
        System.out.println(MyTools.calSum(10,30));
    }
}

//开发自己的工具类，可以将方法做成静态的，方便调用
class MyTools{
    public static double calSum(double n1, double n2){
        return n1 + n2;
    }
}

class Stu{
    public static double totalFee = 0;
    private String name;

    public Stu(String name) {
        this.name = name;
    }
    //1、方法使用static修饰时，该方法就为静态方法
    //2、静态方法只能访问静态变量
    public static void Pay(double fee){
        Stu.totalFee += fee;
    }
    public static void Show(){
        System.out.println(&quot;总学费为&quot;+totalFee);
    }
}
</code></pre><h5><a id="4_105"></a>（4）注意事项和细节</h5><ol><li><p>什么时候需要用类变量</p><p>需要<strong>某个类的所有对象都共享一个变量时</strong>，就可以考虑使用类变量（静态变量）</p></li><li><p>类变量和实例变量（普通变量）的区别</p><p>类变量时类的所有对象共享，实例变量是每个对象共享</p></li><li><p>实例变量不能通过 类名.类变量名，进行访问</p></li><li><p>静态变量是类加载的时候，就创建了，所以不需要实例化对象，也可以访问</p></li><li><p>类变量的声明周期是随着类的加载开始，随着类消亡而销毁</p></li><li><p><strong>静态方法（类方法）只能访问静态成员</strong></p></li><li><p>类方法和普通方法都是随着类的加载而加载，将结构信息存储在方法区，类方法中无<code>this</code>参数，普通方法中隐藏着<code>this</code>参数。<strong>普通方法主要不能直接通过类名.类方法进行调用</strong></p></li><li><p>类方法中不允许使用和对象有关的关键字，比如<code>this</code>和<code>super</code>，普通方法可以</p></li></ol><h5><a id="5_127"></a>（5）类方法与普通方法的对比</h5><div class="table-box"><table><thead><tr><th>特点</th><th>普通方法（实例方法）</th><th>类方法（静态方法）</th></tr></thead><tbody><tr><td>关联实例</td><td>隶属于类的实例，通过实例化对象调用</td><td>不隶属于特定对象实例，直接通过类名调用</td></tr><tr><td>访问实例变量</td><td>可以访问和操作实例变量和实例方法，也可以访问静态方法、静态变量</td><td>不能直接访问实例变量或实例方法，只能访问静态方法和静态变量</td></tr><tr><td><code>this</code>、<code>super</code>关键字</td><td>可以在方法中使用 <code>this</code> 关键字、<code>super</code>关键字</td><td>不能在方法中使用 <code>this</code> 或 <code>super</code> 关键字</td></tr><tr><td>动态绑定</td><td>支持动态绑定，根据对象类型执行方法</td><td>不支持动态绑定，根据类类型执行方法</td></tr><tr><td>非静态上下文</td><td>在对象实例上下文中执行</td><td>在静态上下文中执行</td></tr></tbody></table></div><h4><a id="t2"></a><a id="2main_139"></a>2、理解main方法</h4><pre><code class="language-java">public static void main(String[] args){}
</code></pre><ol><li><p><code>main</code>方法是虚拟机调用的</p></li><li><p><code>java</code>虚拟机需要调用类的<code>main</code>方法（不同类、不同包），所以该方法的访问权限必须是<code>public</code></p></li><li><p><code>java</code>虚拟机在执行<code>main（）</code>方法的时候不用创建对象，所以该方法是<code>static</code></p></li><li><p>该方法接受<code>String</code>类型的数组参数，该数组中保存执行<code>java</code>命令时传递给所运行的类的参数</p><pre><code class="language-java">java 执行的程序 参数1 参数2 参数3
</code></pre></li><li><p><code>main</code>方法中，可以直接调用<code>main</code>所在类的静态方法和静态属性，但是不能使用非静态方法和属性，除非创建该类的实例对象之后，才能通过这个对象去访问类的</p></li></ol><p><strong>IDEA如果给main函数传参：</strong></p><p><img src="`+l+`" alt="在这里插入图片描述" loading="lazy"></p><h4><a id="t3"></a><a id="3_163"></a>3、代码块</h4><h5><a id="1_165"></a>（1）概念</h5><p>代码块是初始化块，属于类中的成员，类似于方法，将逻辑语句封装在方法体重，通过<code>{}</code>包围起来。但与方法不同，没有方法名，参数和返回值，<strong>只有方法体，</strong> 不需要对象或者类显示的调用，而是加载类，或创建对象时隐式的调用。</p><h5><a id="2_169"></a>（2）语法</h5><pre><code class="language-java">[修饰符]{
    代码
};
</code></pre><ol><li>修饰符可选，要么不写，要么就是<code>static</code>，<strong>写了<code>static</code>的代码块叫静态代码块，没有<code>static</code>修饰的，叫普通代码块/非静态代码块</strong></li><li>最后面的分号可写可不写。里面的代码可以是任何的逻辑语句（比如：输入、输出、方法调用，循环，判断等等）</li><li>相当于另外一种形式的构造器（对于构造器的补充机制），可以做初始化的操作，如果多个构造器里面都有重复的雨具，可以抽取到初始化块当中，提高代码的重用性。</li></ol><h5><a id="3_181"></a>（3）注意事项</h5><ol><li><p>静态代码块<code>（static）</code>，作用是对类进行初始化，<strong>随着类的加载而执行</strong>，并且 <strong>只会执行一次</strong>，如果是<strong>普通的代码块，每创建一个对象，就会执行。</strong></p></li><li><p><strong>类什么时候被加载？【重要】</strong></p><ol><li>创建对象实例时（<code>new</code>）</li><li>创建子类对象实例，父类会被加载</li><li>使用类的静态成员时（静态属性、静态方法）</li></ol></li><li><p><strong>普通的代码块，在创建对象实例时，会被隐式的调用。被创建一次，就会被调用一次</strong>。如果只是使用类的静态成员时，普通代码块并不会执行。</p></li><li><p><strong>创建对象时，一个类的调用顺序【重点和难点】：</strong></p><ol><li>调用静态代码块和静态属性的位置（多个则按顺序来）</li><li>调用普通代码块和普通属性（多个按顺序来）</li><li>调用构造方法</li></ol><p><strong>举例：</strong></p><pre><code class="language-java">package JavaEE.chapter08.CodeBlock;

public class CodeBlockDetail02 {
    public static void main(String args[]){
        A a = new A();
    }
}

class A{
    private int n2 = getN2();
    private static int n1 = getN1();

    {
        System.out.println(&quot;A的普通代码块&quot;);
    }

    static {
        System.out.println(&quot;A的静态代码块&quot;);
    }

    public static int getN1(){
        System.out.println(&quot;getn1被调用&quot;);
        return 100;
    }

    public int getN2(){
        System.out.println(&quot;A普通方法被调用&quot;);
        return 200;
    }

    public A(){
        System.out.println(&quot;无参构造器&quot;);
    }

}

/*输出
getn1被调用
A的静态代码块
A普通方法被调用
A的普通代码块
无参构造器
*/
</code></pre></li><li><p><strong>构造器的最前面隐含了<code>super()</code>和调用普通代码块</strong>，静态相关的代码块，属性初始化在类加载的时，就执行完毕了，因此是优先于构造器和普通代码块执行的。</p><p><strong>举例：</strong></p><pre><code class="language-java">class A{
    public A(){	//构造器
        //隐藏的执行要求
        //(1)super();
        //(2)调用普通代码块
        System.out.println(&quot;无参构造器&quot;);
    }
}
</code></pre></li><li><p>创建子类对象时，静态代码块，静态属性初始化，普通代码块，普通属性初始化，构造方法调用顺序：</p><ol><li>父类的静态代码块和静态属性</li><li><strong>子类的静态代码和静态属性</strong></li><li>父类的普通代码块和普通属性</li><li>父类的构造方法</li><li>子类的普通代码块和普通属性</li><li>子类的构造方法</li></ol><p>个人总结：</p><ol><li>类加载（父类-&gt;子类）相关static代码执行</li><li>构造器 <ol><li>super（父类）</li><li>普通代码块</li><li>构造方法</li></ol></li></ol></li><li><p>静态代码块只能调用静态成员，普通方法可以调用任意成员。</p></li></ol><h4><a id="t4"></a><a id="4_283"></a>4、单例设计模式</h4><h5><a id="1_285"></a>（1）设计模式</h5><p>设计模式是在大量的实践中总结和理论化之后优选的代码结构，编程风格，以及解决问题的思考方式。</p><h5><a id="2_289"></a>（2）单例设计模式介绍</h5><ol><li><p>单例设计模式就是在整个的软件系统中，采取一定的方法保证某个类只能存在一个对象实例，并且该类只提供一个取得其对象实例的方法</p></li><li><p>实现方式</p><ol><li><p>饿汉式（还没有用到对象，可能对象已经创建好）</p><ul><li>构造器私有化</li><li>类的内部构造对象</li><li>向外暴露一个静态的公共方法返回对象</li></ul><p>​ <strong>举例：</strong></p><pre><code class="language-java">class GirlFriend {
    private String name;

    //第一步：将构造器私有化
    private GirlFriend(String name){
        this.name = name;
    }

    //第二步，在类的内部直接创建静态对象
    private static GirlFriend gf = new GirlFriend(&quot;小红&quot;);

    //第三步：提供一个公共的static方法，返回gf对象
    public static GirlFriend getInstance(){
        return gf;
    }

    @Override
    public String toString() {
        return &quot;GirlFriend{&quot; +
                &quot;name=&#39;&quot; + name + &#39;\\&#39;&#39; +
                &#39;}&#39;;
    }
}
</code></pre></li><li><p>懒汉式（只有当用户使用<code>getInstance</code>的时候，才返回对象，再次调用时，返回是上次创建的cat对象）</p><ul><li>第一步：构造器私有化</li><li>第二步：定义一个新的<code>static</code>静态对象</li><li>第三步：提供一个<code>public</code>的<code>static</code>方法，可以返回一个对象</li></ul><p><strong>举例：</strong></p><pre><code class="language-java">//单例设计模式的懒汉式
class Cat{
    private String name;
    public static int n1 = 999;

    //第一步：构造器私有化
    private Cat(String name) {
        System.out.println(&quot;类加载。。。。&quot;);
        this.name = name;
    }

    //第二步：定义一个新的static静态对象
    private static Cat cat;

    //第三步：提供一个public的static方法，可以返回一个Ca对象
    public static Cat getInstance(){
        //还没有对象，就创建对象
        if(cat == null){
            cat = new Cat(&quot;小花喵&quot;);
        }
        return cat;
    }

    @Override
    public String toString() {
        return &quot;Cat{&quot; +
                &quot;name=&#39;&quot; + name + &#39;\\&#39;&#39; +
                &#39;}&#39;;
    }
}
</code></pre></li></ol></li></ol><h5><a id="3_370"></a>（3）饿汉式和懒汉式对比</h5><ol><li>饿汉式是在类加载的时候就创建了对象实例，而懒汉式是在使用时才创建</li><li>饿汉式不存在线程安全问题，懒汉式存在线程安全问题</li><li>饿汉式存在浪费资源的可能，懒汉式不存在这个问题</li><li><code>javaSE</code>中，<code>java.lang.Runtime</code>是一个经典的单例模式</li></ol><h4><a id="t5"></a><a id="5FINAL__379"></a>5、FINAL 关键字</h4><p><code>final</code> 是 Java 中的一个关键字，它可以确保常量的值不会被修改。对于方法和类，它可以确保方法实现或类结构不会被修改或继承改变，这在某些情况下有助于代码的安全性和性能优化。</p><h5><a id="1final_383"></a>（1）<code>final</code>应用场景</h5><ol><li><strong>对变量使用 <code>final</code></strong>： <ul><li>当应用于变量时，<code>final</code> 关键字表示该变量<strong>只能被赋值一次</strong>。一旦赋值后，就不能再更改。这适用于基本数据类型和对象引用。</li><li>例如：<code>final int x = 10;</code> 声明了一个只能被赋值一次的整数变量 <code>x</code>。</li></ul></li><li><strong>对方法使用 <code>final</code></strong>： <ul><li>当应用于方法时，<code>final</code> 表示该方法<strong>不能被子类重写</strong>（覆盖）。</li><li>例如：<code>final void someMethod() { // do something }</code> 定义了一个不能被子类重写的方法。</li></ul></li><li><strong>对类使用 <code>final</code></strong>： <ul><li>当应用于类时，<code>final</code> 表示该<strong>类不能被继承</strong>，即它是最终的，不能有子类。</li><li>例如：<code>final class MyClass { // class definition }</code> 声明了一个不能被继承的类。</li></ul></li></ol><h5><a id="2_395"></a>（2）注意事项</h5><ol><li><p><code>final</code>修饰的属性又叫做常量，一般用用XX_XX来命名（大写加下划线）</p></li><li><p><code>final</code>修饰的属性必须赋初值，并且以后不能被修改，赋值可以有以下三个地方可以进行：</p><ol><li>定义，例如： <code>public final double TAX_RATE = 0.5;</code></li><li>构造器中</li><li>代码块中</li></ol></li><li><p>如果<code>final</code>修饰的属性是静态的，初始化的位置只能是：</p><ol><li>定义中</li><li><strong>静态代码块中</strong></li></ol></li><li><p>类不是<code>final</code>类，但是含有<code>final</code>方法，方法不能被重写，但是可以被继承</p><p><strong>举例：</strong></p><pre><code class="language-java">public class FinalDetail01 {
    public static void main(String[] args) {
        BB bb = new BB();
        bb.cal();
    }
}
class AA{
    final public void cal(){
        System.out.println(&quot;CAL方法&quot;);
    }
}
class BB extends AA{

}
</code></pre></li><li><p>一般来说，一个类已经是<code>final</code>类了，没有必要再将方法修饰成<code>final</code>方法。（因为已经无法被继承了）</p></li><li><p><code>final</code>不能修饰构造方法（即构造方法）</p></li><li><p><code>final</code>和<code>staic</code>往往搭配使用，效率更高，<strong>不会导致类加载</strong>，底层编译器做了优化处理</p><p><strong>举例：</strong></p><pre><code class="language-java">class Demo{
    public final static int n1 = 16;
    static {
        System.out.println(&quot;这里是类加载，不会被执行&quot;);
    }
}
</code></pre></li><li><p>包装类<code>（Integer，Double，Float，Boolean等都是final）String也是final类</code>。</p></li></ol><h4><a id="t6"></a><a id="6_452"></a>6、抽象类</h4><h5><a id="1_454"></a>（1）介绍</h5><p>当父类的一些方法不能确定时，可以用<code>abstract</code>关键字来修饰该方法，这个方法就是抽象方法，用<code>abstract</code>来修饰该类就是抽象类。抽象类通常用于当我们希望有一个通用的类定义，但其中的某些方法在基类中并不具备实际的实现，而是应该由具体的子类来实现。在框架和设计模式比较多</p><p><strong>举例：</strong></p><pre><code class="language-java">//抽象类不能被实例化，有抽象方法，这个类必须声明为abstract
abstract class AA{
    //抽象方法没有方法体
    public abstract void eat();
}
</code></pre><h5><a id="2_468"></a>（2）注意事项</h5><ol><li><p>抽象类不能被实例化</p></li><li><p><strong>抽象类可以没有抽象方法，但是有抽象方法的类一定是抽象类。</strong></p><p><strong>举例：</strong></p><pre><code class="language-java">abstract class BB{
    public void cal(){
        System.out.println(&quot;抽象类可以没有抽象方法&quot;);
    }
}
</code></pre></li><li><p><strong>抽象类只能修饰类和方法</strong>，不能修饰属性和其他的类型。</p></li><li><p>抽象类可以有任意成员 <strong>（抽象类本质还是类）</strong>，比如：非抽象方法、构造器、静态属性等。</p><p><strong>举例：</strong></p><pre><code class="language-java">abstract class BB{
    //属性
    private String name;
    //构造器
    public BB() {
    }
    //普通方法
    public void cal(){
        System.out.println(&quot;抽象类可以没有抽象方法&quot;);
    }
    //抽象方法，没有方法体
    abstract void hi();
}
</code></pre></li><li><p>如果一个类继承了抽象类，则它必须实现抽象类的<strong>所有抽象方法</strong>，除非它自己也声明为<code>abstract</code>类</p><p><strong>举例：</strong></p><pre><code class="language-java">abstract  class E{
    public abstract void hi();
    public abstract void sorry();
}
//子类必须实现父类的所有抽象方法
class F extends E{
    public void hi(){
        System.out.println(&quot;hi&quot;);
    }
    public void sorry() {
        System.out.println(&quot;sorry&quot;);
    }
}
</code></pre></li><li><p><strong>抽象方法不能用<code>private、final和static</code>来修饰，因为这些关键字是与重写相违背的。</strong></p></li></ol><h5><a id="3_528"></a>（3）抽象类实践-模版设计模式</h5><p>抽象类体现的是一种模版模式的设计，抽象类作为多个子类的通用模板，子类在抽象类的基础上进行扩展，改造，但子类总体会保留抽象类的行为模式。</p><p>可以解决的问题有：</p><ol><li>当功能内部一部分是确定的，一部分是不确定的，这时可以把不确定的部分暴露出去，让子类去实现</li><li>编写一个抽象父类，父类提供多个子类的通用方法，并把一个活多个方法留给子类实现，这个就是模版设计模式。</li></ol><p><strong>举例：</strong></p><pre><code class="language-java">abstract class Template{
    public abstract void job();

    //一部分抽象，一部分不抽象，可以转变为一个模板，提供给子类实现
    public void calculate(){
        long time = System.currentTimeMillis();
        job();
        long nowtime = System.currentTimeMillis();
        System.out.println(&quot;该任务执行时间为：&quot;+(nowtime-time));
    }
}

class Cat extends Template{
    //子类只需要负责实现抽象部分即可
    public void job(){
        long sum = 0;
        for (int i = 0; i &lt; 8000000; i++) {
            sum += i*2;
        }
    }
}

class Tiger extends Template{
    //子类只需要负责实现抽象部分即可
    public void job(){
        long sum = 0;
        for (int i = 0; i &lt; 8000000; i++) {
            sum += i;
        }
    }
}
</code></pre><h4><a id="t7"></a><a id="7_575"></a>7、接口</h4><h5><a id="1__577"></a>（1） 基本介绍</h5><p>接口就是给出一些没有实现的方法，封装到一起，到某个类需要使用的时候，在根据具体情况把这些方法写出来</p><p><strong>语法：</strong></p><pre><code class="language-java">interface 接口名{
    //属性
    //方法
}

class 类名 implements 接口{
    //自己属性
    //自己方法
    //必须实现的接口的抽象方法
}
//Jdk7.0之前，接口里面的所有方法都没有方法体
//Jdk8.0之后，接口中可以有方法的具体实现（默认方法、或者静态方法）
</code></pre><p><strong>接口是更加抽象的抽象的类，Jdk8.0之后，接口类里面可以用静态方法，默认方法，可以有具体方法的实现。</strong></p><p><strong>举例：</strong></p><pre><code class="language-java">interface AInterface{
    public int n1 = 10;
    //抽象方法
    public void hi();
    //使用关键字default修饰之后，可以实现具体的方法
    default void ok(){
        System.out.println(&quot;这里可以声明方法&quot;);
    }
    //使用static修饰之后，也可以实现具体的方法
    static void you(){
        System.out.println(&quot;这里可以声明方法&quot;);
    }
}

//需要实现接口类的所有抽象方法
class A implements AInterface{
    @Override
    public void hi() {
        System.out.println(&quot;实现接口类的抽象方法&quot;);
    }
}
</code></pre><h5><a id="2_626"></a>（2）注意事项</h5><ol><li><p>接口不能被实例化</p></li><li><p>接口中所有的方法都是<code>public</code>方法，接口中的抽象方法，可以不用<code>abstract</code>修饰</p><pre><code class="language-java">void aaa();
实际上等同于 public abstract void aaa();
</code></pre></li><li><p><strong>一个普通类实现接口，就必须将该接口的所有方法都实现。而抽象类实现接口，就可以不用实现接口的方法。</strong></p><pre><code class="language-java">interface AInterface{
    //抽象方法
    public abstract void hi();
}

//抽象类可以不用实现抽象方法
abstract class B implements AInterface{
}
</code></pre></li><li><p>一个类可以实现多个接口</p><pre><code class="language-java">interface  AI{}
interface BI{}
class BC implements AI, BI{}
</code></pre></li><li><p>接口中的属性，只能是<code>final</code>，而且是<code>public static final</code>修饰符，比如：<code>int a = 1;</code>实际上是 <code>public static final int a = 1</code><strong>（必须初始化）</strong>，属性访问形式：接口名.属性名</p></li><li><p><strong>接口不能继承其他的类，但是可以继承多个别的接口</strong></p><pre><code class="language-java">interface  AI{}
interface BI{}
interface BD extends AI,BI{}
</code></pre></li><li><p>接口的修饰符，<strong>只能是public或者是默认的，</strong> 这里和普通的类一样</p></li></ol><h5><a id="3_670"></a>（3）接口对比继承</h5><p><strong>接口是对行为的抽象，而继承是对类的抽象。</strong> 当子类继承了父类，就自动拥有父类的功能。如果子类需要扩展功能，可以通过实现接口的方式扩展。可以理解为接口是对单继承机制的一种补充。</p><ol><li>继承的价值：<strong>解决代码的复用性和可维护性</strong>（is - a关系）</li><li>接口的价值：设计好各种规范（方法），让这些类去实现这些诶方法，<strong>更加的灵活。</strong>（like -a 关系）</li><li>接口在一定程度上可以实现代码的解耦（接口规范性+动态绑定）</li></ol><h5><a id="4__678"></a>（4） 接口多态</h5><ol><li><p>接口的多态</p></li><li><p>多态数组</p><p><strong>以上两种举例：</strong></p><pre><code class="language-java">public class InterfacePolyParameter {
    public static void main(String[] args) {
        //接口的多态，
        //接口类型的变量 if01可以指向实现了IF接口的类的对象实例
        IF if01 = new Monster();
        if01 = new Car();

        //多态数组
        IF[] if02 = new IF[2];
        if02[0] = new Monster();
        if02[1] = new Car();
    }
}

interface IF{}
class Monster implements IF {}
class Car implements  IF{}
</code></pre></li><li><p>接口多态传递</p></li></ol><pre><code class="language-java">public class InterfacePoly {
    public static void main(String[] args) {
        //接口类型变量可以指向，实现该接口的类的对象实例
        IG ig = new Teacher();
        //IG继承了IH接口，Teacher实现了IG接口，相当于Teacher实现了IH接口，这就是接口的多态传递现象
        IH ih = new Teacher();
    }
}
interface IH{}
interface IG extends IH{}
class Teacher implements IG{}
</code></pre><h4><a id="t8"></a><a id="8_724"></a>8、内部类【难点和重点】</h4><h5><a id="1_726"></a>（1）基本介绍</h5><p><strong>一个类的内部有完成的嵌套了另外一个类的结构。<strong>被嵌套的类称为内部类<code>（inner class）</code>，嵌套其他类的类称为外部类<code>（outer class）</code>。是</strong>类的第五大成员（属性、方法、构造器、代码块、内部类）</strong>，内部类的最大特点就是可以<strong>直接访问私有属性</strong>，并且可以体现类与类之间的包含关系。在很多源码当中都有大量内部类。</p><p><strong>举例：</strong></p><pre><code class="language-java">//类的五大成员
class Outer{//外部类
    //属性
    private int n1 = 100;
    
    //构造器
    public Outer(int n1) {
        this.n1 = n1;
    }
    //方法
    public void m1(){
        System.out.println(&quot;方法&quot;);
    }
    //代码块
    {
        System.out.println(&quot;代码块...&quot;);
    }
    //内部类
    class Inner{//内部类，在Outer类的内部
        
    }
}
</code></pre><p><strong>内部类的种类：</strong></p><ol><li>在局部位置（方法/代码块）： <ol><li>局部内部类（有类名）</li><li><strong>匿名内部类（没有类名，重点）</strong></li></ol></li><li>成员位置： <ol><li>成员内部类（没有<code>static</code>修饰）</li><li>静态内部类（有<code>static</code>修饰）</li></ol></li></ol><p><strong>基本语法：</strong></p><pre><code class="language-java">class Outer{//外部类
    class Inner{//内部类
    }
}
</code></pre><h5><a id="2_775"></a>（2）局部内部类</h5><p>局部内部类是定义在外部类的局部位置，比如方法或者代码块中，并且有类名</p><ol><li>可以直接访问外部类的所有成员，包含私有成员</li><li>不能添加访问修饰符，因为这是一个局部变量，可以使用<code>final</code>，局部变量可以使用<code>final</code></li><li><strong>作用域：仅仅在定义它的方法或者代码块中</strong></li><li>局部内部类—访问----&gt;外部类的成员[访问方式：直接访问]</li><li>外部类—访问—&gt;局部内部类的成员[访问方式：<strong>创建对象后，再访问（必须在作用域内</strong>）]</li><li>外部其他类—不能访问----&gt;局部内部类</li><li>如果外部类与局部内部类的成员重名时，遵循就近访问原则，<strong>如果想访问外部类的成员可以使用[外部类名.this.成员]去访问</strong></li></ol><p><strong>举例：</strong></p><pre><code class="language-java">class Outer02{//外部类
    private int n1 = 10;
    private void m2(){}//私有方法
    public void m1(){//方法
        //1、局部内部类是定义在外部类的局部位置，通常实在方法里面
        //3、不能添加访问修饰符，但是可以使用final修饰（不能被继承）
        //4、作用域：仅仅在方法或代码块中
        class Inner02{  //局部内部类（本质仍为一个类）
            private int n1 = 800;
            public void f1(){
                //2、可以直接访问外部类的所有成员，包含私有的
                //5、局部内部类可以直接访问外部类的成员，比如n1，m2()
                //7、如果外部类和局部内部类的成员重名时，默认遵循就近原则，如果想访问外部类的成员，可以使用 外部类名.this.成员去访问
                //Outer02.this 的本质就是外部类的对象，哪个对象调用了m1，Outer02.this就是哪个对象
                System.out.println(&quot;内部类n1= &quot;+n1);
                System.out.println(&quot;外部类的n1 =&quot;+Outer02.this.n1);
                m2();
            }
        }
        //6、外部类在方法中，可以创建Inner02对象，然后调用方法即可
        Inner02 inner02 = new Inner02();
        inner02.f1();
    }
}
</code></pre><p><strong>注意事项：</strong></p><ul><li>局部内部类定义在方法中/代码块中</li><li>作用域在方法体或者代码块中</li><li>本质仍然是一个类</li></ul><h5><a id="3_822"></a>（3）匿名内部类（重要）</h5><p>匿名内部类是一个没有类名的内部类。<strong>如果一个内部类的对象在一个地方只需要用一次</strong>，那么我们可以使用匿名内部类，它可以简化代码，使得代码更易于阅读。匿名内部类在编译的时候由系统自动用其父类名加<code>$1、$2</code>这样的方式来命名。</p><p>匿名内部类定义在外部类的局部位置，比如方法中，并且没有类名</p><p><strong>基本语法：</strong></p><pre><code class="language-java">new 类或接口(参数列表){
    类体
};
//参数列表会传给类的构造器
</code></pre><p><strong>举例：</strong></p><pre><code class="language-java">class Outer04{//外部类
    private int n1 = 10;//属性
    public void method(){//方法
        //基于接口的匿名内部类
        //1、需要A接口，并创建对象
        //2、传统方法，是写一个类，实现接口，并创建对象
        //3、只需要使用一次，后面不需要再使用
        //4、使用匿名内部类简化开发
        //5、匿名内部类tiger的运行类型为 Outer04$1，编译类型是A
        //6、匿名内部类的底层实现：
        /*
            class Outer04$ implement A{
                public void cry() {
                System.out.println(&quot;老虎在叫&quot;);
                }
            }
         */
        //7、jdk在底层创建匿名内部类Outer04$1,立马就创建了Outer04$01实例，并且把地址返回
        //8、匿名内部类使用一次就不再使用
        A tiger = new Tiger(){
            public void cry() {
                System.out.println(&quot;老虎在叫&quot;);
            }
        };
        tiger.cry();
//        A tiger = new Tiger();
//        tiger.cry();
    }
}

interface A{//接口
    public void cry();
}

class Tiger implements A{
    @Override
    public void cry() {
        System.out.println(&quot;老虎在叫&quot;);
    }
}
</code></pre><p><strong>注意事项：</strong>（与局部内部类类似）</p><ol><li>语法比较不一样，既有定义类的特征，也有创建对象的特征。</li><li>可以直接访问外部类的所有成员，包含私有成员</li><li>不能添加访问修饰符，因为这是一个局部变量，可以使用<code>final</code>，局部变量可以使用<code>final</code></li><li><strong>作用域：仅仅在定义它的方法或者代码块中</strong></li><li>外部其他类—不能访问----&gt;局部内部类</li><li>如果外部类与局部内部类的成员重名时，遵循就近访问原则，<strong>如果想访问外部类的成员可以使用[外部类名.this.成员]去访问</strong></li></ol><p><strong>实践：</strong></p><pre><code class="language-java">public class AnonymousClassPractice {
    public static void main(String[] args) {
        //1、将匿名内部类直接当做实参传入函数当中
        f1(new Fot() {//软编码模式
            @Override
            public void show() {
                System.out.println(&quot;匿名内部类重写show方法&quot;);
            }
        });
        //正常实现,比较麻烦
        Example example = new Example();
        f1(example);
    }

    public static void f1(Fot fot){
        fot.show();
    }
}

interface Fot{
    void show();
}

//硬编码模式
class Example implements Fot{
    @Override
    public void show() {
        System.out.println(&quot;普通类重写show方法&quot;);
    }
}
</code></pre><h5><a id="4_926"></a>（4）成员内部类</h5><p>成员内部类是创建在外部类的成员位置，没有<code>static</code>修饰</p><p><strong>注意事项</strong>：</p><ol><li>可以直接访问外部类的所有成员，包含私有成员</li><li>可以添加任意的修饰符<code>（public、protected、private、默认）</code>，可以认为这个类就是一个成员</li><li>作用域是和其他类的成员一样，是整个类体</li><li>成员内部类-----访问-----&gt;外部类成员（比如：属性）【访问方式：直接访问】</li><li>外部类------访问------&gt;成员内部类【访问方式：创建对象，再访问】</li><li>外部其他类-----访问-----&gt;成员内部类【两种方式：外部类名.new 内部类名，或者外部类名创建一个方法返回内部类】</li><li>如果外部类和内部类的成员重名时，内部类访问遵循就近原则，如果想访问外部类的成员，可以使用（外部类名.this.成员）去访问</li></ol><p><strong>举例：</strong></p><pre><code class="language-java">public class MemberInnerClass {
    public static void main(String[] args) {
        Outer08 outer08 = new Outer08();
        outer08.t1();

        //外部其他类，访问成员内部类的两种种方式；
        //第一种方式：把内部类当做外部类的一个成员来使用
        Outer08.Inner08 inner08 = outer08.new Inner08();
        inner08.say();

        //第二种方式，在Outer里面创建一个方法，这个方法返回一个内部类地址
        Outer08.Inner08 inner081 = outer08.getInner08Instance();
        inner081.say();

    }
}

class Outer08{
    private int n1 = 10;
    public String name = &quot;张三&quot;;
    //1、内部类是定义在外部类的成员位置
    //2、可以用public、private、protected修饰
    //3、作用域在整个类体
    class Inner08{//成员内部类
        public void say(){
            //4、可以访问外部类的所有成员，包含私有的
            System.out.println(&quot;n1 = &quot;+n1 + &quot; name = &quot;+name);
        }
    }

    public void t1(){
        //5、外部类使用内部类，创建对象，使用他的成员即可
        Inner08 inner08 = new Inner08();
        inner08.say();
    }

    public Inner08 getInner08Instance(){
        return new Inner08();
    }
}
</code></pre><h5><a id="5_985"></a>（5）静态内部类</h5><p>静态内部类是定义在外部类的成员位置，并且有<code>static</code>修饰，与成员内部类基本没有区别</p><p><strong>注意事项：</strong></p><ol><li>可以直接访问外部类的所有成员，包含私有成员</li><li>可以添加任意的修饰符<code>（public、protected、private、默认）</code>，可以认为这个类就是一个成员</li><li>作用域是和其他类的成员一样，是整个类体</li><li>成员内部类-----访问-----&gt;外部类成员（比如：属性）【访问方式：直接访问】</li><li>外部类------访问------&gt;成员内部类【访问方式：创建对象，再访问】</li><li>外部其他类-----访问-----&gt;成员内部类【两种方式：外部类名.new 内部类名，或者外部类名创建一个方法返回内部类】</li><li>如果外部类和内部类的成员重名时，内部类访问遵循就近原则，如果想访问外部类的成员，可以使用（外部类名.成员）去访问 <strong>【不需要加this】</strong></li></ol></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const h=t(a,[["render",s]]);export{m as __pageData,h as default};
