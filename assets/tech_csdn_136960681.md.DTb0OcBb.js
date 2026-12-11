import{_ as t,o,c as n,a2 as s}from"./chunks/framework.DZ4hGonn.js";const a="/blog/assets/05f599b43ecf8f8dcce76397.DrZBX5ly.png",d="/blog/assets/b42c876e9097b6ece325cf53.CW91k1PO.png",q=JSON.parse('{"title":"栈和队列（Java实现）","description":"","frontmatter":{"title":"栈和队列（Java实现）","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/136960681","date":"2024-03-23 09:55:11"},"headers":[],"relativePath":"tech/csdn/136960681.md","filePath":"tech/csdn/136960681.md","lastUpdated":1797005230000}'),i={name:"tech/csdn/136960681.md"};function r(l,e,c,u,p,g){return o(),n("div",null,[...e[0]||(e[0]=[s('<h1 id="栈和队列-java实现" tabindex="-1">栈和队列（Java实现） <a class="header-anchor" href="#栈和队列-java实现" aria-label="Permalink to &quot;栈和队列（Java实现）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/136960681" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="Java_0"></a>栈和队列（Java实现）</h2><h3><a id="t1"></a><a id="_2"></a>栈</h3><p>栈(Stack)：栈是先进后出（FILO, First In Last Out）的数据结构。Java中实现栈有以下两种方式：</p><ul><li>stack类</li><li>LinkedList实现（继承了Deque接口）</li></ul><h4><a id="t2"></a><a id="1_Stack_9"></a>（1） Stack实现</h4><p>由于Stack底层是使用Vector的，而Vector支持线程同步，所以整体性能相对较低，如果没有多线程的场景，不建议使用Stack。</p><p><strong>stack类图为：</strong></p><p><img src="'+a+`" alt="在这里插入图片描述" loading="lazy"></p><p><strong>举例：</strong></p><pre><code class="language-java">//栈的实现一，内置类
//底层实现： Vector class Stack&lt;E&gt; extends Vector&lt;E&gt;
//由于Vector支持线程同步，所以效率比较低
Stack&lt;Integer&gt; stack = new Stack&lt;&gt;();
stack.push(1);  //插入元素
stack.pop();    //弹出栈顶元素
stack.peek();      //查看栈顶元素
int n = stack.size();   //栈的大小
System.out.println(stack.isEmpty());    //判断栈是否为空
</code></pre><h4><a id="t3"></a><a id="2LinkedList_34"></a>（2）LinkedList实现</h4><p>LinkedList实现了List，Deque（实现了Queue接口）的接口，底层是双向链表实现的，所以不仅可以表示栈，也可以表示队列。</p><p><strong>举例：</strong></p><pre><code class="language-java">//栈的实现二：LinkedList
/*LinkedList底层实现了Deque双端队列的接口，双端队列，完全可以实现栈的功能
            public class LinkedList&lt;E&gt;
            extends AbstractSequentialList&lt;E&gt;
            implements List&lt;E&gt;, Deque&lt;E&gt;,
 */
Deque&lt;Integer&gt; stack2 = new LinkedList&lt;&gt;();
stack2.push(1);     //插入元素
stack2.push(2);     //插入元素
      //        stack2.offer(3);    //offer和push都可以插入元素,但是push是队尾插入，offer是队首
System.out.println(stack2);
int m = stack2.peek();          //取栈顶元素,peek是2
System.out.println(m);          //结果为2
m = stack2.getFirst();          //取栈顶第一个元素
System.out.println(m);          //结果为2
stack2.pop();         		    //删除栈顶元素
</code></pre><h3><a id="t4"></a><a id="_61"></a>队列</h3><h4><a id="t5"></a><a id="1LinkedList_63"></a>（1）使用LinkedList实现队列</h4><p>底层是链表</p><pre><code class="language-java">public static void main(String[] args) {
        Queue&lt;Integer&gt; queue = new LinkedList&lt;&gt;();

        // 添加元素到队列尾部
        queue.offer(1);
        queue.offer(2);
        queue.offer(3);

        // 获取队列头部元素并删除
        int head = queue.poll();
        System.out.println(&quot;Head of the queue: &quot; + head);

        // 获取队列头部元素但不删除
        int peek = queue.peek();
        System.out.println(&quot;Peek of the queue: &quot; + peek);

        // 遍历队列中的元素
        System.out.println(&quot;Elements in the queue: &quot;);
        for (Integer element : queue) {
            System.out.println(element);
        }
    }
}
</code></pre><h4><a id="t6"></a><a id="2ArrayDeque_93"></a>（2）使用ArrayDeque实现队列</h4><p>底层是数组实现</p><pre><code class="language-java">    public static void main(String[] args) {
        //使用ArrayQueue实现队列
        Queue&lt;Integer&gt; queue = new ArrayDeque&lt;&gt;();

        // 添加元素到队列尾部
        queue.offer(1);
        queue.offer(2);
        queue.offer(3);

        // 获取队列头部元素并删除
        int head = queue.poll();
        System.out.println(&quot;Head of the queue: &quot; + head);

        // 获取队列头部元素但不删除
        int peek = queue.peek();
        System.out.println(&quot;Peek of the queue: &quot; + peek);

        // 遍历队列中的元素
        System.out.println(&quot;Elements in the queue: &quot;);
        for (Integer element : queue) {
            System.out.println(element);
        }
    }
</code></pre><h4><a id="t7"></a><a id="3_123"></a>（3）双端队列</h4><p>Deque（双端队列）是一种具有队列和栈的特性的数据结构，它允许在队列的头部和尾部进行元素的插入和删除操作。在Java中，Deque接口提供了对双端队列的定义，它是Queue接口的一个子接口。</p><p>使用Deque可以进行以下操作：</p><ol><li><strong>在队列头部插入元素：可以使用<code>addFirst()</code>或者<code>offerFirst()</code>方法在队列的头部插入一个元素。</strong></li><li><strong>在队列尾部插入元素：可以使用<code>addLast()</code>或者<code>offerLast()</code>方法在队列的尾部插入一个元素。</strong></li><li><strong>从队列头部删除元素：可以使用<code>removeFirst()</code>或者<code>pollFirst()</code>方法从队列的头部删除一个元素。</strong></li><li><strong>从队列尾部删除元素：可以使用<code>removeLast()</code>或者<code>pollLast()</code>方法从队列的尾部删除一个元素。</strong></li><li><strong>获取队列头部的元素：可以使用<code>getFirst()</code>或者<code>peekFirst()</code>方法获取队列头部的元素，但不会将其从队列中删除。</strong></li><li><strong>获取队列尾部的元素：可以使用<code>getLast()</code>或者<code>peekLast()</code>方法获取队列尾部的元素，但不会将其从队列中删除。</strong></li><li>判断队列是否为空：可以使用<code>isEmpty()</code>方法判断队列是否为空。</li><li>获取队列的大小：可以使用<code>size()</code>方法获取队列中元素的个数。</li><li><code>offer()</code>方法：用于在队列尾部插入元素，如果插入成功则返回true，否则返回false。它类似于<code>add()</code>方法，但不同之处在于当队列已满时，<code>add()</code>方法会抛出异常，而<code>offer()</code>方法会返回false。</li><li><code>push()</code>方法：用于在队列头部插入元素，即将元素压入栈顶。它等效于<code>addFirst()</code>方法。与<code>offer()</code>方法类似，如果插入成功则返回true，否则抛出异常。</li></ol><p>Deque接口有多个实现类可供使用，Java提供了两个常用的实现类：</p><ol><li>LinkedList：基于链表实现的双端队列，支持快速插入和删除操作，但在随机访问和迭代性能上相对较慢。</li><li>ArrayDeque：基于数组实现的双端队列，支持快速随机访问和插入删除操作，内存占用较小。但在大量元素的插入删除操作中，可能需要重新调整内部数组的容量，导致时间复杂度稍高。</li></ol><p><strong>举例：</strong></p><pre><code class="language-java">public class DequeExample {
    public static void main(String[] args) {
        Deque&lt;Integer&gt; deque = new ArrayDeque&lt;&gt;();

        // 在队列头部插入元素
        deque.addFirst(1);
        deque.offerFirst(2);

        // 在队列尾部插入元素
        deque.addLast(3);
        deque.offerLast(4);

        // 从队列头部删除元素
        int first = deque.removeFirst();
        System.out.println(&quot;Removed from first: &quot; + first);

        // 从队列尾部删除元素
        int last = deque.removeLast();
        System.out.println(&quot;Removed from last: &quot; + last);

        // 获取队列头部的元素
        int peekFirst = deque.peekFirst();
        System.out.println(&quot;Peek from first: &quot; + peekFirst);

        // 获取队列尾部的元素
        int peekLast = deque.peekLast();
        System.out.println(&quot;Peek from last: &quot; + peekLast);

        // 遍历队列中的元素
        System.out.println(&quot;Elements in the deque:&quot;);
        for (Integer element : deque) {
            System.out.println(element);
        }

        // 判断队列是否为空
        boolean isEmpty = deque.isEmpty();
        System.out.println(&quot;Is deque empty? &quot; + isEmpty);

        // 获取队列的大小
        int size = deque.size();
        System.out.println(&quot;Size of the deque: &quot; + size);
    }
}
</code></pre><h3><a id="t8"></a><a id="LinkedList_193"></a>LinkedList</h3><p>LinkedList在栈和队列中均有应用，Linkedlist也有很多方法，下面对LinkedList的方法进行总结。</p><pre><code>增加：add/offer/push/addFrist/offerFrist/offerLast等等
删除：remove/pop/poll/pollFirst/pollLast等等
如何进行区分？
</code></pre><p>这些方法分别来自于集合Collections，队列Queue，栈Stack，双端队列Deque，每对方法都有一定的含义，不建议笼统归为添加/删除。</p><p><strong>LinkedList类图为：</strong></p><p><img src="`+d+'" alt="在这里插入图片描述" loading="lazy"></p><p>类<code>LinkedList</code>实现了以上Deque,Queue,List，Collection的所有的方法。</p><ul><li><p><strong><code>add</code>和<code>remove</code>是一对，源自<code>Collection</code>；</strong></p><ul><li><strong>添加到队尾，从队头删除；</strong></li></ul></li><li><p><strong><code>offer</code>和<code>poll</code>是一对，源自<code>Queue</code>；</strong></p><ul><li><strong>队列（先进先出 =&gt; 尾进头出），所以添加到队尾，从队头删除；</strong></li></ul></li><li><p><strong><code>push</code>和<code>pop</code>是一对，源自<code>Deque</code>，其本质是栈（<code>Stack</code>类由于某些历史原因，官方已不建议使用，使用<code>Deque</code>代替）；</strong></p><ul><li><strong>栈（先进后出 =&gt; 头进头出），所以添加到队头，从队头删除；</strong></li></ul></li><li><p><strong><code>offerFirst/offerLast</code>和<code>pollFirst/pollLast</code>是一对，源自<code>Deque</code>，其本质是双端队列。</strong></p><ul><li><strong>双端队列（两端都可以进也都可以出），根据字面意思，<code>offerFirst</code>添加到队头，<code>offerLast</code>添加到队尾，<code>pollFirst</code>从队头删除，<code>pollLast</code>从队尾删除。</strong></li></ul></li></ul><p>在使用的时候，<strong>建议根据用途来使用不同的方法</strong>，比如你想把<code>LinkedList</code>当做集合<code>list</code>，那么应该用<code>add/remove</code>，如果想用作队列，则使用<code>offer/poll</code>，如果用作栈，则使用<code>push/pop</code>，如果用作双端队列，则使用<code>offerFirst/offerLast/pollFirst/pollLast</code></p><p>fferLast<code>添加到队尾，</code>pollFirst<code>从队头删除，</code>pollLast`从队尾删除。**</p><p>在使用的时候，<strong>建议根据用途来使用不同的方法</strong>，比如你想把<code>LinkedList</code>当做集合<code>list</code>，那么应该用<code>add/remove</code>，如果想用作队列，则使用<code>offer/poll</code>，如果用作栈，则使用<code>push/pop</code>，如果用作双端队列，则使用<code>offerFirst/offerLast/pollFirst/pollLast</code></p></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>',5)])])}const m=t(i,[["render",r]]);export{q as __pageData,m as default};
