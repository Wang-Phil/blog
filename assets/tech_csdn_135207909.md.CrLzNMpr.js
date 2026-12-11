import{_ as n,o as e,c as a,a2 as o}from"./chunks/framework.DZ4hGonn.js";const i="/blog/assets/f2cae1a181e1ad9327cff222.D1bsQWVD.png",h=JSON.parse('{"title":"java面向对象编程（中级）","description":"","frontmatter":{"title":"java面向对象编程（中级）","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/135207909","date":"2023-12-25 20:00:57"},"headers":[],"relativePath":"tech/csdn/135207909.md","filePath":"tech/csdn/135207909.md","lastUpdated":1797005230000}'),l={name:"tech/csdn/135207909.md"};function d(r,t,s,c,p,u){return e(),a("div",null,[...t[0]||(t[0]=[o(`<h1 id="java面向对象编程-中级" tabindex="-1">java面向对象编程（中级） <a class="header-anchor" href="#java面向对象编程-中级" aria-label="Permalink to &quot;java面向对象编程（中级）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/135207909" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>面向对象编程（中级）</h3><h4><a id="t1"></a><a id="1_1"></a>1、包</h4><h5><a id="1__3"></a>（1） 什么是包？</h5><p>在Java中，包<code>（Package）</code>是用于组织和管理类以及其他<code>Java</code> 程序元素的一种机制。它是一种命名空间，可以将相关的类和接口组织在一起。Java<code>包通常对应着目录结构</code>。例如，<code>com.example.myapp</code> 包可能对应着文件系统中的 <code>com/example/myapp</code> 文件夹，类文件会按照包名的层次结构存储在相应的文件夹中。</p><h5><a id="2__7"></a>（2） 包的三大作用</h5><ol><li><p>区分相同名字的类</p></li><li><p>当类很多时，可以很好的管理类（比如<code>Java</code> 的<code>API</code> 官方文档）</p></li><li><p>控制访问的范围。</p><p>​ Java中的访问修饰符（如 <code>public</code>、<code>protected</code>、<code>private</code>、默认访问控制符等）可用于限制类和接口在包内的可见性。类和接口可以在同一包中直接访问彼此，但在其他包中，要想访问就需要使用合适的访问修饰符。</p></li></ol><h5><a id="3__17"></a>（3） 包的基本语法</h5><pre><code class="language-java">package com.example.myapp;
说明：
    1、packege 关键字，表示打包
    2、com.myapp 表示包的名字
</code></pre><h5><a id="4_26"></a>（4）包的本质</h5><p>​ 包的本质就是创建不同的文件夹/目录，来保存类文件</p><h5><a id="5_30"></a>（5）包的命名</h5><blockquote><p>只能包含数字、字母、下划线、小圆点，不能是数字开头，不能是关键字或者保留字</p><p>一般是小写字母加上小圆点</p><p>比如：com.sina.crm.user</p></blockquote><h5><a id="6__38"></a>(6) 常用的包</h5><ol><li><code>java.lang.*</code> 是<code>java</code>的基本包，默认引用，不需要再引入</li><li><code>java.util.*</code> 系统提供的工具包，工具类，比如 <code>Scanner</code></li><li><code>java.net.*</code> 网络包，用于网络的开发</li><li><code>java.awt.*</code> java的界面开发，GUI</li></ol><h5><a id="7__45"></a>（7） 引用包</h5><pre><code class="language-java">//引用包的语法：import+包的名字
import java.util.Scanner;       //只是引用一个类Scanner
import java.util.*;             //引用java.util的所有包（不建议）
</code></pre><h4><a id="t2"></a><a id="2_55"></a>2、访问修饰符</h4><h5><a id="1_57"></a>（1）基本介绍</h5><p><strong>Java 中有四种访问修饰符：</strong></p><ol><li><strong><code>public</code>（公共）</strong>： <ul><li>公共访问修饰符表示任何类都可以访问该成员（类、方法、变量等）。</li><li>在同一个包中或其他包中的任何类都可以访问公共成员。</li></ul></li><li><strong><code>private</code>（私有）</strong>： <ul><li>私有访问修饰符表示只有在声明它的类内部才能访问该成员。</li><li>私有成员对于同一个包中的其他类是不可见的。</li></ul></li><li><strong><code>protected</code>（受保护）</strong>： <ul><li>受保护访问修饰符允许同一个包内的类和该类的子类访问成员。</li><li>对于其他包中的类来说，只有在它是该类的子类时才能访问受保护成员。</li></ul></li><li><strong>默认（包级私有，默认）</strong>： <ul><li>如果没有指定任何访问修饰符（不使用 <code>public</code>、<code>private</code> 或 <code>protected</code>），则该成员将具有默认访问权限。</li><li>默认访问权限意味着只有同一个包内的其他类能够访问这个成员。</li></ul></li></ol><h5><a id="2_74"></a>（2）访问修饰符的访问范围</h5><div class="table-box"><table><thead><tr><th>访问级别</th><th>访问控制修饰符</th><th>同类</th><th>同包</th><th>子类</th><th>不同包</th></tr></thead><tbody><tr><td>公开</td><td><code>public</code></td><td>√</td><td>√</td><td>√</td><td>√</td></tr><tr><td>受保护</td><td><code>protected</code></td><td>√</td><td>√</td><td>√</td><td>×</td></tr><tr><td>默认</td><td>没有修饰符</td><td>√</td><td>√</td><td>×</td><td>×</td></tr><tr><td>私有</td><td><code>private</code></td><td>√</td><td>×</td><td>×</td><td>×</td></tr></tbody></table></div><h5><a id="3__83"></a>（3） 注意事项</h5><ol><li>修饰符可以修饰类中的属性，成员方法和类</li><li>只有默认和<code>public</code>才能修饰类</li><li>访问方法的访问规则和属性一样</li></ol><h4><a id="t3"></a><a id="3_91"></a>3、面向对象编程三大特征介绍</h4><p>面向对象的三大特征：封装、继承、多态</p><ol><li><strong>封装（Encapsulation）</strong>： <ul><li>封装是指将数据和操作数据的方法（即行为）捆绑在一起，并限制对外部的访问。</li><li>通过封装，对象的内部细节对外部是隐藏的，只暴露必要的接口来与对象交互。</li><li>这种机制提高了安全性，并且使得更容易维护和修改代码，因为改变对象内部实现不会影响外部代码。</li></ul></li><li><strong>继承（Inheritance）</strong>： <ul><li>继承是指一个类（子类）可以通过继承另一个类（父类）的特性和行为。</li><li>子类可以继承父类的属性和方法，而且还可以在此基础上添加新的属性和方法。</li><li>继承支持代码重用和层次化，使得代码更具扩展性和灵活性。</li></ul></li><li><strong>多态（Polymorphism）</strong>： <ul><li>多态性是指同一个方法在不同的对象上可以具有不同的行为。</li><li>在面向对象编程中，多态性通常表现为子类对象可以被当做父类对象对待。这允许在不同对象上使用相同的方法名进行操作，但实际调用的方法可能会因对象类型的不同而有所不同。</li><li>多态性提高了代码的灵活性和可扩展性，同时使代码更易于重用。</li></ul></li></ol><h4><a id="t4"></a><a id="4_108"></a>4、封装</h4><p>封装是指将数据和操作数据的方法（即行为）捆绑在一起，并限制对外部的访问。</p><h5><a id="1_112"></a>（1）封装的步骤</h5><p>封装的步骤通常包括：</p><ol><li><strong>数据声明为私有（Private Data Declaration）</strong>： <ul><li>将类的数据成员声明为私有（private），这样它们只能在类的内部访问，外部无法直接访问这些数据。</li><li>通过将数据设为私有，可以<strong>防止外部直接访问和修改数据，确保数据的安全性。</strong></li></ul></li><li><strong>提供公共方法（Provide Public Methods）</strong>： <ul><li>通过公共方法（getter 和 setter 方法）来<strong>间接访问和修改私有数据。getter 方法用于获取数据的值，setter 方法用于设置数据的值。</strong></li><li>公共方法提供了外部访问数据的接口，使得外部类可以通过这些方法与对象进行交互。</li></ul></li></ol><h5><a id="2_123"></a>（2）举例</h5><pre><code class="language-java">public class Person {
    private String name; // 将数据声明为私有

    // 提供公共方法来访问和修改私有数据
    public String getName() {
        return name; // getter 方法用于获取数据
    }

    public void setName(String newName) {
        this.name = newName; // setter 方法用于设置数据
    }
}
</code></pre><h4><a id="t5"></a><a id="5_142"></a>5、继承</h4><p>继承是指一个类（子类）可以通过继承另一个类（父类）的特性和行为。继承支持代码重用和层次化，使得代码更具扩展性和灵活性。</p><h5><a id="1__146"></a>(1) 继承的基本语法</h5><ul><li>通过<code>extends</code>继承父类的成员变量和方法</li><li>子类会自动拥有父类定义的属性和方法</li></ul><pre><code class="language-java">// 父类（基类、超类）
class Parent {
    // 父类的成员变量和方法
}

// 子类（派生类）继承父类（基类）
class Child extends Parent {
    // 子类新增的成员变量和方法
}

</code></pre><h5><a id="2_164"></a>（2）注意事项和细节</h5><ol><li><p>子类继承了父类<strong>所有的属性和方法</strong>，非私有的属性和方法可以直接访问，但是父类私有的方法和属性不能直接访问，需要父类提供公共的方法去访问</p></li><li><p>子类必须调用父类的构造器， 完成父类的初始化</p></li><li><p>当创建子类对象时，不管使用子类的哪个构造器，默认情况下<strong>总会去调用父类的无参构造器</strong>，如果父类没有提供无参构造器，则必须在<strong>子类的构造器中用<code>super</code> 去指定使用父类的哪个构造器完成对父类的初始化工作</strong>，否则编译不通过。</p></li><li><p>如果希望指定去调用父类的某个构造器，则显式的调用一下: <code>super</code>(参数列表)</p></li><li><p><code>super</code> 在使用时，<strong>必须放在构造器第一行</strong>(<code>super</code> 只能在构造器中使用)</p></li><li><p><code>super()</code> 和<code>this()</code> 都只能放在构造器第一行，因此这<strong>两个方法不能共存在一个构造器</strong></p></li><li><p><code>java</code> 所有类都是<code>Object</code> 类的子类, <code>Object</code> 是所有类的基类.</p></li><li><p>父类构造器的调用不限于直接父类！将一直往上追溯直到Object 类(顶级父类)</p></li><li><p>子类最多只能继承一个父类(指直接继承)，即<code>java</code> 中是<strong>单继承机制。</strong><br> 思考：如何让A 类继承B 类和C 类？ 【A 继承B， B 继承C】</p></li><li><p>不能滥用继承，子类和父类之间必须满足is-a 的逻辑关系</p><pre><code class="language-java">Person is a Music  //不合理
Father is a Person //合理
</code></pre></li></ol><h5><a id="3_192"></a>（3）继承的本质（重要）</h5><ol><li>首先会调用<code>Object</code> 的构造器，然后是<code>GrandPa</code> 的构造器，然后是<code>Father</code> 的构造器，最后才是<code>Son</code> 的构造器</li><li>当子类对象创建好之后，<strong>是一种查找的关系</strong></li></ol><p><img src="`+i+`" alt="在这里插入图片描述" loading="lazy"></p><p><strong>代码如下：</strong></p><pre><code class="language-java">/**
 * 讲解继承的本质
 */
public class ExtendsTheory {
    public static void main(String[] args) {
        Son son = new Son();
        //按照查找关系来返回信息
        //(1)首先看子类是否有该属性，如果子类有这个属性，并且可以访问，则返回信息
        //(2)如果子类没有这个属性，就看父类有咩有属性（如果有并且可以访问，则返回信息）
        //(3)如果父类没有，就按照（2）的规则，继续往上找上级的父类，直到object类
        System.out.println(son.name);   //返回是大头儿子
        System.out.println(son.age);    //返回是39
        System.out.println(son.hobby);  //返回的是旅游
    }
}

class GrandPa{
    String name = &quot;大头爷爷&quot;;
    String hobby = &quot;旅游&quot;;
}
class Father extends GrandPa{
    String name = &quot;大头爸爸&quot;;
    int age = 39;
}
class Son extends Father{
    String name = &quot;大头儿子&quot;;

}
</code></pre><h4><a id="t6"></a><a id="6_233"></a>6、多态</h4><p>它允许不同类的对象对同一消息作出不同的响应。多态性是通过“一个接口，多种实现”来实现的。多态可以表现为方法的多态和对象的多态。</p><h5><a id="1_237"></a>（1）方法的多态</h5><ul><li>方法重载（Overloading） <ul><li>编译时多态是通过方法重载实现的，即在编译阶段确定调用哪个方法，根据方法名和参数列表来区分不同的方法。</li></ul></li><li>方法重写（Overriding） <ul><li>运行时多态是通过方法重写实现的，即在运行时确定调用哪个方法，根据对象的实际类型来决定方法的调用。</li></ul></li></ul><h5><a id="2_244"></a>（2）对象的多态（核心、重点、困难）</h5><ol><li>一个对象的编译类型和运行类型可以不一致</li><li>编译类型在定义对象时，就确定了，不能改变</li><li>运行类型是可以改变的</li><li>编译类型看定义时 <code>=</code>的左边，运行类型看 <code>=</code>的右边</li></ol><blockquote><p>Animal animal = new Dog() 解释：animal编译类型是Animal，运行类型是Dog</p><p>animal = new Cat(); 解释：Animal的运行类型变成了Cat，但是编译类型仍然是Animal</p></blockquote><h5><a id="3__255"></a>（3） 向上转型</h5><p><strong>多态的前提是：两个对象存在继承关系</strong></p><ol><li>向上转型的 <strong>本质是：父类的引用指向了子类的对象</strong></li><li>语法特点： <code>父类类型 引用名 = new 子类类型（）；</code></li><li><strong>特点：</strong><ol><li>编译类型看左边，运行类型看右边</li><li><strong>可以调用父类中的所有成员（方法和属性）</strong>（需遵守访问权限）</li><li><strong>不能调用子类中的特有成员；</strong></li><li><strong>最终运行效果要看子类的具体实现。</strong></li></ol></li></ol><p><strong>举例：</strong></p><pre><code class="language-java">//父类
public class Animal {
    String name;

    public void eat(){
        System.out.println(&quot;Animal 吃&quot;);
    }

    public void run(){
        System.out.println(&quot;Animal 跑&quot;);
    }

    public void  show(){
        System.out.println(&quot;Animal Show&quot;);
    }
}
//子类
public class Cat extends Animal{
    int age;
    public void eat(){
        System.out.println(&quot;Cat 吃&quot;);
    }
    public  void special(){
        System.out.println(&quot;Cat special&quot;);
    }
}
//实现
public class Test {
    public static void main(String[] args) {
        Animal animal = new Cat();
        //无法解析Car中独有的方法和属性
//        animal.special();  报错
//        animal.age;		报错
        //重写，首先是先找car里面有的方法，运行的时候看子类
        animal.eat();		//首先父类有这个方法，然后子类重写了，最终运行的时候还是看子类的运行结果

    }
}
</code></pre><h5><a id="4__310"></a>（4） 向下转型</h5><p><strong>向下转型是针对于向上转型之后的，重新转回本来运行类型的对象。</strong></p><ol><li>语法：<code>子类类型 引用名 = （子类类型） 父类引用；</code></li><li><strong>只能强转父类的引用，不能强转父类的对象</strong></li><li>要求父亲的引用必须指向的是当前目标类型的对象</li><li>当向下转型后，可以调用子类类型中所有的成员。</li></ol><pre><code class="language-java">//实现
public class Test {
    public static void main(String[] args) {
        Animal animal = new Cat();
        //再继续向下转型，引用必须是当前目标类型的对象
        Cat cat = (Cat) animal
        //可以调用子类类型中所有的成员
	    animal.special(); 
        animal.age;		
        animal.eat();	

    }
}
</code></pre><h5><a id="5_335"></a>（5）属性值</h5><p>属性的值没有重写，<strong>属性值直接看编译类型</strong></p><pre><code class="language-java">//假设Cat为Animal的子类
Cat子类 age = 10;
Animal 父类 age = 20;

//向上转型
Animal animal = new Cat();
//向下转型
Cat cat = (Cat)animal;
System.out.println(animal.age);		//因为编译类型为animal，所以输出为animal的age=20
System.out.println(cat.age);		//重新修改编译类型，现在的编译类型为cat，所以age=10
</code></pre><h5><a id="6java_352"></a>（6）java的动态绑定机制（重要）</h5><ul><li>当调用<strong>对象方法</strong>的时候，该方法会和该对象的<strong>内存地址/运行类型绑定</strong></li><li>当调用<strong>对象属性</strong>时，没有动态绑定机制，<strong>哪里声明哪里使用</strong></li></ul><p><strong>举例：</strong></p><pre><code class="language-java">public class DynamicalBand {
    public static void main(String[] args) {
        A a = new B();
        //实现逻辑：a.sum()的运行对象是b，但是b中没有sum方法，所以从父类找，父类的sum方法里面，有个getI方法，这个方法首先看运行对象里面是否有，这里有的话，get的运行对象的i，所以最后的结果是30
        System.out.println(a.sum());
        //实现逻辑：a.sum1()的运行对象是b，但是b中没有sum1方法，所以从父类找，父类的sum1里面有个i，但是属性并没有动态绑定机制，所以直接是采用A父类的i，所以结果是20
        System.out.println(a.sum1());
    }
}

class A{//父类
    public int i = 10;
    public int sum(){
        return getI() + 10;
    }
    public int sum1(){
        return i + 10;
    }
    public int getI(){
        return i;
    }
}

class B extends A{//父类
    public int i = 20;
//    public int sum(){
//        return i + 20;
//    }
//    public int sum1(){
//        return i + 10;
//    }
    public int getI(){
        return i;
    }
}
</code></pre><h4><a id="t7"></a><a id="7SUPER__399"></a>7、SUPER 关键字</h4><p><code>super</code> 是 <code>Java</code> 中的关键字，用于引用父类的成员（方法、变量）或调用父类的构造方法。</p><h5><a id="1_403"></a>（1）使用方法</h5><blockquote><p>​ 1、访问父类的属性，但不能访问父类的<code>private</code>属性</p><p>​ super.属性名;</p><p>​ 2、调用父类的方法，不能访问父类的<code>private</code> 方法</p><p>​ super.方法名（参数列表）;</p><p>​ 3、访问父类的构造器</p><p>​ super(参数列表);只能放在构造器的第一句，而且只能出现一句。</p></blockquote><p><strong>示例：</strong></p><pre><code class="language-java">public class Parent {
    int value = 10;
    
	Parent() {
        System.out.println(&quot;Parent constructor&quot;);
    }
    
    void display() {
        System.out.println(&quot;Value in parent: &quot; + value);
    }
}

public class Child extends Parent {
    int value = 20;
	Child() {
        super(); // 调用父类的构造方法
        System.out.println(&quot;Child constructor&quot;);
    }
    
    void display() {
        super.display(); // 调用父类的 display 方法
        System.out.println(&quot;Value in child: &quot; + value);
        System.out.println(&quot;Value in parent using super: &quot; + super.value); // 访问父类的 value
    }
}
</code></pre><h5><a id="2_super_447"></a>(2) super关键字的好处</h5><ol><li>调用父类的构造器的好处，分工明确，父类属性由父类初始化，子类的属性由子类初始化</li><li>当子类有和父类中的成员（属性和方法） <strong>重名，为了访问父类的成员，必须通过<code>super</code>，如果没有重名，使用<code>super</code>、<code>this</code>、直接访问都是一样的效果。</strong></li><li><code>super</code>访问**不限于直接父类，如果爷爷类与本类有同名的成员，也可以使用<code>super</code>去访问爷爷类的成员。**如果多个基类都有同名的成员，使用<code>super</code><strong>遵循就近原则</strong> <code>A-&gt;B-&gt;C</code>，同时也需要遵循访问权限的相关规则。</li></ol><h5><a id="3_superthis_453"></a>（3) super与this的比较</h5><div class="table-box"><table><thead><tr><th>不同点</th><th>this</th><th>super</th></tr></thead><tbody><tr><td>访问属性</td><td>访问本类中的属性，如果本类没有此属性则从父类继续查找</td><td>从父类开始查找属性</td></tr><tr><td>调用方法</td><td>访问本类中的方法，如果本类没有此方法则从父类继续查找</td><td>从父类开始查找方法</td></tr><tr><td>调用构造器</td><td>调用本类构造器，必须放在构造器的首行</td><td>调用父类的构造器，必须放在子类构造器的首行</td></tr><tr><td>特殊</td><td><strong>表示当前对象</strong></td><td><strong>子类中访问父类对象</strong></td></tr></tbody></table></div><h4><a id="t8"></a><a id="8OVERRIDE_464"></a>8、方法重载/重写（OVERRIDE）</h4><p>方法重写（Method Overriding）指的是子类可以<strong>重新定义（覆盖）从其父类继承而来的方法</strong>。当子类声明了一个与父类中某个方法签名完全相同的方法时，就发生了方法重写。</p><p><strong>举例：</strong></p><pre><code class="language-java">class Animal {
    void makeSound() {
        System.out.println(&quot;Some sound&quot;);
    }
}

class Dog extends Animal {
    // 方法重写
    @Override
    void makeSound() {
        System.out.println(&quot;Bark&quot;);
    }
}
</code></pre><h5><a id="1__486"></a>(1) 注意事项</h5><ol><li><p>子类的方法的<strong>形参列表、方法名称要和父类方法的形参列表，方法名称完全一样</strong></p></li><li><p>子类方法的返回类型和父类方法的<strong>返回类型一样，或者是父类返回类型的子类</strong></p><blockquote><p>​ 比如：父类的返回类型是<code>Object</code>，子类的返回类型是<code>String</code></p><p>​ public Object getInfo（）{} public String getInfo(){}</p></blockquote></li><li><p>子类方法不能<strong>缩小父类的方法的权限，但是可以扩大</strong></p></li></ol><pre><code class="language-java">class Animal {
    protected void makeSound() {
        System.out.println(&quot;Some sound&quot;);
    }
}

class Dog extends Animal {
    // 这是合法的重写，子类可以扩大父类方法的访问权限
    public void makeSound() {
        System.out.println(&quot;Bark&quot;);
    }
}
</code></pre><h5><a id="2_OverrideOverload_513"></a>(2) 重写（Override）和重载（Overload）的比较</h5><div class="table-box"><table><thead><tr><th>名称</th><th>发生范围</th><th>方法名</th><th>形参列表</th><th>返回类型</th><th>修饰符</th></tr></thead><tbody><tr><td>重载（Overload）</td><td>本类</td><td>必须一样</td><td>类型、个数或者顺序至少有一个不同</td><td>无要求</td><td>无要求</td></tr><tr><td>重写（override）</td><td>父子类</td><td>必须一样</td><td>相同</td><td>相同或者子类的返回类型是父类返回类型的子类</td><td>子类方法不能缩小父类方法的访问类型</td></tr></tbody></table></div><h4><a id="t9"></a><a id="9OBJECT__522"></a>9、OBJECT 类详解</h4><h5><a id="1equals_524"></a>（1）equals方法</h5><p><code>equals()</code> 方法是用于比较 <strong>两个对象</strong>是否在逻辑上相等的方法。该方法定义在 <code>Object</code> 类中，因此所有 <code>Java</code> 类都继承了这个方法。然而，它通常需要在类中进行重写，以便根据对象的实际内容（而不是引用地址）来判断相等性。</p><p><strong><code>equals</code> 与<code>==</code> 的比较</strong></p><ol><li><code>==</code>既可以判断基本类型，又可以判断引用类型</li><li><code>==</code>如果判断基本类型，判断的是值是否相等</li><li><code>==</code>如果是判断引用类型，判断的是地址是否相等，即判定是否为同一个对象</li><li><code>equals</code>是<code>Object</code>类中的方法，<strong>只能判断引用类型</strong>。默认判断的是地址是否相等，子类会进行重写，判断两者内容是否相同。</li></ol><h5><a id="2hashCode_535"></a>（2）hashCode方法</h5><ol><li><code>hashCode</code>主要用来提高具有哈希结构的容器的效率</li><li>两个引用，<strong>如果指向的是同一个对象，哈希值是一样的</strong></li><li>两个引用，如果指向的是不同的对象，哈希值是不一样的</li><li><strong>哈希值主要是根据地址来的，但是不能完全将哈希值等价于地址</strong></li></ol><h5><a id="3_toString_542"></a>（3） toString方法</h5><p>**<code>Object</code>源码：**默认返回：全类名+@+哈希值的十六进制</p><pre><code class="language-java">  public String toString() {
        return getClass().getName() + &quot;@&quot; + Integer.toHexString(hashCode());
    }
</code></pre><p>子类往往会重写<code>toString</code>方法，打印对象或者拼接对象时，都会自动调用该对象的<code>toString</code>方法</p><pre><code class="language-java">System.out.println(monster); //默认调用monster.toString()
</code></pre><p><strong>重写示例：</strong></p><pre><code class="language-java">//快捷键 Alt+Insert
public String toString() {  //重写toString，一般默认是class类名以及属性输出
    return &quot;Employee{&quot; +
        &quot;name=&#39;&quot; + name + &#39;\\&#39;&#39; +
        &quot;, salary=&quot; + salary +
        &#39;}&#39;;
}
</code></pre><h5><a id="4__finalize_570"></a>(4) finalize方法</h5><p><code>finalize</code> 被设计用来在对象被垃圾回收之前进行资源释放或清理操作。程序员可以在<code>finalize</code>方法里面写自己的一些业务逻辑（如：释放资源，数据库连接，或者打开的文件等）</p><ol><li>当 **对象被回收时，系统自动调用该对象的finalize 方法。**子类可以重写该方法，做一些释放资源的操作</li><li>什么时候被回收： <strong>当某个对象没有任何引用时，则 jvm 就认为这个对象是一个垃圾对象</strong>，就会使用垃圾回收机制来销毁该对象，在销毁该对象前，会先调用finalize 方法</li><li>垃圾回收机制的调用，是由系统来决定(即有自己的 GC 算法), 也可以通过 System.gc() 主动触发垃圾回收机制</li></ol><p>我们在实际开发中，几乎不会运用 finalize , 所以更多就是为了应付面试.</p></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const m=n(l,[["render",d]]);export{h as __pageData,m as default};
