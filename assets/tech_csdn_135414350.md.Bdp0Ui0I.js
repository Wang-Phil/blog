import{_ as e,o,c as n,a2 as c}from"./chunks/framework.DZ4hGonn.js";const i="/blog/assets/4e2557a0acccf4e058c30044.CT4NtiZ1.png",a="/blog/assets/c0651f3481073ef9b93b5021.BV7av0-Q.png",m=JSON.parse('{"title":"Java异常和异常处理（主要是try-catch的掌握）","description":"","frontmatter":{"title":"Java异常和异常处理（主要是try-catch的掌握）","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/135414350","date":"2024-01-05 17:19:34"},"headers":[],"relativePath":"tech/csdn/135414350.md","filePath":"tech/csdn/135414350.md","lastUpdated":1797005230000}'),l={name:"tech/csdn/135414350.md"};function r(d,t,s,p,h,g){return o(),n("div",null,[...t[0]||(t[0]=[c('<h1 id="java异常和异常处理-主要是try-catch的掌握" tabindex="-1">Java异常和异常处理（主要是try-catch的掌握） <a class="header-anchor" href="#java异常和异常处理-主要是try-catch的掌握" aria-label="Permalink to &quot;Java异常和异常处理（主要是try-catch的掌握）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/135414350" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="_0"></a>异常</h3><h4><a id="t1"></a><a id="1_2"></a>1、异常介绍</h4><h5><a id="1_4"></a>（1）基本概念</h5><p>Java语言中，将程序执行中发生的不正常情况称为“异常”.(开发过程中的语法错误和逻辑错误不是异常)</p><p><strong>快捷键：</strong> <code>ctrl+alt+t</code>，选中<code>try-catch</code></p><p>执行过程中的异常可以分为两大类：</p><ol><li><code>Error</code>（错误）：Java虚拟机无法解决的严重问题。比如：<code>JVM</code>系统内部错误，资源耗尽等严重情况。比如：<code>StackOverFlowError</code>和<code>OOM（out of memory），Error</code>是严重错误，程序会崩溃。</li><li><code>Exception</code>：其他因为编程错误或偶然的外在因素导致的一般性问题，可以使用针对性的代码进行处理。例如空指针访问，试图读取不存在的文件，网络连接中断等等。<code>Exception</code>分为两类：<strong>运行时异常和编译时异常</strong></li></ol><h5><a id="2_15"></a>（2）异常体系图</h5><p>这里画了一些常见经典的异常。</p><p><img src="'+i+`" alt="在这里插入图片描述" loading="lazy"></p><p><strong>总结：</strong></p><ol><li>异常分为两大类，运行时异常和编译时异常</li><li>运行时异常，编译器检查不出来，一般是指编程时的逻辑错误，是程序员应该避免其出现的异常。<code>java.lang.RuntimeException</code>类以及它的子类都是运行时异常。</li><li>对于运行时异常，可以不做处理，因为这类异常很普遍，如果全部处理会对程序的可读性和运行效率产生影响。</li><li><strong>编译时异常，是编译器要求必须处置的异常，不然编译不能通过，直接报错。</strong></li></ol><h4><a id="t2"></a><a id="2_33"></a>2、运行时异常</h4><p>常见的运行时异常（RuntimeError）</p><ol><li><code>NullPointerException</code> 空指针异常</li><li><code>ArithmeticException</code> 数字运算异常</li><li><code>ArrayIndexOutOfBoundsException </code>数组下标越界异常</li><li><code>ClassCastException</code> 类型转换异常</li><li><code>NumberFormatException</code> 数字格式不正确异常</li></ol><h4><a id="t3"></a><a id="3_45"></a>3、编译时异常</h4><p>编译异常实在编译期间，就必须处理的异常，否则代码不能通过编译。</p><p><strong>常见的编译异常有：</strong></p><ol><li><code>SQLException</code> 操作数据库，查询表可能发生异常</li><li><code>IOException</code> 操作文件时，发生的异常</li><li><code>FileNotFoundException</code> 当操作一个不存在的文件时，发生的异常</li><li><code>EOFException</code> 操作文件，到文件末尾，发生异常</li><li><code>IllegalArguementException</code>参数异常</li></ol><h4><a id="t4"></a><a id="4_59"></a>4、异常处理</h4><p>异常处理就是当异常发生事，对异常处理的方式</p><p>异常处理的方式：</p><ol><li><p><code>try-catch-finally</code> 程序元在代码中捕获发生的异常，自行处理</p><p><strong>处理机制：</strong></p><pre><code class="language-java">try{
    代码/可能有异常
}catch(Exception e){
    //捕获异常
    //1、当异常发生时
    //2、系统将异常封装成Exception对象e，传递给catch
    //3、得到异常对象后，程序员，自己处理
    //4、注意，如果没有发生异常，catch代码块不执行
}finally{
    //1、不管try代码块是否有异常发生，始终要执行finally
    //2、所以，通常将释放资源的代码，放在finally
}
</code></pre></li><li><p><code>throws</code> 将发生的异常抛出，交给调用者（方法）来处理，最顶级的就是JVM</p><p><strong>处理机制：</strong></p><p><img src="`+a+`" alt="在这里插入图片描述" loading="lazy"></p></li></ol><h5><a id="1trycatch_91"></a>（1）<code>try-catch</code>方式处理异常注意事项</h5><ol><li><p>如果异常发生了，则异常发生后面的代码不会执行，直接进入到<code>catch</code>块</p></li><li><p>如果异常没有发生，则会顺序执行<code>try</code>里面的代码块，不会进入到<code>catch</code></p></li><li><p>如果希望不管是否发生异常，都执行某段代码（比如关闭连接，释放资源等）则使用<code>finally</code></p></li><li><p>可以有多个<code>catch</code>,捕获不能的异常（进行不同的业务处理），要求父类异常在后面，子类异常前面（比如：<code>Exception</code>在后，<code>NullPointerException</code>在前，如果发生异常，只会匹配一个<code>catch</code></p><p><strong>举例：</strong></p><pre><code class="language-java">public class TryCatchDetail01 {
    public static void main(String[] args) {
        //多个异常，可以多个catch，但是要求子类写在前面，父类写在后面
        try {
            Person person = new Person();
            System.out.println(person.getName());   //空指针异常
            int n1 = 10;
            int n2 = 0;
            int res = n1/n2;                    //算术异常
        } catch (NullPointerException e){
            System.out.println(&quot;空指针异常&quot;+e.getMessage());
        }catch (ArithmeticException e){
            System.out.println(&quot;算术异常&quot;+e.getMessage());
        }
        catch (Exception e) {
            System.out.println(e.getMessage());
        } finally {
        }
    }
}

class Person{
    private String name;

    public Person() {
    }
    public String getName() {
        return name;
    }
}
</code></pre></li><li><p>可以进行<code>try-finally</code>配合使用，这种相当于没有捕获异常，程序会直接崩溃。<strong>应用场景，执行一段代码，不管是否发生异常，都会执行某个业务逻辑。</strong></p><pre><code class="language-java">try{
    //可能发生的语句
}finally{
    //必须执行的
}
</code></pre></li></ol><h4><a id="t5"></a><a id="5throws_148"></a>5、throws处理异常</h4><h5><a id="1_150"></a>（1）基本介绍</h5><ol><li>如果一个方法（中的执行语句时）可能呢生成某种异常，但是并不能确定如何处理这种异常，则此方法应显示的声明抛出异常，表明该方法不对这些异常进行处理，而是由该方法的调用者进行处理。</li><li>在方法声明中用throws语句可以什么抛出异常的列表，throw后面的异常类型可以是方法中产生的异常类型，也可以是它的父类。</li></ol><p><strong>举例：</strong></p><pre><code class="language-java">//    public void f2() throws FileNotFoundException{
//    public void f2() throws FileNotFoundException, NullPointerException, ArithmeticException{
    public void f2() throws Exception{
        //抛出异常，让调用f2的调用者进行处理
        //throws后面可以是当前异常的父类，也可以抛出多个异常
        FileInputStream fis = new FileInputStream(&quot;d://aa.txt&quot;);
    }
}
</code></pre><h5><a id="2_168"></a>（2）注意事项和使用细节</h5><ol><li>对于<strong>编译异常，必须进行处理</strong></li><li>对于<strong>运行异常</strong>，程序没有运行，默认是<code>throws</code>处理</li><li><strong>子类重写父类的方法是，对于抛出异常的规定：子类重写的方法，所抛出的异常要么和父类抛出的异常一致，要么是父类抛出异常的子类。</strong></li><li>在<code>throws</code>的过程中，如果有方法<code>try-catch</code>，就相当于处理异常，可以不用<code>throws</code></li></ol><p><strong>举例：</strong></p><pre><code class="language-java">public class ThrowsDetails {
    public static void main(String[] args) {
        
    }
    public static void f1(){
        //运行时异常，会默认throws
        f2();
    }
    public static void f2() throws NullPointerException{  
    }
    
    public static void f3() throws Exception{
        //而编译类型的异常必须进行处理，否则会报错,调用者抛出的异常可以是之前的异常，或者之前的异常的父类
        f4();
    }
    public static void f4() throws FileNotFoundException {
    }
}

class A{
    public void f1() throws Exception{
    }
}

class B extends A{
    @Override
    //子类抛出的异常必须是父类的子类或者父类的异常
    public void f1() throws NullPointerException {
    }
}
</code></pre><h4><a id="t6"></a><a id="6_210"></a>6、自定义异常</h4><h5><a id="1_212"></a>（1）基本概念</h5><p>当程序中出现了某些错误，但是该错误信息并没有在<code>Throwable</code>的子类中描述处理，这个时候可以自己设计异常类，用于描述该错误信息。</p><h5><a id="2_216"></a>（2）基本步骤</h5><ol><li>定义类，自定义异常类名，继承<code>Exception或者RuntimeException</code></li><li>如果继承的是<code>Exception</code>，属于编译异常</li><li>如果继承的是<code>RuntimeException</code>，属于运行异常，一般来说都是继承<code>RuntimeException</code></li></ol><p><strong>举例：</strong></p><pre><code class="language-java">//自定义一个异常
//一般情况下，都是自定义为运行时异常，RuntimeException，这样可以使用默认的处理机制
class AgeException extends RuntimeException{
    public AgeException(String message) {//构造器
        super(message);
    }
}
</code></pre><h5><a id="3_throwsthrow_234"></a>（3） throws对比throw</h5><div class="table-box"><table><thead><tr><th></th><th>意义</th><th>位置</th><th>后面跟的东西</th></tr></thead><tbody><tr><td>throws</td><td>异常处理的方式</td><td>方法声明处</td><td>异常类型</td></tr><tr><td>throw</td><td>手动生产异常对象的关键字</td><td>方法体中</td><td>异常对象</td></tr></tbody></table></div><p><strong>举例：</strong></p><pre><code class="language-java">public class CustomException {
    //throws
    public static void main(String[] args) throws Exception{
        int age = 180;
        if(!(age &gt;= 18 &amp;&amp; age &lt;= 120)){
            //这里可以根据构造器，设置信息
            //throw
            throw new AgeException(&quot;年龄需要在18和120之间&quot;);
        }
        System.out.println(&quot;年龄范围正确&quot;);
    }
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const x=e(l,[["render",r]]);export{m as __pageData,x as default};
