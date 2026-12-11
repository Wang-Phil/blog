import{_ as o,o as t,c as a,a2 as e}from"./chunks/framework.DZ4hGonn.js";const r="/blog/assets/f4992a5afec52dddfb890153.Ccr4GwIj.png",i="/blog/assets/7ab33182f9f482357919f882.H-AFXCvQ.png",s="/blog/assets/172176136aaacb0319f6062c.DhGAzRA5.png",l="/blog/assets/26b0f9d81281bb834af469ac.CYot50EJ.png",g="/blog/assets/1c706aea294b30b608294cdc.Dj3BZ1ZE.png",d="/blog/assets/f97aee89d37cbef990a09739.4Rj4eLDn.png",c="/blog/assets/4a1774fa89b609ed72238a07.Opt0PoGq.png",S=JSON.parse('{"title":"Java面向对象（初级）","description":"","frontmatter":{"title":"Java面向对象（初级）","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/135162765","date":"2023-12-22 23:20:55"},"headers":[],"relativePath":"tech/csdn/135162765.md","filePath":"tech/csdn/135162765.md","lastUpdated":1797005230000}'),p={name:"tech/csdn/135162765.md"};function u(h,n,m,b,_,v){return t(),a("div",null,[...n[0]||(n[0]=[e('<h1 id="java面向对象-初级" tabindex="-1">Java面向对象（初级） <a class="header-anchor" href="#java面向对象-初级" aria-label="Permalink to &quot;Java面向对象（初级）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/135162765" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>面向对象编程(基础)</h3><ul><li><p><strong>面向对象编程（OOP）<strong>是一种编程范式，它强调程序设计</strong>是围绕对象、类和方法构建的</strong>。在面向对象编程中，程序被组织为一组对象，这些对象可以互相传递消息。面向对象编程的核心概念包括<strong>封装、继承和多态。</strong></p></li><li><p>相对应的，面向对象编程的对立面可以说是<strong>面向过程编程</strong>（Procedural Programming）。在面向过程编程中，程序主要由一系列的步骤或过程组成，<strong>更加侧重于顺序执行</strong>。与面向对象编程不同，面向过程编程没有对象的概念，而是专注于如何分解问题和编写独立的函数来解决它们。</p></li></ul><p><strong>两者对比：</strong></p><div class="table-box"><table><thead><tr><th><strong>特征</strong></th><th><strong>面向过程编程</strong></th><th><strong>面向对象编程</strong></th></tr></thead><tbody><tr><td><strong>组织方式</strong></td><td>注重顺序执行，数据和功能分离</td><td>数据和功能被组织成对象</td></tr><tr><td><strong>可维护性</strong></td><td>较差，修改可能需要涉及多个部分</td><td>更好，通过封装和抽象降低耦合度</td></tr><tr><td><strong>可重用性</strong></td><td>较差，函数通常与特定问题耦合</td><td>更高，对象和类的概念提高了代码的重用性</td></tr><tr><td><strong>可扩展性</strong></td><td>较差，添加新功能可能需要对多处进行修改</td><td>更强，继承和多态特性使得修改和扩展更为容易</td></tr><tr><td><strong>代码复杂度</strong></td><td>高，数据和功能交织在一起，难以理解和维护</td><td>低，通过对象的封装和抽象，代码结构更清晰</td></tr><tr><td><strong>适用场景</strong></td><td>小型、直接问题的解决</td><td>大型、复杂问题的解决</td></tr></tbody></table></div><p><strong>面向对象编程比面向过程编程可以适用更加复杂的场景。</strong></p><h4><a id="t1"></a><a id="1_21"></a>1、类与对象</h4><p>类是一种数据类型，是<strong>抽象、泛指的概念</strong>，定义了对象的<strong>属性和行为</strong>，但是并不是一个具体的实体。一个类可以有多个对象。并<strong>不占用空间</strong>。</p><p>对象是一个类的<strong>具体的实例</strong>，拥有类描述的特征和行为。<strong>占据内存空间</strong>。</p><p><img src="'+r+'" alt="在这里插入图片描述" loading="lazy"></p><p><strong>对象在内存中的存储方式：</strong></p><p><img src="'+i+`" alt="" loading="lazy"></p><ol><li><strong>栈： 一般存放的是基本的数据类型（局部变量）</strong></li><li><strong>堆：存放的是对象（数组、<code>Person</code>等）</strong></li><li><strong>方法区：常量池（常量，比如字符串），类的加载信息。</strong></li></ol><h5><a id="1_39"></a>（1）属性/成员变量/字段</h5><p>属性是<strong>类的一个组成部分</strong>，一般是基本数据类型,也可是引用类型(对象，数组)。比如我们前面定义猫类的int age 就是属性</p><p><strong>属性的定义语法同变量，示例：访问修饰符 属性类型 属性名;</strong></p><p>共有四种访问修饰符：<code>public</code>, <code>proctected</code>, <code>默认</code>, <code>private</code></p><p>属性如果<strong>不赋值，有默认值</strong>，规则和数组一致。具体说: <code>int 0</code>，<code>short 0</code>, <code>byte 0</code>, <code>long 0</code>, <code>float 0.0\`\`,double 0.0</code>，<code>char \\u0000</code>，<code>boolean false</code>，<code>String null</code></p><p><strong>举例：</strong></p><pre><code class="language-java">class person{
    //四个属性：性别，姓名，年龄，存款
    String name;
    int age;
    double stroage;
    boolean gender;
}
</code></pre><h5><a id="2__61"></a>(2) 创建对象</h5><ol><li><p>先声明，再创建</p><pre><code class="language-java">//1、先声明再创建
Person xiaoming;
xiaoming = new Person();
</code></pre></li><li><p>直接创建</p><pre><code class="language-java">//2、直接创建
Person xiaoming = new Person();
</code></pre></li></ol><h5><a id="3_78"></a>(3)访问对象的属性</h5><p>基本语法<br> 对象名<code>.</code>属性名;</p><pre><code class="language-java">//访问属性
xiaoming.name;
xiaoming.age;
xiaoming.stroage;
</code></pre><h4><a id="t2"></a><a id="2_92"></a>2、成员方法</h4><p>Java中的成员方法是指属于类或对象的函数，用于执行特定的操作或者返回特定的数值。它们可以访问类的属性和其他方法。</p><h5><a id="1_96"></a>（1）方法调用机制</h5><p><strong>方法调用机制：执行方法或者函数时，会开辟一个独立的空间。</strong></p><p><img src="`+s+`" alt="在这里插入图片描述" loading="lazy"></p><h5><a id="2_103"></a>（2）成员方法的好处</h5><ol><li>可以提高代码的复用性</li><li>将实现的细节封装起来，可以供其他用户调用</li></ol><h5><a id="3_108"></a>（3）成员方法定义</h5><blockquote><p>访问修饰符 返回数据类型 方法名（形参列表）{</p><p>语句：</p><p>return 返回值；</p><p>}</p></blockquote><p><strong>示例：</strong></p><pre><code class="language-java">   public void f3(String s, int n){
        int m = n;
        return;			//没有返回值
    }
}
</code></pre><h5><a id="4_128"></a>（4）类定义完善</h5><p><img src="`+l+`" alt="在这里插入图片描述" loading="lazy"></p><h4><a id="t3"></a><a id="3_134"></a>3、成员方法传参机制</h4><ul><li><p>基本数据类型：采用的事值传递（值拷贝），<strong>形参改变不影响实参。</strong></p></li><li><p>引用数据类型：引用类型传递的是地址**（传递的也是值，但是是地址的值），可以通过形参影响实参。**</p><pre><code class="language-java">    public static void main(String args[]){
        //引用传参，传递的是地址，拷贝了一份地址的值
        Person xiaoming = new Person();
        xiaoming.name = &quot;小明&quot;;
        xiaoming.stroage = 1202.23;
        xiaoming.f3(xiaoming);
        //虽然穿进的f3将xiaoming置为空了，但是外面的xiaoming不影响，只是在新的栈空间拷贝了一份地址。
        System.out.println(&quot;xiaoming&quot;+xiaoming.stroage);
    }
}
class Person{
    String name;
    double stroage;
    public void f3(Person xiaoming){
        xiaoming = null;
    }
</code></pre></li></ul><h4><a id="t4"></a><a id="4overload_161"></a>4、overload（方法重载）</h4><h5><a id="1_163"></a>（1）概念</h5><p>​ <strong>java方法重载指的是在同一个类中可以有多个方法具有相同的名称，但参数列表不同的情况。参数列表可以包括参数的类型、数量或顺序。</strong></p><h5><a id="2_167"></a>（2）优点</h5><ul><li><strong>代码可读性和易用性</strong>：相同方法名结合不同的参数类型或数量可以简化代码并提高易用性。</li><li><strong>灵活性</strong>：允许处理不同类型或数量的输入。</li><li><strong>避免命名冲突</strong>：避免为不同功能编写相似但不同的方法名。</li><li><strong>代码复用</strong>：通过重载方法，可以避免为每个略有不同的情况编写新的方法，提高了代码的复用性。</li></ul><h5><a id="3_174"></a>（3）举例</h5><pre><code class="language-java">public class MathHelper {
    // 重载的方法1：计算两个整数之和
    public int add(int a, int b) {
        return a + b;
    }

    // 重载的方法2：计算三个整数之和
    public int add(int a, int b, int c) {
        return a + b + c;
    }

    // 重载的方法3：计算两个小数之和
    public double add(double a, double b) {
        return a + b;
    }
}
</code></pre><h5><a id="4_195"></a>（4）注意事项</h5><ul><li>方法名必须相同</li><li>形参列表，必须不同，（形参类型或者个数或者顺序，至少一样不同，参数名没有要求）</li><li>返回类型，没有要求</li></ul><h4><a id="t5"></a><a id="5_203"></a>5、可变参数</h4><h5><a id="1_205"></a>（1）概念</h5><p><strong>可变参数允许方法接受不定数量的参数。在 <code>Java</code> 中，使用省略号 <code>...</code> 来表示可变参数。这些参数被封装为数组，并且只能出现在方法参数列表的最后。</strong></p><h5><a id="2__209"></a>（2） 基本语法</h5><p>基本的语法：</p><pre><code class="language-java">javaCopy codepublic void methodName(DataType... parameterName) {
    // 方法体
}
</code></pre><p>其中：</p><ul><li><code>methodName</code> 是方法的名称。</li><li><code>DataType</code> 是可变参数的数据类型。它可以是任何数据类型，甚至可以是自定义的类。</li><li><code>parameterName</code> 是可变参数的名称。习惯上使用复数形式，如 <code>numbers</code>、<code>values</code> 等，但也可以使用其他合适的名称。</li><li><code>...</code> 表示可变参数的语法。</li></ul><h5><a id="3_226"></a>（3）举例</h5><pre><code class="language-java">public class MyClass {
    public void printValues(String... values) {
        for (String value : values) {
            System.out.println(value);
        }
    }

    public static void main(String[] args) {
        //可变参数
        MyClass obj = new MyClass();
        obj.printValues(&quot;Hello&quot;, &quot;World&quot;);
        obj.printValues(&quot;Java&quot;, &quot;is&quot;, &quot;awesome&quot;);
        obj.printValues(); // 可以不传入任何参数
    }
}
</code></pre><h5><a id="4_246"></a>（4）注意事项</h5><ol><li>可变参数实参可以为0个或者多个</li><li>可变参数的实参可以为数组</li><li><strong>可变参数的本质就是数组</strong></li><li>可变参数可以和普通类型参数一起放在形参列表，<strong>但是必须保证可变参数在最后面</strong></li><li><strong>一个形参列表当中只可以出现一个可变参数</strong></li></ol><h4><a id="t6"></a><a id="6_256"></a>6、作用域</h4><h5><a id="1_258"></a>（1）基本概念</h5><p>在java中，变量主要有两种，一种是<strong>属性（类里面的成员，也可以成为全局变量）变量</strong>一种是<strong>局部变量</strong>。一般的<strong>局部变量</strong>是指定义在<strong>成员方法中的变量</strong>，作用域是定义的代码块中，<strong>随着代码块的执行而创建，随着代码块的结束而销毁。</strong>。全局变量，一般是指属性，作用域为整个类。<strong>伴随着对象的创建而创建，对象的销毁而销毁。</strong></p><h5><a id="2_262"></a>（2）异同点</h5><ol><li><strong>声明位置</strong>： <ul><li><strong>属性变量（成员变量）</strong>：定义在类中，但在任何方法、构造函数或块之外。</li><li><strong>局部变量</strong>：定义在方法、构造函数或块内部。</li></ul></li><li><strong>作用域</strong>： <ul><li><strong>属性变量（成员变量）</strong>：整个类可见，或者其他类使用（通过对象调用）。</li><li><strong>局部变量</strong>：仅在所属的方法、构造函数或块中可见。</li></ul></li><li><strong>默认值</strong>： <ul><li><strong>属性变量（成员变量）</strong>：如果未显式初始化，会有默认值。</li><li><strong>局部变量</strong>：必须在使用之前显式初始化，没有默认值，否则会产生编译错误。</li></ul></li><li><strong>生命周期</strong>： <ul><li><strong>属性变量（成员变量）</strong>：对象创建至销毁。</li><li><strong>局部变量</strong>：方法执行期间。</li></ul></li><li><strong>修饰符<code>（public，private，protected，默认）</code>：</strong><ul><li><strong>属性变量（成员变量）</strong>：可以加修饰符。</li><li><strong>局部变量</strong>：不可以加修饰符。</li></ul></li></ol><p>全局变量和局部变量<strong>可以重名，访问的原则是就近原则。</strong></p><h5><a id="3__282"></a>（3） 举例</h5><pre><code class="language-java">public class Example {
        // 属性变量（成员变量）
        private int memberVariable;
    public void someMethod() {
        // 局部变量
        int localVar = 10;
        System.out.println(memberVariable); // 成员变量在类的任何方法中可见
        System.out.println(localVar); // 局部变量仅在 someMethod() 方法中可见
    }

    public void anotherMethod() {
        // 局部变量
        int anotherLocalVar = 20;
        // System.out.println(localVar); // 这里会产生编译错误，局部变量 localVar 不可见
        System.out.println(anotherLocalVar);
    }
}
</code></pre><h4><a id="t7"></a><a id="7_306"></a>7、构造器（构造方法）</h4><p>构造类是类的一种特殊方法，主要作用就是完成对新对象的初始化。</p><h5><a id="1_310"></a>（1）概念</h5><p>构造器用于在创建对象时进行初始化。构造器的<strong>名称必须与类名完全相同</strong>，并且<strong>没有返回类型，<strong>甚至不是 <code>void</code> 类型。它们的主要作用是</strong>初始化新创建的对象</strong>，并且在使用 <code>new</code> 关键字实例化对象时被自动调用。</p><h5><a id="2__314"></a>（2) 特点</h5><ol><li><strong>与类同名</strong>：构造器的名称必须与类名完全相同。</li><li><strong>没有返回类型</strong>：与普通方法不同，构造器没有返回类型。</li><li><strong>自动调用</strong>：在使用 <code>new</code> 关键字创建对象时，构造器会自动被调用。</li><li><strong>重载：</strong> 一个类可以定义多个不同的构造器</li><li><strong>默认构造器：</strong> 如果没有定义构造器，系统会自动生成一个默认的无参的构造器</li><li><strong>覆盖默认构造器</strong>：一旦自己定义了一个新的构造器，默认的构造器就被覆盖了，<strong>除非自己显示定义一下</strong>。即：<code>Dog(){}</code></li></ol><h5><a id="3_323"></a>(3)举例</h5><pre><code class="language-java">public class Car {
    private String make;
    private String model;
    private int year;

    // 构造器1：接受三个参数
    public Car(String make, String model, int year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    // 构造器2：接受两个参数（默认年份为0）
    public Car(String make, String model) {
        this.make = make;
        this.model = model;
        this.year = 0; // 默认年份为0
    }

    // 构造器3：接受一个参数（默认制造商为Unknown，型号为Unknown，年份为0），无参构造器，显示定义
    public Car() {
        this.make = &quot;Unknown&quot;;
        this.model = &quot;Unknown&quot;;
        this.year = 0;
    }

    // 其他方法
    public void displayDetails() {
        System.out.println(&quot;Make: &quot; + make + &quot;, Model: &quot; + model + &quot;, Year: &quot; + year);
    }

    public static void main(String[] args) {
        // 使用不同的构造器创建对象
        Car car1 = new Car(&quot;Toyota&quot;, &quot;Corolla&quot;, 2022);
        Car car2 = new Car(&quot;Honda&quot;, &quot;Civic&quot;);
        Car car3 = new Car();

        // 显示对象的属性信息
        car1.displayDetails();
        car2.displayDetails();
        car3.displayDetails();
    }
}
</code></pre><h5><a id="4_371"></a>（4）对象创建的流程</h5><p><strong>代码如下：</strong></p><pre><code class="language-java">//类person
class Person{
    int age = 90;
    String name;
    
    //构造器
    Person(String n, int a){
        name = n;       //给属性赋值
        age = a;
    }
}

Person p = new Person(&quot;小明&quot;, 20);
</code></pre><p><strong>流程分析如下：</strong></p><ol><li>加载Person类信息(Person.class)，只会加载一次</li><li>在堆中分配空间（地址）</li><li>完成对象的初始化 <ol><li>第一步：默认初始化，<code>age = 0， name = null</code>;</li><li>第二步： 显式初始化，<code>age = 90， name = null</code></li><li>第三步：构造器初始化，<code>age = 20， name = 小明</code></li></ol></li><li>在对象在堆中的地址，返回给<code>p</code>（p是对象名，也可以理解成对象的引用）</li></ol><p><strong>到目前为止，类的定义如下：</strong><br><img src="`+g+'" alt="在这里插入图片描述" loading="lazy"></p><h4><a id="t8"></a><a id="8this_408"></a>8、this</h4><h5><a id="1_410"></a>（1）概念</h5><p><code>java</code> 虚拟机会给每个对象分配<code>this</code>,<code>this</code> 可以在类的方法中引用当前对象的实例。例如，在类的方法内部使用 <code>this</code> 可以访问当前对象的属性和方法。</p><h5><a id="2_414"></a>（2）内存理解</h5><p><code>this</code>可以理解为一个当前对象，存在当前对象的堆内存当中，**这个对象指向的地址就是本身对象所处的地址。**如下图所示：<br><img src="'+d+`" alt="在这里插入图片描述" loading="lazy"></p><h5><a id="3_420"></a>（3）举例</h5><pre><code class="language-java">public class changeKind {
    public static void main(String args[]){
        Person p = new Person(&quot;小明&quot;, 20);
        //hashcode可以近似表示对象的地址，可以输出this和当前对象的hashcode看看对象是否一样
        System.out.println(&quot;person的地址：&quot;+p.hashCode());
        //输出：person的地址：1163157884
        p.info();
        //输出：小明当前对象的hashcode是1163157884，与前面的相同
        //说明this指向当前对象，哪个对象调用，this就代表哪个对象
    }
}
//类person
class Person{
    int age = 90;
    String name;
    //构造器
    Person(String n, int a){
        name = n;       //给属性赋值
        age = a;
    }
    public void info(){
        System.out.println(this.name+&quot;当前对象的hashcode是&quot;+this.hashCode());
    }
}
</code></pre><h5><a id="4_449"></a>（4）注意事项</h5><ol><li><p><code>this</code>关键字<strong>可以访问本类的属性，方法和构造器</strong></p></li><li><p><code>this</code>可以用来<strong>区分当前类的属性和局部变量</strong></p></li><li><p>访问成员方法的语法：<code>this.方法名（参数列表）</code>;</p></li><li><p>访问构造器语法：this(参数列表);注意只能在构造器中使用 <strong>（在构造器中访问另外一个构造器，必须放在构造器的第一条语句）</strong></p><pre><code class="language-java">class T{
    public  T(){
        //必须放在构造器的第一条语句，在一个构造器中访问另外一个构造器
        this(&quot;jack&quot;,100);
        System.out.println(&quot;T()构造器&quot;);
    }

    public T(String name, int age){
        System.out.println(&quot;T(String name, int age)构造器&quot;);
    }
}
</code></pre></li><li><p><strong><code>this</code>不能在类定义的外部使用，只能在类定义的方法中使用。</strong></p></li></ol><h4><a id="t9"></a><a id="9_477"></a>9、递归</h4><p>​ <strong>递归的重要规则：</strong></p><ol><li>执行一个方法时，就会创建一个<strong>新的受保护的独立空间</strong>（栈空间）</li><li>方法的<strong>局部变量是独立</strong>的，不会相互影响</li><li>如果方法中使用的是<strong>引用类型的变量（比如：数组，对象），就会共享该引用类型的数据</strong></li><li>递归<strong>必须向退出条件逼近（递归出口）</strong>，否则就是无限递归，出现栈溢出的情况</li><li>当一个方法执行完毕，或者遇到<code>return</code>，就会返回，<strong>遵守谁调用，就会将结果返回给谁</strong>。当方法执行完毕或者返回时，该方法也就执行完毕了。</li></ol><p><strong>举例：</strong></p><p><img src="`+c+'" alt="在这里插入图片描述" loading="lazy"></p></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>',5)])])}const y=o(p,[["render",u]]);export{S as __pageData,y as default};
