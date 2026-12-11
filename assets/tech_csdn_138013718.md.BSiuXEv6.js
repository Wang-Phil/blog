import{_ as e,o as n,c as s,a2 as a}from"./chunks/framework.DZ4hGonn.js";const l="/blog/assets/4082f3bb9e1b6d1b40823a9d.fxKE2vGA.png",o="/blog/assets/a7f9676e3ad0e2a49f82275f.DehjKpwK.png",i="/blog/assets/a4e6b762eae72f385d883a67.DSdaKo-C.png",h=JSON.parse('{"title":"Java反射（reflection）java很多框架的底层都需要用到反射，至于API使用的话，还算简单，主要是类加载过程和反射机制的一个底层机制要了解一下","description":"","frontmatter":{"title":"Java反射（reflection）java很多框架的底层都需要用到反射，至于API使用的话，还算简单，主要是类加载过程和反射机制的一个底层机制要了解一下","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/138013718","date":"2024-04-20 22:27:39"},"headers":[],"relativePath":"tech/csdn/138013718.md","filePath":"tech/csdn/138013718.md","lastUpdated":1797005230000}'),r={name:"tech/csdn/138013718.md"};function c(u,t,p,d,g,C){return n(),s("div",null,[...t[0]||(t[0]=[a('<h1 id="java反射-reflection-java很多框架的底层都需要用到反射-至于api使用的话-还算简单-主要是类加载过程和反射机制的一个底层机制要了解一下" tabindex="-1">Java反射（reflection）java很多框架的底层都需要用到反射，至于API使用的话，还算简单，主要是类加载过程和反射机制的一个底层机制要了解一下 <a class="header-anchor" href="#java反射-reflection-java很多框架的底层都需要用到反射-至于api使用的话-还算简单-主要是类加载过程和反射机制的一个底层机制要了解一下" aria-label="Permalink to &quot;Java反射（reflection）java很多框架的底层都需要用到反射，至于API使用的话，还算简单，主要是类加载过程和反射机制的一个底层机制要了解一下&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/138013718" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h3><a id="t0"></a><a id="reflection_0"></a>十六、反射（reflection）</h3><p>反射可以通过外部文件配置，在不修改源码的情况下来控制程序，符合设计模式中的OCP原则（开闭原则：不修改源码，扩容功能）。</p><h4><a id="t1"></a><a id="1_4"></a>1、反射机制</h4><h5><a id="1_6"></a>（1）基本介绍</h5><ul><li>反射机制允许程序在执行期间借助Reflection API 获取任何类的内部信息（比如：成员变量，构造器，成员方法等）。并能操作对象的属性方法。在设计模式和框架地层都会涉及</li><li>加载完类之后，在堆中产生一个Class对象（一个类只有一个Class对象），对象包含类的完整结构信息。通过这个对象可以看到类的结构。Class对象就像一面镜子，通过镜子看到类的结构。</li></ul><h5><a id="2__11"></a>（2) 反射机制原理图</h5><p><img src="'+l+`" alt="在这里插入图片描述" loading="lazy"></p><h5><a id="3_16"></a>（3）反射可完成功能</h5><ul><li>运行时判断对象所属类</li><li>运行时构造一个任意类的对象</li><li>运行时得到一个类所具有的成员变量和方法</li><li>运行时调用任意一个对象的成员变量和方法</li><li>生产动态代理</li></ul><h5><a id="4__24"></a>（4） 反射相关类</h5><pre><code>1.java.lang.Class 代表一个类，Class对象表示某个类加载后在堆中的对象
2.java.lang.reflect.Method 代表类的方法，Method对象表示某个类的方法
3.java.lang.reflect.Field 代表类的成员变量，Filed对象表示某个类的成员变量
4.java.lang.reflect.Constructor 代表类的构造方法，Constructor对象表示构造器
</code></pre><p><strong>举例：</strong></p><pre><code class="language-java">public static void main(String[] args) throws IOException, ClassNotFoundException, InstantiationException, IllegalAccessException, NoSuchMethodException, InvocationTargetException, NoSuchFieldException {
    //1、使用Properties类读取配置信息
    Properties prop = new Properties();
    prop.load(new FileInputStream(&quot;src\\\\re.properties&quot;));
    String classfullpath = prop.getProperty(&quot;classfullpath&quot;);
    String methodName = prop.getProperty(&quot;method&quot;);


    //2、使用反射机制
    //（1）加载类，返回class类型的对象cls
    Class cls = Class.forName(classfullpath);
    //(2)通过getInstance得到加载类的实例对象
    Object o = cls.newInstance();
    //（3）通过cls获得得到类的方法对象
    Method method1 = cls.getMethod(methodName);
    System.out.println(&quot;=====================&quot;);
    //（4）调用方法 传统方法为对象.方法(), 反射机制 方法.invoke(对象）
    method1.invoke(o);


    //java.lang.reflect.Field 代表类的成员变量，Field对象表示某个类的成员变量
    Field nameField = cls.getField(&quot;age&quot;);      //不能获取到私有的变量
    System.out.println(nameField.get(o));   //传统写法对象.成员变量, 反射: 成员变量对象.get(对象)

    //java.lang.constructor 代表类的构造方法，Constructor对象表示构造器
    Constructor constructor = cls.getConstructor();
    System.out.println(constructor);

    Constructor constructor2 = cls.getConstructor(String.class);
    System.out.println(constructor2);
}
</code></pre><h5><a id="5_71"></a>（5）反射的优缺点</h5><ul><li>优点：可以动态的创建和使用对象（框架底层核心），使用灵活，没有反射机制，框架技术就失去了底层支撑</li><li>缺点：使用反射基本是解释执行，对执行速度有影响</li><li>改进：关闭访问检查</li></ul><p><strong>举例：</strong></p><pre><code class="language-java">public static void main(String[] args) throws ClassNotFoundException, InvocationTargetException, NoSuchMethodException, IllegalAccessException, InstantiationException {
    m1();       //传统方法
    m2();       //反射方法
    m3();       //反射优化

}
//传统方法调用hi
public static void m1(){
    Cat cat = new Cat();
    long start = System.currentTimeMillis();
    for (int i = 0; i &lt; 90000000; i++) {
        cat.hi();
    }
    long end = System.currentTimeMillis();
    System.out.println(&quot;传统方法调用hi耗时：&quot;+(end-start));
}
//反射机制调用方法hi
public static void m2() throws ClassNotFoundException, NoSuchMethodException, InvocationTargetException, IllegalAccessException, InstantiationException {
    Class cls = Class.forName(&quot;JavaEE.chapter17.Cat&quot;);
    Object o = cls.newInstance();
    Method hi = cls.getMethod(&quot;hi&quot;);
    long start = System.currentTimeMillis();
    for (int i = 0; i &lt; 90000000; i++) {
        hi.invoke(o);
    }
    long end = System.currentTimeMillis();
    System.out.println(&quot;反射机制耗时：&quot;+(end-start));
}

//反射机制优化
public static void m3() throws ClassNotFoundException, NoSuchMethodException, InvocationTargetException, IllegalAccessException, InstantiationException {
    Class cls = Class.forName(&quot;JavaEE.chapter17.Cat&quot;);
    Object o = cls.newInstance();
    Method hi = cls.getMethod(&quot;hi&quot;);
    hi.setAccessible(true);//在反射调用方法时，取消访问检查
    long start = System.currentTimeMillis();
    for (int i = 0; i &lt; 90000000; i++) {
        hi.invoke(o);
    }
    long end = System.currentTimeMillis();
    System.out.println(&quot;反射优化机制耗时：&quot;+(end-start));
}
</code></pre><h4><a id="t2"></a><a id="2class_126"></a>2、class类</h4><h5><a id="1_128"></a>（1）基本介绍</h5><ul><li>class类也是类，因此继承了Object类</li><li>Class类对象不是new出来的，而是系统创建出来的</li><li>对于某个类的class类对象，在内存中只有一份，因为类只加载一次</li><li>每个类的实例都会记住自己是由哪个Class实例所生成的</li><li>通过Class对象可以完整的得到一个类的完整结构</li><li>class对象存在堆当中</li><li>类的字节码二进制数据，放在方法区当中，也称为类的元数据</li></ul><p><strong>举例：</strong></p><pre><code class="language-java">public static void main(String[] args) throws ClassNotFoundException {
        //1、class也是类，继承了Object类
        //Class
        //2、Class对象不是new出来的，而是系统创建的
        //（1）传统new对象
        /*
         ClassLoader 类
         public Class&lt;?&gt; loadClass(String name) throws ClassNotFoundException {
            return loadClass(name, false);
        }*/
//        Cat cat = new Cat();
        //（2）反射方式
       /*
       ClassLoader 类, 仍然是通过ClassLoader 类加载Cat 类的Class 对象
            public Class&lt;?&gt; loadClass(String name) throws ClassNotFoundException {
            return loadClass(name, false);
        }*/
        //3、对于某个类的class对象，在内存中只有一份，类只加载一次
        Class cls1 = Class.forName(&quot;JavaEE.chapter17.Cat&quot;);
        Class cls2 = Class.forName(&quot;JavaEE.chapter17.Cat&quot;);
        System.out.println(cls1.hashCode());
        System.out.println(cls2.hashCode());
    }
</code></pre><h5><a id="2Class_168"></a>（2）获取Class类对象的方式</h5><ol><li><p><code>Class.forName()</code>获取</p><ul><li><p>前提：已知一个类的全类名，并且该类在类路径下，可以通过Class的静态方法<code>forName</code>获取，</p></li><li><p>应用场景：多用于配置文件，读取类的全路径，加载类</p></li><li><p>举例：</p><pre><code class="language-java">//1、加载类的情况下，使用getclass,多用于配置文件的时候
String classAllPath = &quot;JavaEE.chapter17.Cat&quot;;       //通过读取文件配置获取
Class&lt;?&gt; cls1 = Class.forName(classAllPath);
System.out.println(cls1);
</code></pre></li></ul></li><li><p><code>类.Class()</code>获取</p><ul><li><p>前提：已经知道具体的类，通过类的Class进行获取，该方式最为安全可靠，程序性能最高</p></li><li><p>应用场景：多用于参数的传递，比如通过反射获取到对应的构造器对象</p></li><li><p>举例：</p><pre><code class="language-java">//2、类名.Class,加载类的情况下，用于参数传递
Class&lt;?&gt; cls2 = Cat.class;
System.out.println(cls2);
</code></pre></li></ul></li><li><p><code>对象.getClass()</code>获取</p><ul><li><p>前提：已经知道具体的对象实例</p></li><li><p>应用场景：有对象实例</p></li><li><p>举例：</p><pre><code class="language-java"> //3、对象.getClass,运行的情况下，已经有对象实例，通过创建好的对象，获取Class对象
Cat cat = new Cat();
Class cls3 = cat.getClass();
System.out.println(cls3);
</code></pre></li></ul></li><li><p>类加载<code>ClassLoader</code>的loadClass进行获取</p><ul><li><p>举例：</p><pre><code class="language-java">//4、通过类加载器【4种】获取类的Class对象
//（1）先得到类加载器
ClassLoader classLoader = cat.getClass().getClassLoader();
//（2）通过类加载器获取到Class对象
Class cls4 = classLoader.loadClass(classAllPath);
System.out.println(cls4);
</code></pre></li></ul></li><li><p>基本数据类型<code>.class</code>进行获取</p><ul><li><p>举例：</p><pre><code class="language-java">//5、基本数据类型(int,char,boolean,float,double,byte,long,short),可以通过.class方式获取到class类对象
Class&lt;Integer&gt; intClass = int.class;
Class&lt;Character&gt; charClass = char.class;
System.out.println(intClass);
System.out.println(charClass);
</code></pre></li></ul></li><li><p>基本数据类型的包装类<code>.TYPE</code>进行获取</p><ul><li><p>举例：</p><pre><code class="language-java">//6、基本数据类型的包装类，可以通过.TYPE得到Class对象
Class cls5 = Integer.TYPE;
System.out.println(cls5);	 
</code></pre></li></ul></li></ol><h5><a id="3Class_249"></a>（3）哪些类型有Class对象</h5><ol><li>外部类、成员内部类、静态内部类、局部内部类、匿名内部类</li><li>interface：接口</li><li>数组</li><li>enum：枚举</li><li>annotation：注解</li><li>基本数据类型</li><li>void</li></ol><p>举例：</p><pre><code class="language-java">Class&lt;String&gt; cls1 = String.class;//外部类
Class&lt;Serializable&gt; cls2 = Serializable.class;//接口
Class&lt;Integer[]&gt; cls3 = Integer[].class;//数组
Class&lt;float[][]&gt; cls4 = float[][].class;//二维数组
Class&lt;Deprecated&gt; cls5 = Deprecated.class;//注解
//枚举
Class&lt;Thread.State&gt; cls6 = Thread.State.class;
Class&lt;Long&gt; cls7 = long.class;//基本数据类型
Class&lt;Void&gt; cls8 = void.class;//void数据类型
Class&lt;Class&gt; cls9 = Class.class;//class自己
</code></pre><h4><a id="t3"></a><a id="3_276"></a>3、类加载</h4><h5><a id="1_278"></a>（1）基本介绍</h5><p><strong>反射机制是Java实现动态语言的关键，也是通过反射实现类的动态加载</strong></p><ol><li>静态加载：**编译的时候加载相关的类，如果没有该类就会报错。**依赖性太强</li><li>动态加载：**运行的时候加载相关的类，如果运行的时候没有使用到这个类，即便不存在这个类，也不会报错。**降低了依赖性</li></ol><h5><a id="2_285"></a>（2）类加载的时机</h5><ol><li>当创建对象时(new)，进行静态加载</li><li>当子类被加载时，父类也加载，进行静态加载</li><li>调用类的静态成员时，进行静态加载</li><li>通过反射时，进行动态加载</li></ol><h5><a id="3_292"></a>（3）类加载过程图</h5><p><img src="`+o+'" alt="在这里插入图片描述" loading="lazy"></p><h5><a id="4_297"></a>（4）类加载各阶段任务</h5><p><img src="'+i+`" alt="外链图片转存失败,源站可能有防盗链机制,建议将图片保存下来直接上传" loading="lazy"></p><ul><li><p><strong>加载阶段：</strong></p><ul><li><code>JVM</code>在该阶段主要目的是将字节码从不同的数据源（可能是class文件，也可以是jar包，或者是网络等等）<strong>转化为二进制字节流加载到内存中</strong>，并生成一个代表该类的<code>java.lang.Class</code>对象</li></ul></li><li><p><strong>连接阶段：</strong></p><ul><li><p>验证 verification</p><ol><li>目的是保证Class文件中的字节流包含的信息符合当前虚拟机的要求，并且不会危害虚拟机自身的安全</li><li>包括：文件格式验证（是否以魔数 <code>oxcafebabe</code>开头）、元数据验证、字节码验证和符号引用验证</li><li>可以考虑使用<code>-Xverify:none</code>，参数来关闭大部分的类验证措施，缩短虚拟机类加载的时间</li></ol></li><li><p>准备 preparation</p><ol><li><code>JVM</code>在该阶段为静态变量，分配内存并默认初始化（对应的数据类型的默认初始化值，如0,0L,null，false等）。这些变量使用的内存将在方法区中进行分配</li></ol><p>举例：</p><pre><code class="language-java">//类加载阶段中连接阶段，属性如何准备
//1、n1为实例属性，为静态变量，在准备阶段，不会分配内存
//2、n2为静态变量，分配内存n2是默认初始化为0，而不是20
//3、n3是static final是常量，与静态变量不一样，一旦赋值不会更改 n3 = 30
public int n1 = 10;
public static int n2 = 20;
public final static int n3 = 30;
</code></pre></li><li><p>解析 resolution</p><ol><li>虚拟机将常量池内的符号引用替换为直接引用的过程</li></ol></li></ul></li><li><p><strong>初始化阶段：</strong> Initialization</p><ol><li>到初始化阶段，才真正开始执行类中定义的Java程序代码，此阶段是执行()方法的过程</li><li>()方法是由编译器按照在源文件中出现的顺序，依次自动收集类中的所有的静态变量的赋值动作和静态代码块中的语句进行合并的</li><li>虚拟机会保证一个类的()方法在多线程环境中被正确的加锁、同步，如果多个线程同时初始化一个类，那么只有一个线程回去执行这个类的()方法，其他线程都需要阻塞等待，直到活动线程执行()完毕。</li></ol><p><strong>举例：</strong></p><pre><code class="language-java">public class ClassLoad03 {
    public static void main(String[] args) {
        System.out.println(B.num);      //直接使用类的静态属性，也会执行类加载过程
        /*
        * 1、加载B类，并生产B的class对象
        * 2、连接 num = 0
        * 初始化阶段
        * 依次收集类中的所有静态变量的赋值动作和静态代码块中的语句，并对其进行合并
        *
        clinit(){
            System.out.println(&quot;B 静态代码块被执行&quot;);
            num = 300;      //被后面的语句合并，这里不起作用，最后输出100
            num = 100;
        }
        * */
        new B();//加断点，追溯源码看是否有同步机制
        /*
        * protected Class&lt;?&gt; loadClass(String name, boolean resolve)
        *throws ClassNotFoundException{
            //正因为有这个机制，才能保证某个类在内存中, 只有一份Class 对象
            synchronized (getClassLoadingLock(name)) {
            //....
            }
        }
        *
        *
        * */
    }
}

class B{
    static {
        System.out.println(&quot;B 静态代码块被执行&quot;);
        num = 300;
    }
    static int num = 100;
//    public B(){
//        System.out.println(&quot;B 的构造器被执行&quot;);
//    }
}
</code></pre></li></ul><h4><a id="t4"></a><a id="4_387"></a>4、反射获取类的结构信息</h4><h5><a id="1javalangClass__389"></a>（1）java.lang.Class 类</h5><pre><code class="language-java">getName:获取全类名
getSimpleNmae:获取简单类名
getFields:获取所有public修饰的属性，包含本类以及父类的
getDeclaredFields:获取本类中的所有属性
getMethods:获取所有public修饰的方法，包含本类以及父类的
getDeclaredMethods：获取本类的所有方法
getConstructors:获取本类所有public修饰的构造器
getDeclaredConstructors:获取本类的所有构造器
getPackage：以Package形式返回包信息
getSuperClass：以Class形式返回父类信息
getInterfaces：以Class[]返回接口信息
getAnnotations：以Annotation[]形式返回注解信息
</code></pre><h5><a id="2javalangreflectField__406"></a>（2）java.lang.reflect.Field 类</h5><pre><code class="language-java">getModifiers：以int形式返回修饰符
【默认修饰符伟0，public为1，private为2，protected为4，static为8，final为16】
getType：以Class形式返回类型
getName：返回属性名
</code></pre><h5><a id="3javalangreflectMethod__415"></a>（3）java.lang.reflect.Method 类</h5><pre><code>getModifiers：以int形式返回修饰符
【默认修饰符伟0，public为1，private为2，protected为4，static为8，final为16】
getReturnType：以Class形式获取返回类型
getName：返回方法名
getParameterTypes:以Class[]类型返回参数类型数组
</code></pre><h5><a id="4javalangreflectConstructor__425"></a>（4）java.lang.reflect.Constructor 类</h5><pre><code>getModifiers：以int形式返回修饰符
【默认修饰符伟0，public为1，private为2，protected为4，static为8，final为16】
getName：返回构造器名
getParameterTypes:以Class[]类型返回参数类型数组
</code></pre><p><strong>举例：</strong></p><pre><code class="language-java">public class ReflectionUtils {
    public static void main(String[] args) {

    }

    //第一组API
    @Test
    public void api_01() throws ClassNotFoundException {
        //得到Class对象
        Class&lt;?&gt; personCls = Class.forName(&quot;JavaEE.chapter17.Person&quot;);
        //getName:获取全类名
        System.out.println(personCls.getName());
        //getSimpleNmae:获取简单类名
        System.out.println(personCls.getSimpleName());
        //getFields:获取所有public修饰的属性，包含本类以及父类的
        Field[] fields = personCls.getFields();
        for (Field field : fields) {
            System.out.println(&quot;本类与父类的属性&quot;+field.getName());
        }
        //getDeclaredFields:获取本类中的所有属性
        Field[] declaredields = personCls.getDeclaredFields();
        for (Field field : declaredields) {
            System.out.println(&quot;本类的所有属性&quot;+field.getName());
        }
        //getMethods:获取所有public修饰的方法，包含本类以及父类的
        Method[] methods = personCls.getMethods();
        for (Method method : methods) {
            System.out.println(&quot;本类与父类的方法&quot;+method.getName());
        }
        //getDeclaredMethods：获取本类的所有方法
        Method[] declaredMethods = personCls.getDeclaredMethods();
        for (Method method : declaredMethods) {
            System.out.println(&quot;本类的方法&quot;+method.getName());
        }
        //getConstructors:获取本类所有public修饰的构造器
        Constructor&lt;?&gt;[] constructors = personCls.getConstructors();
        for (Constructor&lt;?&gt; constructor : constructors) {
            System.out.println(&quot;本类所有public构造器&quot;+constructor);
        }
        //getDeclaredConstructors:获取本类的所有构造器
        Constructor&lt;?&gt;[] declaredConstructors = personCls.getDeclaredConstructors();
        for (Constructor&lt;?&gt; constructor : declaredConstructors) {
            System.out.println(&quot;本类的所有构造器&quot;+constructor);
        }
        //getPackage：以Package形式返回包信息
        System.out.println(personCls.getPackage());
        //getSuperClass：以Class形式返回父类信息
        Class&lt;?&gt; superclass = personCls.getSuperclass();
        System.out.println(&quot;父类的class对象&quot;+superclass);
        //getInterfaces：以Class[]返回接口信息
        Class&lt;?&gt;[] interfaces = personCls.getInterfaces();
        for (Class&lt;?&gt; anInterface : interfaces) {
            System.out.println(&quot;接口信息&quot;+anInterface);
        }
        //getAnnotations：以Annotation[]形式返回注解信息
        Annotation[] annotations = personCls.getAnnotations();
        for (Annotation annotation : annotations) {
            System.out.println(&quot;注解信息=&quot;+annotation);
        }
    }

    @Test
    //第二组API
    public void API_02() throws ClassNotFoundException {
        //得到Class对象
        Class&lt;?&gt;personCls = Class.forName(&quot;JavaEE.chapter17.Person&quot;);
        //getDeclaredFields:获取本类中所有属性
        //规定说明: 默认修饰符是0 ， public 是1 ，private 是2 ，protected 是4 , static 是8 ，final 是16
        Field[] declaredFields = personCls.getDeclaredFields();
        for (Field declaredField : declaredFields) {
            System.out.println(&quot;本类中所有属性=&quot; + declaredField.getName()
                    + &quot; 该属性的修饰符值=&quot; + declaredField.getModifiers()
                    + &quot; 该属性的类型=&quot; + declaredField.getType());
        }
        //getDeclaredMethods:获取本类中所有方法
        Method[] declaredMethods = personCls.getDeclaredMethods();
        for (Method declaredMethod : declaredMethods) {
            System.out.println(&quot;本类中所有方法=&quot; + declaredMethod.getName()
                    + &quot; 该方法的访问修饰符值=&quot; + declaredMethod.getModifiers()
                    + &quot; 该方法返回类型&quot; + declaredMethod.getReturnType());
            //输出当前这个方法的形参数组情况
            Class&lt;?&gt;[] parameterTypes = declaredMethod.getParameterTypes();
            for (Class&lt;?&gt; parameterType : parameterTypes) {
                System.out.println(&quot;该方法的形参类型=&quot; + parameterType);
            }
        }

        //getDeclaredConstructors:获取本类中所有构造器
        Constructor&lt;?&gt;[] declaredConstructors = personCls.getDeclaredConstructors();
        for (Constructor&lt;?&gt; declaredConstructor : declaredConstructors) {
            System.out.println(&quot;====================&quot;);
            System.out.println(&quot;本类中所有构造器=&quot; + declaredConstructor.getName());//只是输出名
            Class&lt;?&gt;[] parameterTypes = declaredConstructor.getParameterTypes();
            for (Class&lt;?&gt; parameterType : parameterTypes) {
                System.out.println(&quot;该构造器的形参类型=&quot; + parameterType);
            }
        }
    }
}

class A{
    public String hobby;
    public A(){

    }
    public void hi(){

    }
}

interface IA{

}

interface IB{

}

@Deprecated
class Person extends A implements IA,IB{
    //四种不同类型修饰符的属性
    public String name;
    protected int age;
    String job;
    private double sal;
    public Person(){}
    private Person(String name){}
    public Person(String name, int age, String job, double sal) {}
    //四种不同类型修饰符的方法
    public void m1() {

    }

    protected void m2(){

    }

    void m3(){

    }

    private void m4(){

    }
</code></pre><h4><a id="t5"></a><a id="5_585"></a>5、反射创建对象</h4><ul><li>方式一：调用类中的public修饰的无参构造器</li><li>方式二：调用类中的指定构造器</li><li>Class类的相关方法 <ul><li><code>newInstance</code>：调用类中的午餐构造器，获取对应的类的信息</li><li><code>getConstructor(class...class)</code>:根据参数列表获取对应的<code>public</code>构造器对象</li><li><code>getDeclaredConstructor(class....class)</code>：根据参数列表，获取对应的所有构造器对象</li></ul></li><li>Constructor类的相关方法 <ul><li><code>setAccessible</code>:爆破</li><li><code>newInstance(object..obj)</code>：调用构造器</li></ul></li></ul><p><strong>举例：</strong></p><pre><code class="language-java">public class ReflectCreateInstance {
    public static void main(String[] args) throws ClassNotFoundException, NoSuchMethodException, InvocationTargetException, InstantiationException, IllegalAccessException {
        //1、先得到Class对象
        Class&lt;?&gt; userCls = Class.forName(&quot;JavaEE.chapter17.User&quot;);
        //2、通过public的无参构造器
        Object o = userCls.getDeclaredConstructor().newInstance();
        System.out.println(o);
        //3、通过public的有参构造器
        //3.1先得到构造器
        Constructor&lt;?&gt; constructor = userCls.getConstructor(String.class);
        //3.2然后用构造器创建实例
        Object user1 = constructor.newInstance(&quot;user1&quot;);
        System.out.println(user1);
        //4、通过非公有的构造器创建实例
        //4.1先得到构造器
        Constructor&lt;?&gt; constructor2 = userCls.getDeclaredConstructor(int.class,String.class);
        //私有构造器，得先爆破，才能使用,暴破【暴力破解】, 使用反射可以访问private 构造器/方法/属性, 反射面前，都是纸老虎
        constructor2.setAccessible(true);
        //4.3然后用构造器创建实例
        Object user2 = constructor2.newInstance(200,&quot;user2&quot;);
        System.out.println(user2);


    }
}

class User { //User 类
    private int age = 10;
    private String name = &quot;名字&quot;;
    public User() {//无参public
    }
    public User(String name) {//public 的有参构造器
        this.name = name;
    }
    private User(int age, String name) {//private 有参构造器
        this.age = age;
        this.name = name;
    }
    public String toString() {
        return &quot;User [age=&quot; + age + &quot;, name=&quot; + name + &quot;]&quot;;
    }
}
</code></pre><h4><a id="t6"></a><a id="6_646"></a>6、反射访问类中的成员</h4><h5><a id="1_648"></a>（1）访问属性</h5><ol><li><p>根据属性名获取Field对象</p><pre><code class="language-java">Field f = clazz对象.getDeclaredField（属性名）;
</code></pre></li><li><p>爆破</p><pre><code class="language-java"> f.setAccessible(true);
</code></pre></li><li><p>访问</p><pre><code class="language-java">f.set(o,值) //o表示对象
syso(f.get(o)) //o表示对象
</code></pre></li><li><p>如果是静态属性，则set和get中的参数o，可以写成null</p></li></ol><p><strong>举例：</strong></p><pre><code class="language-java">public class ReflectAccessProprty {
    public static void main(String[] args) throws ClassNotFoundException, InstantiationException, IllegalAccessException, NoSuchFieldException {
        //1. 得到Student 类对应的Class 对象
        Class&lt;?&gt; stuClass = Class.forName(&quot;JavaEE.chapter17.Student&quot;);
        //2. 创建对象
        Object o = stuClass.newInstance();//o 的运行类型就是Student
        System.out.println(o.getClass());//Student
        //3. 使用反射得到age 属性对象
        Field age = stuClass.getField(&quot;age&quot;);
        age.set(o,88); //反射操作属性
        System.out.println(age.get(o));

        //4. 使用反射操作name 属性
        Field name = stuClass.getDeclaredField(&quot;name&quot;);
        //对name 进行暴破, 可以操作private 属性
        name.setAccessible(true);
        name.set(o, &quot;小明&quot;);
        System.out.println(name.get(o));
        name.set(null,&quot;小红&quot;);//因为name 是static 属性，因此o 也可以写出null
        System.out.println(name.get(o));
        System.out.println(name.get(null));//获取属性值, 要求name 是static
    }
}
class Student {//类
    public int age;
    private static String name;
    public Student() {//构造器
    }
    public String toString() {
        return &quot;Student [age=&quot; + age + &quot;, name=&quot; + name + &quot;]&quot;;
    }
}
</code></pre><h5><a id="2_710"></a>（2）访问方法</h5><ol><li><p>根据方法名和参数列表获取Method方法</p><pre><code class="language-java">Method m = clazz.getDeclaredMethod(方法名，XX.class)//得到本类的所有方法
</code></pre></li><li><p>获取对象</p><pre><code class="language-java">Object o = clazz.newInstance();
</code></pre></li><li><p>爆破</p><pre><code class="language-java"> m.setAccessible(true);
</code></pre></li><li><p>访问</p><pre><code class="language-java">Object returnValue = m.invoke(o,实参列表);
</code></pre></li><li><p>注意：如果是静态放哪发，则invoke的参数o，可以写成null</p></li></ol><p><strong>举例：</strong></p><pre><code class="language-java">public class ReflecAccessMethod {
    public static void main(String[] args) throws ClassNotFoundException, InstantiationException, IllegalAccessException, NoSuchMethodException, InvocationTargetException {
        //1. 得到Boss 类对应的Class 对象
        Class&lt;?&gt; bossCls = Class.forName(&quot;JavaEE.chapter17.Boss&quot;);
        //2. 创建对象
        Object o = bossCls.newInstance();
        //3. 调用public 的hi 方法
        //Method hi = bossCls.getMethod(&quot;hi&quot;, String.class);
        //3.1 得到hi 方法对象
        Method hi = bossCls.getDeclaredMethod(&quot;hi&quot;, String.class);
        //3.2调用方法
        hi.invoke(o,&quot;大怪物&quot;);
        //4. 调用private static 方法
        //4.1 得到say 方法对象
        Method say = bossCls.getDeclaredMethod(&quot;say&quot;, int.class, String.class, char.class);
        //4.2 因为say 方法是private, 所以需要暴破，原理和前面讲的构造器和属性一样
        say.setAccessible(true);
        System.out.println(say.invoke(o, 100, &quot;张三&quot;, &#39;男&#39;));
        //4.3 因为say 方法是static 的，还可以这样调用，可以传入null
        System.out.println(say.invoke(null, 200, &quot;李四&quot;, &#39;女&#39;));

        //5. 在反射中，如果方法有返回值，统一返回Object , 但是他运行类型和方法定义的返回类型一致
        Object reVal = say.invoke(null, 300, &quot;王五&quot;, &#39;男&#39;);
        System.out.println(&quot;reVal 的运行类型=&quot; + reVal.getClass());//String
        System.out.println(reVal);

        //在演示一个返回的案例
        Method m1 = bossCls.getDeclaredMethod(&quot;m1&quot;);
        Object reVal2 = m1.invoke(o);
        System.out.println(&quot;reVal2 的运行类型=&quot; + reVal2.getClass());//Monster
    }
}
class Monster {}
class Boss {//类
    public int age;
    private static String name;
    public Boss() {//构造器
    }
    public Monster m1() {
        return new Monster();
    }
    private static String say(int n, String s, char c) {//静态方法
        return n + &quot; &quot; + s + &quot; &quot; + c;
    }
    public void hi(String s) {//普通public 方法
        System.out.println(&quot;hi &quot; + s);
    }
}
</code></pre><p>, 但是他运行类型和方法定义的返回类型一致<br> Object reVal = say.invoke(null, 300, “王五”, ‘男’);<br> System.out.println(“reVal 的运行类型=” + reVal.getClass());//String<br> System.out.println(reVal);</p><pre><code>    //在演示一个返回的案例
    Method m1 = bossCls.getDeclaredMethod(&quot;m1&quot;);
    Object reVal2 = m1.invoke(o);
    System.out.println(&quot;reVal2 的运行类型=&quot; + reVal2.getClass());//Monster
}
</code></pre><p>}<br> class Monster {}<br> class Boss {//类<br> public int age;<br> private static String name;<br> public Boss() {//构造器<br> }<br> public Monster m1() {<br> return new Monster();<br> }<br> private static String say(int n, String s, char c) {//静态方法<br> return n + &quot; &quot; + s + &quot; &quot; + c;<br> }<br> public void hi(String s) {//普通public 方法<br> System.out.println(&quot;hi &quot; + s);<br> }<br> }</p><pre><code>
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const q=e(r,[["render",c]]);export{h as __pageData,q as default};
