import{_ as e,o as n,c as r,a2 as i}from"./chunks/framework.DZ4hGonn.js";const a="/blog/assets/c839f7a473602a39cf46264b.7fiUcTS4.png",o="/blog/assets/10cd52fdeceb38dc6e0c13bc.3npqSCNx.png",l="/blog/assets/47b55e0f6d8e9fe719fbdbc0.EwzpcgIk.png",u="/blog/assets/26d1f4f78715c7c17074bdaa.B-C_IyjA.png",s="/blog/assets/2ddbe093941ae8a68f97d9b6.DX_0Mv1U.png",p="/blog/assets/d06ca0b28f42fcc4fefcb3b9.BdbAC690.png",b=JSON.parse('{"title":"IO流（主要是记住四大类InputStream，OutputStream、Reader和Writer，其他都是他们的子类）","description":"","frontmatter":{"title":"IO流（主要是记住四大类InputStream，OutputStream、Reader和Writer，其他都是他们的子类）","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/136768003","date":"2024-03-16 19:23:36"},"headers":[],"relativePath":"tech/csdn/136768003.md","filePath":"tech/csdn/136768003.md","lastUpdated":1797005230000}'),d={name:"tech/csdn/136768003.md"};function c(g,t,S,m,f,h){return n(),r("div",null,[...t[0]||(t[0]=[i('<h1 id="io流-主要是记住四大类inputstream-outputstream、reader和writer-其他都是他们的子类" tabindex="-1">IO流（主要是记住四大类InputStream，OutputStream、Reader和Writer，其他都是他们的子类） <a class="header-anchor" href="#io流-主要是记住四大类inputstream-outputstream、reader和writer-其他都是他们的子类" aria-label="Permalink to &quot;IO流（主要是记住四大类InputStream，OutputStream、Reader和Writer，其他都是他们的子类）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/136768003" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="IO_0"></a>IO流</h2><h4><a id="t1"></a><a id="1_2"></a>1、文件</h4><h5><a id="1_4"></a>（1）文件概念</h5><p>文件就是保存数据的地方。例如word文档，txt文件，execl文件等等。</p><h5><a id="2_8"></a>（2）文件流</h5><p>文件在程序中是以流的形式来操作的。</p><p><img src="'+a+`" alt="外链图片转存失败,源站可能有防盗链机制,建议将图片保存下来直接上传" loading="lazy"></p><ul><li>流：数据在数据源（文件）和程序（内存）之间经历的路径</li><li>输入流：数据从数据源（文件）到程序（内存）的路径</li><li>输出流：数据从程序（内存）到数据源（文件）的路径</li></ul><h4><a id="t2"></a><a id="2_21"></a>2、常用的文件操作</h4><h5><a id="1_23"></a>（1）创建文件构造器的相关方法</h5><pre><code class="language-java">new File(String pathname) 		//根据路径构建一个File对象
new File(File parent, String child)	//根据父目录文件+子路径构建
new File(String parent, String child) //根据父目录+子路径构建
createNewFile 创建新文件
</code></pre><p><strong>举例：</strong></p><p><strong>方式一：</strong></p><pre><code class="language-java">//方式1 new File(String pathname)
public void create01() throws IOException {
    //两个斜杠是防止一个变成转义字符
    String filePath = &quot;d:\\\\news1.txt&quot;;
    File file = new File(filePath);     //这里file只是一个对象，并没有创建文件
    file.createNewFile();               //执行了createNewFile才会真正的，在磁盘创建文件
    System.out.println(&quot;创建文件成功！&quot;);
}
</code></pre><p><strong>方式二：</strong></p><pre><code class="language-java">//方式2 new File(File parent, String child) 根据父目录文件+子路径构建
public void create02() throws IOException {
    //两个斜杠是防止一个变成转义字符
    File parentFile = new File(&quot;d:\\\\&quot;);
    String fileName = &quot;news2.txt&quot;;
    File file = new File(parentFile, fileName);
    file.createNewFile();
    System.out.println(&quot;创建文件成功！&quot;);
}
</code></pre><p><strong>方式三：</strong></p><pre><code class="language-java">//方式2 new File(File parent, String child) 根据父目录文件+子路径构建
public void create02() throws IOException {
    //两个斜杠是防止一个变成转义字符
    File parentFile = new File(&quot;d:\\\\&quot;);
    String fileName = &quot;news2.txt&quot;;
    File file = new File(parentFile, fileName);
    file.createNewFile();
    System.out.println(&quot;创建文件成功！&quot;);
}
//IO流的四个抽象类：InputStream, OutputStream, Reader, Writer
</code></pre><h5><a id="2_76"></a>（2）获取文件的相关信息</h5><pre><code class="language-java">getName,getAbsolutePath,getParent,length,exists,isFile,isDirectory
</code></pre><p><strong>举例：</strong></p><pre><code class="language-java">public void info(){
    //先创建文件对象
    File file = new File(&quot;d:\\\\new1.txt&quot;);
    //调用对应的方法，获取相关信息
    System.out.println(&quot;文件名字=&quot;+file.getName());
    System.out.println(&quot;文件的绝对路径=&quot;+file.getAbsolutePath());
    System.out.println(&quot;文件父级目录=&quot;+file.getParent());
    System.out.println(&quot;文件大小（字节）=&quot;+file.length());
    System.out.println(&quot;文件是否存在=&quot;+file.exists());
    System.out.println(&quot;是不是一个文件=&quot;+file.isFile());
    //目录本质也是一个文件，一种特殊的文件
    System.out.println(&quot;是不是一个目录=&quot;+file.isDirectory());
}
</code></pre><h5><a id="3__100"></a>（3） 目录的操作和文件删除</h5><pre><code class="language-java">mkdir  	//创建一级目录
mkdirs 	//创建多级目录
delete  //删除空目录或文件
</code></pre><p><strong>举例：</strong></p><pre><code class="language-java">public void directoryMethod() throws IOException {
    String fileName1 = &quot;d:\\\\new1.txt&quot;;      //删除文件
    File file = new File(fileName1);
    if(file.exists()){
        file.delete();
        System.out.println(&quot;文件已经删除&quot;+(file.exists() == false));
    }

    String fileName2 = &quot;d:\\\\demo02&quot;;        //删除空目录
    File file2 = new File(fileName2);
    if(file2.exists()){
        file2.delete();
        System.out.println(&quot;文件已经删除&quot;+(file2.exists() == false));
    }
    else{
        System.out.println(&quot;文件不存在&quot;);
    }

    String fileName3 = &quot;d:\\\\demo\\\\a\\\\b\\\\c&quot;; //创建多级目录
    File file3 = new File(fileName3);
    if(file3.exists()){
        System.out.println(&quot;文件存在&quot;);
    }
    else{
        System.out.println(&quot;文件不存在，创建该文件&quot;);
        file3.mkdirs();
    }
}
</code></pre><h4><a id="t3"></a><a id="3IO_143"></a>3、IO流原理以及流的分类</h4><h5><a id="1Java_IO_145"></a>（1）Java IO流原理</h5><ul><li>I/O 是Input/Output 的缩写，I/O 技术是非常实用的技术，用于处理传输数据。如读/x写文件，网络通讯等。</li><li>Java程序中，对于数据的输入/输出以“流（stream）“的方式进行</li><li>Java.io包提供了各种“流”类和接口，用于获取不同种类的数据，并通过方法输入或输出数据</li><li>输入input:读取外部数据（磁盘、光盘等存储设备的数据）到程序（内存）中</li><li>输出output：将程序（内存）数据输出到磁盘、光盘等存储设备中</li></ul><h5><a id="2_153"></a>（2）分类方法</h5><div class="table-box"><table><thead><tr><th>按操作数据单位分为：</th><th>字节流（8 bit）二进制文件</th><th>字符流（按字符）文本文件</th></tr></thead><tbody><tr><td>按数据流流向分为：</td><td>输入流</td><td>输出流</td></tr><tr><td>按流的角色分为：</td><td>节点流</td><td>处理流/包装流</td></tr></tbody></table></div><p><strong>四个抽象类：（IO流的40多个流都是由这个抽象基类派生的）</strong></p><div class="table-box"><table><thead><tr><th>（抽象基类）</th><th>字节流</th><th>字符流</th></tr></thead><tbody><tr><td>输入流</td><td>InputStream</td><td>Reader</td></tr><tr><td>输出流</td><td>OutputStream</td><td>Writer</td></tr></tbody></table></div><h4><a id="t4"></a><a id="4IO_169"></a>4、IO流体系图</h4><h5><a id="1_171"></a>（1）字节流</h5><p><strong>InputStream</strong></p><p><img src="`+o+'" alt="在这里插入图片描述" loading="lazy"></p><p><strong>OutputStream</strong></p><p><img src="'+l+'" alt="在这里插入图片描述" loading="lazy"></p><h5><a id="2_183"></a>（2）字符流</h5><p><strong>Reader：</strong></p><p><img src="'+u+'" alt="在这里插入图片描述" loading="lazy"></p><p><strong>Writer:</strong></p><p><img src="'+s+`" alt="在这里插入图片描述" loading="lazy"></p><h4><a id="t5"></a><a id="5IO_197"></a>5、IO流类各类实践</h4><h5><a id="1FileInputStream_199"></a>（1）FileInputStream</h5><p><strong>函数接口</strong>：（只列举常用方法）</p><pre><code class="language-java">FileInputStream(File file)         // 构造函数1：创建“File对象”对应的“文件输入流”
FileInputStream(String path)       // 构造函数3：创建“文件(路径为path)”对应的“文件输入流”

void     close()                 // 关闭“文件输入流”
int      read()                  // 返回“文件输入流”的下一个字节
int      read(byte[] b)          // 从该输入流读取最多 b.length个字节的数据为字节数组。 
</code></pre><p><strong>方法举例：</strong></p><pre><code class="language-java">public void readFile01(){//读取一个字节
    String filePath = &quot;d:\\\\test.txt&quot;;
    int readData = 0;
    FileInputStream fileInputStream = null;
    try {
        fileInputStream = new FileInputStream(filePath);
        //read，读取一个字节，直到-1结束
        while((readData = fileInputStream.read()) != -1){
            System.out.print((char) readData);
        }
    } catch (IOException e) {
        e.printStackTrace();
    }finally {
        //关闭文件流，释放资源,文件流是一种资源，需要主动关闭
        try {
            fileInputStream.close();
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}


public void readFile02(){//读取多个字节
    String filePath = &quot;d:\\\\test.txt&quot;;
    byte readData[] = new byte[16];     //一次读取16个字节
    int readLen = 0;
    FileInputStream fileInputStream = null;
    try {
        fileInputStream = new FileInputStream(filePath);
        //read(byte),返回实际读取的字符数
        while(((readLen = fileInputStream.read(readData)) != -1)){
            System.out.println(new String(readData, 0, readLen));
        }
    } catch (IOException e) {
        e.printStackTrace();
    }finally {
        //关闭文件流，释放资源,文件流是一种资源，需要主动关闭
        try {
            fileInputStream.close();
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}
</code></pre><h5><a id="2FileOutputStream_262"></a>（2）FileOutputStream</h5><p>功能：将数据写入到文件中，如果文件不存在，就会创建这个文件。</p><p><strong>方法举例：</strong></p><pre><code class="language-java">    public void FileOutput01() throws IOException {
        //如果文件不存在，就会创建这个文件
        String filePath = &quot;d:\\\\test.txt&quot;;
        FileOutputStream fileOutputStream = null;
        fileOutputStream = new FileOutputStream(filePath);      //写入内容会覆盖原来的内容
//        fileOutputStream = new FileOutputStream(filePath,true);      //写入内容会增加到当前文件的末尾
        fileOutputStream.write(&#39;s&#39;);        //写一个字节
        String str = &quot;hello, you are so beautiful&quot;;
        //str.getBytes() 可以将字符串转为字符数组
        fileOutputStream.write(str.getBytes());
        fileOutputStream.write(str.getBytes(), 0,3);        //off为偏移量，3为要写入的长度
        fileOutputStream.close();       //关闭文件流
    }
</code></pre><h5><a id="3FileReader_284"></a>（3）FileReader</h5><p><strong>方法介绍：</strong></p><ul><li>new FileReader(File/String)</li><li>read() 每次读取单个字符，返回该字符，如果读到文件末尾返回-1</li><li>read(char[]) 批量读取多个字符到数组中能够，返回读取到字符数量，如果读到文件末尾返回-1</li></ul><p><strong>方法举例：</strong></p><pre><code class="language-java">    public void FileRead01() throws IOException{
        String filePath = &quot;d:\\\\test.txt&quot;;
        FileReader fileReader = new FileReader(filePath);
        int data;       //读取单个字符
//        while((data = fileReader.read()) != -1){
//            System.out.print((char)data);
//        }
        char read[] = new char[10]; //每次读取10个字符，注释是因为上次的流已经到文件末尾了，所以要么重新更新流的指向，要么注释掉，这里选择注释
        int readLen = 0;
        while((readLen = fileReader.read(read) )!= -1){
            System.out.println(new String(read));
        }
        fileReader.close();
    }
</code></pre><h5><a id="4FileWriter_311"></a>（4）FileWriter</h5><p><strong>方法介绍：</strong></p><ul><li>new FileReader(File/String) 覆盖模式，覆盖掉当前文件</li><li>new FileReader(File/String，true) 追加模式，流的指针在末尾</li><li>write() 写入单个字符</li><li>write(char[])，写入指定数组</li><li>write(char[], off, len) 写入指定数组的某个部分</li><li>write(string) 写入整个字符串</li><li>write(string, off, len) 写入字符串的指定部分</li></ul><p><strong>方法举例：</strong></p><pre><code class="language-java">public void fileWrite01() throws IOException{
    String dest = &quot;风雨之后，定见彩虹&quot;;
    String filePath = &quot;d:\\\\test.txt&quot;;
    FileWriter fileWriter = new FileWriter(filePath);
    fileWriter.write(dest);                                 //写入字符串
    fileWriter.write(dest.toCharArray());                   //转换为字符数组写入
    fileWriter.write(dest.toCharArray(),0,4);       //从0开始写入字符
    fileWriter.close(); //close 等价于 flush() + 关闭,执行close的时候底层才执行写文件的操作
    
}
</code></pre><h4><a id="t6"></a><a id="5_340"></a>5、节点流和处理流</h4><h5><a id="1_342"></a>（1）介绍</h5><ul><li>节点流可以从一个特定的数据源读写数据，比如FilReader,FileWriter等</li><li>处理流（包装流）是“连接”在已存在的流（节点流或处理流）之上，为程序提供更强大的读写功能，更加灵活。比如：BufferedReader，BufferedWriter，<strong>创建对象时，需要传入一个节点流进行实现</strong></li></ul><p><strong>节点流与处理流分类：</strong></p><p><img src="`+p+`" alt="在这里插入图片描述" loading="lazy"></p><p><strong>节点流与处理流的区别与联系：</strong></p><ol><li>节点流是底层流/低级流，直接跟数据源相接</li><li>处理流（包装流）包装节点流，既可以消除不同节点之间的实现差异，也可以提供更方便的方法来完成输入输出</li><li><strong>处理流（包装流）对节点流进行包装，使用了修饰器设计模式，不会直接与数据源相接。</strong></li></ol><p><strong>处理流的功能主要体现在以下两个方面：</strong></p><ol><li>性能的提高，主要增加缓冲的方式来提高输入输出的效率</li><li>操作的便捷：处理流可能提供了一系列的方法来一次输入输出大量的数据，使用更急灵活方便</li></ol><h5><a id="2BufferedReaderBufferedWriter_371"></a>（2）处理流-BufferedReader和BufferedWriter</h5><p>BufferedReader和BufferedWriter<strong>属于字符流</strong>，是按照字符来读取数据的</p><p><strong>会创建一个内部缓冲区的数组，可以直接将多个字节写入底层输出流当中，不必对每次字节写入调用底层系统，提高了效率。</strong></p><p>关闭时处理流，只需要关闭外层流即可。</p><p><strong>举例：</strong></p><pre><code class="language-java">//BufferedReader和BufferedWriter是安装字符操作，不能操作二进制文件[声音、视频、doc，pdf等等]，可能造成文件损坏
public void ReaderAndWriter() throws IOException{
    String filePath = &quot;d:\\\\FileReadStream01.java&quot;;
    //创建bufferedReader,里面要传一个与源文件直接相关的节点流
    BufferedReader br = new BufferedReader(new FileReader(filePath));
    String line;        //可以直接按行读取，效率较高
    while((line = br.readLine()) != null){  //readLine不会读取换行符
        System.out.println(line);
    }
    //关闭流只需要关闭外层流即可，底层会自动关闭节点流
    br.close();

    String writePath = &quot;d:\\\\test.txt&quot;;
    BufferedWriter bw = new BufferedWriter(new FileWriter(writePath));
    bw.write(&quot;hello, how are you&quot;);
    bw.newLine();       //换行
    bw.write(&quot;hello2,how old are you&quot;);
    bw.close();     //底层自动关闭FileWriter
}
</code></pre><h5><a id="3BufferedInputStreamBufferedOutputStream_405"></a>（3）处理流-BufferedInputStream和BufferedOutputStream</h5><p>BufferedInputStream和BufferedOutputStream<strong>属于字节流</strong>，是按照字节来读取数据的，可以读取二进制文件，比如图像，声音，视频等</p><p>关闭时处理流，只需要关闭外层流即可。</p><p><strong>举例：</strong></p><pre><code class="language-java">   public void BufferedInputAndOutput() throws IOException{
        String src1 = &quot;d:\\\\bp.jpg&quot;;
        String src2 = &quot;d:\\\\FileReadStream01.java&quot;;
        String dest1 = &quot;d:\\\\bp1.jpg&quot;;
        String dest2 = &quot;d:\\\\FileReadStream02.java&quot;;

        //创建对象,因为 FileInputStream是InputStream的子类，所以可以传FileInputStream
        BufferedInputStream bis = new BufferedInputStream(new FileInputStream(src1));
        BufferedOutputStream bos = new BufferedOutputStream(new FileOutputStream(dest1));

        byte buf[] = new byte[1024];
        int readLen = 0;
        while((readLen = bis.read(buf)) != -1){
//            bos.write(buf, 0, readLen);
            bos.write(buf);
        }
        bis.close();
        bos.close();
    }
</code></pre><h5><a id="4ObjectInputStreamObjectOutputStream_437"></a>（4）对象流-ObjectInputStream和ObjectOutputStream</h5><p><strong>对象流在进行输入输出的过程中，可以保存数据的值和数据类型</strong></p><p><strong>序列化和反序列化：</strong></p><ul><li>序列化就是在保存数据时，保存数据的值和数据类型</li><li>反序列化就是在恢复数据时，恢复数据的值和数据类型</li><li>需要让某个对象支持序列化机制，则必须让其类是可以序列化的，为了让某个类是可序列化的，该类必须实现两个接口</li></ul><pre><code class="language-java">  - Serializable 	//这是一个标记接口，没有方法，不需要实现
  - Externalizable      //该接口有方法需要实现，**因为我们一般实现上面的 Serializable接口**
</code></pre><p><strong>ObjectOutputStream 提供序列化功能</strong></p><p><strong>ObjectInputStream 提供反序列化功能</strong></p><p><strong>举例：</strong></p><pre><code class="language-java">public class ObjectInputAndOutputStream {
    public static void main(String[] args) throws IOException, ClassNotFoundException {

        //序列化后，保存的文件格式，不是存文本，而是按照他的格式来保存
        //序列化
        String filePath = &quot;d:\\\\data.dat&quot;;
        ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(filePath));
        //序列化数据到 e:\\data.dat
        oos.writeInt(100);// int -&gt; Integer (实现了 Serializable)
        oos.writeBoolean(true);// boolean -&gt; Boolean (实现了 Serializable)
        oos.writeChar(&#39;a&#39;);// char -&gt; Character (实现了 Serializable)
        oos.writeDouble(9.5);// double -&gt; Double (实现了 Serializable)
        oos.writeUTF(&quot;韩顺平教育&quot;);//String
        //保存一个dog 对象
        oos.writeObject(new Dog(&quot;旺财&quot;, 10));
        oos.close();
        System.out.println(&quot;数据保存完毕(序列化形式)&quot;);

        //反序列化
        // 1.创建流对象
        ObjectInputStream ois = new ObjectInputStream(new FileInputStream(&quot;d:\\\\data.dat&quot;));
        // 2.读取， 注意顺序,顺序与读取的顺序一致
        System.out.println(ois.readInt());
        System.out.println(ois.readBoolean());
        System.out.println(ois.readChar());
        System.out.println(ois.readDouble());
        System.out.println(ois.readUTF());
        System.out.println((Dog)ois.readObject());

        // 3.关闭
        ois.close();
        System.out.println(&quot;以反序列化的方式读取(恢复)ok~&quot;);
    }
}

class Dog implements Serializable{  //必须实现序列化接口才能调用Object对象流
    String name;
    int age;

    public Dog(String name, int age) {
        this.name = name;
        this.age = age;
    }

    @Override
    public String toString() {
        return &quot;Dog{&quot; +
                &quot;name=&#39;&quot; + name + &#39;\\&#39;&#39; +
                &quot;, age=&quot; + age +
                &#39;}&#39;;
    }
}
</code></pre><p><strong>注意事项和细节说明</strong></p><ul><li>读写顺序要一致</li><li><strong>要求序列化或反序列化对象，需要实现Serializable接口</strong></li><li>序列化的类建议添加SerialVersionUID，可以提高版本的兼容性</li><li>序列化对象中，默认将里面所有属性都进行序列化，但除了static或transient修饰的成员</li><li>序列化对象中，要求里面属性的类型也需要实现序列化接口</li><li>序列化具备可继承性，如果某个类已经实现了序列化，则它的子类也默认实现了序列化</li></ul><h5><a id="5_528"></a>（5）标准输入输出流</h5><div class="table-box"><table><thead><tr><th></th><th>类型</th><th>默认设备</th></tr></thead><tbody><tr><td>System.in 标准输入</td><td>InputStream</td><td>键盘</td></tr><tr><td>System.out 标准输入</td><td>OutputStream</td><td>显示器</td></tr></tbody></table></div><p><strong>案例：</strong></p><p><strong>传统的Scanner是从标准输入键盘中获取数据的</strong></p><pre><code class="language-java">public static void main(String[] args) {
    // System.in 类为： public final static InputStream in = null;
    //编译类型：InputStream
    //运行类型：BufferedInputStream
    //表示标准输入：键盘
    System.out.println(System.in.getClass());
    
    // System.in 类为： public final static PrintStream out = null;
    //编译类型：PrintStream
    //运行类型：PrintStream
    //表示标准输出：显示屏
    System.out.println(System.out.getClass());
    Scanner scanner = new Scanner(System.in);	//传入的是BufferedInputStream
}
</code></pre><h5><a id="6InputStreamReaderOutputStreamWriter_558"></a>（6）转换流InputStreamReader和OutputStreamWriter</h5><p><strong>介绍：</strong></p><ol><li>InputStreamReader：是Reader的子类，<strong>可以将InputStream（字节流）包装成（转换成）Reader（字符流）</strong></li><li>OutputStreamWriter：是Writer的子类，可以将OutputStream（字节流）包装成Writer（字符流）</li><li>当处理纯文本数据时，<strong>如果使用字符流的效率更高，并且可以有效解决中文问题，建议将字节流转换成字符流</strong></li><li>可以在使用时指定编码格式（比如：UTF-8,gbk,gb2312,ISO8859-1等）</li></ol><p><strong>举例:</strong></p><pre><code class="language-java">public static void main(String[] args) throws IOException {
    //InputStreamReader,可以将字节流转换为字符流，然后还可以指定编码，比较方便
    String filePath = &quot;d:\\\\test.txt&quot;;
    //1、把FileInputStream转换为InputStreamReader
    InputStreamReader isr = new InputStreamReader(new FileInputStream(filePath), &quot;gbk&quot;);
    //2、把InputStreamReader 传入 BufferedReader
    BufferedReader br = new BufferedReader(isr);
    //3、读取
    String s = br.readLine();
    System.out.println(&quot;读取内容：&quot;+s);
    br.close();

    //OutputStreamWriter,写文件,可以指定编码方式
    //1、创建流对象
    OutputStreamWriter osw = new OutputStreamWriter(new FileOutputStream(filePath), &quot;gbk&quot;);
    //2、写入
    osw.write(&quot;hello,你好吗！&quot;);
    //3、关闭
    osw.close();
}
</code></pre><h5><a id="7_PrintStreamPrintWriter_594"></a>（7）打印流 PrintStream和PrintWriter</h5><p>打印流只有输出流，没有输入流</p><p><strong>举例：</strong></p><pre><code class="language-java">public static void main(String[] args) throws IOException {
    PrintStream out = System.out;
    //默认情况下，输出数据的位置是标准输出，就是显示器
    out.println(&quot;hack,hello&quot;);
    //因为print 底层使用的是write , 所以我们可以直接调用write 进行打印/输出
    out.write(&quot;你好&quot;.getBytes());
    out.close();
    //我们可以去修改打印流输出的位置/设备
    System.setOut(new PrintStream(&quot;d:\\\\text1.txt&quot;));
    System.out.println(&quot;hello, 你好哇&quot;);
    System.out.close();
    
    PrintWriter pw = new PrintWriter(System.out);   //这里是在显示屏中输出
    pw.print(&quot;hi,这里是PrintWriter&quot;);
    pw.close();
    PrintWriter pw1 = new PrintWriter(new FileWriter(&quot;d:\\\\text1.txt&quot;));     //这里是在文件中输出
    pw1.println(&quot;hi，这里是PrintWriter&quot;);
    pw1.close();
}
</code></pre><h4><a id="t7"></a><a id="6PROPERTIES__624"></a>6、PROPERTIES 类</h4><h5><a id="1_626"></a>（1）基本介绍</h5><ul><li>专门用于读写配置文件的集合类</li><li>配置文件的格式为： <ul><li>键=值</li></ul></li><li><strong>键与值不需要空格，值不需要引号一起来。默认类型是String</strong></li></ul><h5><a id="2_633"></a>（2）常见方法</h5><ul><li>load：加载配置文件的键值对到Properties对象</li><li>list：将数据显示到指定的设备</li><li>getProperty(key）：根据键获取值</li><li>setProperty(key,value)：设置键值对到Properties对象中</li><li>store：将Properties中的键值对存储到配置文件，在idea中，保存信息到配置文件，如果含有中文，会存储为unicode编码</li></ul><p><strong>举例：</strong></p><pre><code class="language-java">public static void main(String[] args) throws IOException {
    //使用Properties类来读取mysql.properties文件
    //1、创建Properties对象
    Properties properties = new Properties();
    //2、加载指定配置文件
    properties.load(new FileReader(&quot;src\\\\mysql.properties&quot;));
    //3、把k-v显示到控制台
    properties.list(System.out);
    //4、根据key获取对应的值
    String user = properties.getProperty(&quot;user&quot;);
    String pwd = properties.getProperty(&quot;pwd&quot;);
    System.out.println(&quot;用户名：&quot;+user);
    System.out.println(&quot;密码：&quot;+pwd);

    //使用Properties 类来创建 配置文件, 修改配置文件内容
    //创建
    //1.如果该文件没有key 就是创建
    //2.如果该文件有key ,就是修改
    properties.setProperty(&quot;charset&quot;, &quot;utf8&quot;);
    properties.setProperty(&quot;user&quot;, &quot;汤姆&quot;);//注意保存时，是中文的 unicode 码值
    properties.setProperty(&quot;pwd&quot;, &quot;888888&quot;);
    //将k-v 存储文件中即可
    properties.store(new FileOutputStream(&quot;src\\\\mysql2.properties&quot;), null);
    System.out.println(&quot;保存配置文件成功~&quot;);
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const w=e(d,[["render",c]]);export{b as __pageData,w as default};
