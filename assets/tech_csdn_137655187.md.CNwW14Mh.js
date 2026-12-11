import{_ as e,o as a,c as n,a2 as r}from"./chunks/framework.DZ4hGonn.js";const i="/blog/assets/01720db9f7b0735b4058d004.k0p1gwHc.png",o="/blog/assets/6e9c9cb57580dcc846b84736.DCJaXZSX.png",l="/blog/assets/38fadd26b93a1aa1dbbd5b87.Y5AoUpqf.png",s="/blog/assets/3a989565bdf0a88f7630e0ec.C7tbKMWu.png",c="/blog/assets/8d53bdc174f79a1326ad8fa1.DTpk0_6U.png",P=JSON.parse('{"title":"java网络编程，主要掌握TCP网络编程，UDP仅做了解","description":"","frontmatter":{"title":"java网络编程，主要掌握TCP网络编程，UDP仅做了解","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/137655187","date":"2024-04-11 22:09:28"},"headers":[],"relativePath":"tech/csdn/137655187.md","filePath":"tech/csdn/137655187.md","lastUpdated":1797005230000}'),d={name:"tech/csdn/137655187.md"};function p(u,t,g,m,S,h){return a(),n("div",null,[...t[0]||(t[0]=[r('<h1 id="java网络编程-主要掌握tcp网络编程-udp仅做了解" tabindex="-1">java网络编程，主要掌握TCP网络编程，UDP仅做了解 <a class="header-anchor" href="#java网络编程-主要掌握tcp网络编程-udp仅做了解" aria-label="Permalink to &quot;java网络编程，主要掌握TCP网络编程，UDP仅做了解&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/137655187" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="_0"></a>网络编程</h2><h4><a id="t1"></a><a id="1_2"></a>1、网路的相关概念</h4><h5><a id="1_4"></a>（1）网络通信</h5><ul><li>概念：两台设别之间通过网络实现数据传输</li><li>网络通信：将数据通过网络从一台设备传输到另外一台设备</li><li>java.net包中提供了一系列类或接口，供程序员使用，完成网络通信</li></ul><h5><a id="2_10"></a>（2）网络</h5><ul><li>概念：两台或多台设备通过一定的物理设备连接起来构成了网络</li><li>根据网络的覆盖范围可以分为： <ul><li>局域网，覆盖范围小，比如一个机房，一个学校内部的局域网</li><li>城域网，覆盖范围稍微大一些，可以覆盖一个城市</li><li>广域网，覆盖范围最大，可以覆盖全国，甚至全球</li></ul></li></ul><h5><a id="3ip_18"></a>（3）ip地址</h5><ul><li>概念：用于唯一标识网络中的每台计算机/主机</li><li>查看ip地址命令：<code>ipconfig</code></li><li>ip地址的表示形式，点分十进制，每个十进制数的范围为0~255</li><li>ip地址的组成为：网络地址+主机地址</li><li>ip地址分为IPv4和IPv6（128位，16字节），IPv4（32位，4个字节）网络地址资源有限，IPv6解决了网络地址资源数量的问题，也解决了多种接入设备连入互联网的障碍</li><li>ip地址分类：<br><img src="'+i+'" alt="在这里插入图片描述" loading="lazy"> <img src="'+o+'" alt="在这里插入图片描述" loading="lazy"></li></ul><h5><a id="4_30"></a>（4）域名</h5><ul><li>将ip地址<strong>根据HTTP协议</strong>映射成域名，可以解决ip地址记住比较困难的问题，比如百度的域名为www.baidu.com</li><li>​ 端口号 <ul><li>用于标识计算机上某个特定的网络程序</li><li>表示形式：整数形式，端口范围0~65535[两个字节表示端口 0~2^16-1]</li><li>0~1024已经被占用，比如 ssh 22, ftp 21， smtp 25， http 80</li><li>常用的网络程序端口号： <ul><li>tomcat：8080</li><li>mysql：3306</li><li>oracle：1521</li><li>sqlserver：1433</li></ul></li></ul></li></ul><h5><a id="5_43"></a>（5）网络通信协议</h5><ul><li>协议（TCP/IP)：传输控制协议/因特网互联协议，又叫网络通讯协议，是Internet最基本的协议，Internet国际互联网的基础。简单的说，就是有网络层的IP协议和传输层的TCP协议组成</li><li><img src="'+l+`" alt="在这里插入图片描述" loading="lazy"></li></ul><h5><a id="6_TCP__UDP_49"></a>（6） TCP 和 UDP</h5><ul><li><p>TCP协议：传输控制协议</p><ul><li>使用TCP协议前，必须建立TCP连接，形成传输数据通道</li><li>传输前，采用“三次握手”方式，<strong>是可靠的</strong></li><li>TCP协议进行通信的两个应用进程：客户端、服务端</li><li>在连接中可进行大数据量的传输</li><li>传输完毕，需释放已建立的连接，<strong>效率低</strong></li></ul></li><li><p>UDP协议：用户数据协议</p><ul><li><p>将数据、源、目的封装成数据包，不需要建立连接</p></li><li><p>每个数据报的大小限制在64K内，<strong>不适合传输大量数据</strong></p></li><li><p>因无需连接，故<strong>是不可靠的</strong></p></li><li><p>发送数据结束时无需释放资源（因为不是面向连接的），<strong>速度快</strong></p></li></ul></li></ul><h4><a id="t2"></a><a id="2INETADDRESS_71"></a>2、INETADDRESS类</h4><h5><a id="1_73"></a>（1）相关方法</h5><ol><li>获取本地InetAddress对象：<code>getLocalHost</code></li><li>根据指定主机名/域名获取ip地址对象：<code>getByName</code></li><li>获取InetAddress对象的主机名 <code>getHostName</code></li><li>获取InetAddress对象的地址 <code>getHostAddress</code></li></ol><h5><a id="2_80"></a>（2）示例</h5><pre><code class="language-java">//获取本地InetAddress对象：getLocalHost
InetAddress locolHost = InetAddress.getLocalHost();
System.out.println(locolHost);

//根据指定主机名/域名获取ip地址对象： getByName
InetAddress host2 = InetAddress.getByName(&quot;DESKTOP-TNH49H9&quot;);
System.out.println(host2);
InetAddress host3 = InetAddress.getByName(&quot;www.baidu.com&quot;);
System.out.println(host3);

//获取InetAddress对象的主机名 getHostName
String host3AName = host3.getHostName();
System.out.println(host3AName);

//获取InetAddress对象的地址 getHostAddress
String host3Address = host3.getHostAddress();
System.out.println(host3Address);
</code></pre><h4><a id="t3"></a><a id="3SOCKET_104"></a>3、SOCKET</h4><ol><li>套接字（Socket）是两台机器间通信的端点，通信的两端都要有Socket</li><li>网络通信其实就是Socket间的通信</li><li>Socket允许程序把网络连接当成一个六，数据在两个Socket间通过IO传输</li><li>一般主动发起通信的应用程序属于客户端，等待通信请求的为服务端</li></ol><p><img src="`+s+'" alt="在这里插入图片描述" loading="lazy"></p><h4><a id="t4"></a><a id="4TCP_116"></a>4、TCP网络通信编程</h4><h5><a id="1_118"></a>（1）基本介绍</h5><ol><li>基于客户端-服务端的网络通信</li><li>底层使用的是TCP/IP协议</li><li>基于Socket的TCP编程</li></ol><p><img src="'+c+`" alt="外链图片转存失败,源站可能有防盗链机制,建议将图片保存下来直接上传" loading="lazy"></p><h5><a id="2_127"></a>（2）举例</h5><p>图片服务端和客户端之间的交互，三个文件，一个StreamUtils类，工具类，一个服务端，一个客户端。</p><p>服务端负责接收图片并写入图片，从socket中传消息给客户端。</p><p>客户端负责读取图片并传送图片，最后从socket接收从服务端传过来的消息。</p><p><strong>StreamUtils类</strong>:</p><pre><code class="language-java">package JavaEE.chatper16.upload;

import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;

/**
 * @version 1.0
 * @auther wangweicheng
 * 流的工具包，
 */
public class StreamUtils {
    //将输入流转换为bytes
    public static byte[] streamToByteArray(InputStream is) throws Exception{
        ByteArrayOutputStream bos = new ByteArrayOutputStream();//创建输出流对象
        byte[] b = new byte[1024];
        int len;
        while((len=is.read(b))!=-1){
            bos.write(b, 0, len);
        }
        byte[] array = bos.toByteArray();
        bos.close();
        return array;
    }
    //将输入流转换为String
    public static String streamToString(InputStream is) throws Exception{
        BufferedReader reader = new BufferedReader(new InputStreamReader(is));
        StringBuilder builder= new StringBuilder();
        String line;
        while((line=reader.readLine())!=null){ //当读取到 null 时，就表示结束
            builder.append(line+&quot;\\r\\n&quot;);
        }
        return builder.toString();
    }
}
</code></pre><p><strong>服务端TCPUploadFileServer</strong>:</p><pre><code class="language-java">package JavaEE.chatper16.upload;

import java.io.*;
import java.net.ServerSocket;
import java.net.Socket;

/**
 * @version 1.0
 * @auther wangweicheng
 */
public class TCPUploadFileServer {
    public static void main(String[] args) throws Exception {
        //三个过程
        //1、从socket中读取字符文件
        //1.1 监听端口，等待连接
        ServerSocket serverSocket = new ServerSocket(8888);
        System.out.println(&quot;服务端等待连接。。。&quot;);
        Socket socket = serverSocket.accept();
        //1.2读取文件
        BufferedInputStream bis = new BufferedInputStream(socket.getInputStream());
        //2、将字符文件转换为字节流写入到文件当中，转变为图片
        byte bytes[] = StreamUtils.streamToByteArray(bis);
        String destFilePath = &quot;D:\\\\成绩单不带说明1.jpg&quot;;
        BufferedOutputStream bos = new BufferedOutputStream(new FileOutputStream(destFilePath));
        bos.write(bytes);
        bos.close();
        //3、发消息到客户端图片完成传输，结束
        BufferedWriter bufferedWriter = new BufferedWriter(new OutputStreamWriter(socket.getOutputStream()));
        bufferedWriter.write(&quot;收到图片了&quot;);
        bufferedWriter.flush();     //刷新到socket当中
        socket.shutdownOutput();        //设置结束标记

        //关闭资源
        bufferedWriter.close();
        bos.close();
        socket.close();
        serverSocket.close();
    }
}
</code></pre><p><strong>客户端TCPUploadFileCilent</strong>:</p><pre><code class="language-java">package JavaEE.chatper16.upload;

import java.io.*;
import java.net.InetAddress;
import java.net.Socket;

/**
 * @version 1.0
 * @auther wangweicheng
 */
public class TCPUploadFileCilent {
    public static void main(String[] args) throws Exception {
        //三个过程
        //1、从文件中读取图片转换为字节流
        //1.1建立与服务端的连接
        Socket socket = new Socket(InetAddress.getLocalHost(), 8888);
        System.out.println(&quot;socket:&quot;+socket.getClass());
        //1.2从磁盘中读取对应文件,并转换为字节流
        String filePath = &quot;D:\\\\1.jpg&quot;;
        BufferedInputStream bis = new BufferedInputStream(new FileInputStream(filePath));
        byte bytes[] = StreamUtils.streamToByteArray(bis);
        //2、将字节流写入socket当中
        BufferedOutputStream bos = new BufferedOutputStream(socket.getOutputStream());
        bos.write(bytes);       //写入数据通道
        bis.close();
        socket.shutdownOutput();        //设置结束标记

        //3、获取服务端传过来的消息，结束
        InputStream inputStream = socket.getInputStream();
        String s = StreamUtils.streamToString(inputStream);
        System.out.println(s);

        //关闭资源
        bos.close();
        inputStream.close();
        socket.close();

    }
}
</code></pre><h5><a id="3netstat_270"></a>（3）netstat指令</h5><ol><li><code>netstat -an</code>可以查看当前主机网络情况，包括<strong>端口监听</strong>情况和<strong>网络连接</strong>情况</li><li><code>netstat -an | more</code> 可以分页显示</li><li>要求在dos控制台下执行<code>win+r</code></li></ol><h4><a id="t5"></a><a id="5UDP_278"></a>5、UDP网络编程（了解）</h4><h5><a id="1_280"></a>（1）基本介绍</h5><ul><li>类DatagramSocket和DatagramPacket【数据包/数据报]实现了基于UDP协议网络程序</li><li>UDP数据报通过套接字DatagramSocket发送和接收，系统不保证UDP数据报一定能够安全送达目的地，也不能确定什么时候抵达</li><li>DatagramPacket对象封装了UDP数据报，在数据报中包含了发送端的IP地址和端口号和接收端的IP地址和端口号</li><li>UDP协议中每个数据报都给出了完整的地址信息，因此无需建立发送方与接收方的连接</li></ul><h5><a id="2_287"></a>（2）基本流程</h5><ol><li>核心的两个类/对象 DatagramSocket和DatagramPacket</li><li>建立发送端、接收端（没有服务端和客户端的概念）</li><li>调用DatagramSocket的发送、接收方法</li><li>关闭DatagramSocket</li></ol><h5><a id="3_294"></a>（3）举例</h5><p>总共分为两个文件，一个接收端UDPReceiveB，一个发送端UDPSenderA</p><p><strong>接收端UDPReceiveB：</strong></p><pre><code class="language-java">package JavaEE.chatper16.UDP_;

import java.io.IOException;
import java.net.*;
import java.nio.charset.StandardCharsets;

/**
 * @version 1.0
 * @auther wangweicheng
 */
public class UDPReceiveA {
    public static void main(String[] args) throws IOException {
        //1、创建DatagramSocket对象，准备在9999端口接收数据
        DatagramSocket socket = new DatagramSocket(9999);
        //2、接收接收端发回来的信息
        byte[]  buf = new byte[1024];
        DatagramPacket datagramPacket = new DatagramPacket(buf, buf.length);
        //有数据就会接收数据，没有数据就会等待
        System.out.println(&quot;接收端A等待接受B端数据&quot;);
        socket.receive(datagramPacket);
        System.out.println(&quot;接收端A接受到了B端数据的数据&quot;);
        //进行拆包
        int lenth = datagramPacket.getLength();
        byte[] data = datagramPacket.getData();        //获取到数据
        System.out.println(datagramPacket);
        System.out.println(new String(data, 0, lenth));
        //3、将需要发送的数据，封装到DatagramPacket对象当中
        data = &quot;好的，明天见&quot;.getBytes();
        //说明参数：需要封装的对象，对象的长度，主机IP，端口号
        datagramPacket = new DatagramPacket(data, data.length, InetAddress.getLocalHost(),9998);
        socket.send(datagramPacket);

        //关闭资源
        socket.close();
        System.out.println(&quot;A端退出&quot;);

    }
}
</code></pre><p><strong>发送端UDPSenderA</strong>：</p><pre><code class="language-java">package JavaEE.chatper16.UDP_;

import java.io.IOException;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetAddress;
import java.net.SocketException;

/**
 * @version 1.0
 * @auther wangweicheng
 */
public class UDPSenderB {
    public static void main(String[] args) throws IOException {
        //1、创建DatagramSocket对象，准备在9998端口发送数据
        DatagramSocket socket = new DatagramSocket(9998);
        //2、将需要发送的数据，封装到DatagramPacket对象当中
        byte[] data = &quot;hello 明天吃火锅~&quot;.getBytes();
        //说明参数：需要封装的对象，对象的长度，主机IP，端口号
        DatagramPacket datagramPacket = new DatagramPacket(data, data.length, InetAddress.getLocalHost(),9999);
        socket.send(datagramPacket);
        System.out.println(&quot;发送端B发送了数据给接收端A&quot;);
        //3、接收接收端发回来的信息
        byte[]  buf = new byte[1024];
        datagramPacket = new DatagramPacket(buf, buf.length);
        //有数据就会接收数据，没有数据就会等待
        socket.receive(datagramPacket);
        //进行拆包
        int lenth = datagramPacket.getLength();
        data = datagramPacket.getData();        //获取到数据
        System.out.println(datagramPacket);
        System.out.println(new String(data, 0, lenth));

        //关闭资源
        socket.close();
        System.out.println(&quot;B端退出&quot;);
    }
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const b=e(d,[["render",p]]);export{P as __pageData,b as default};
