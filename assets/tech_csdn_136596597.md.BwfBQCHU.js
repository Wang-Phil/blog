import{_ as e,o as n,c as a,a2 as l}from"./chunks/framework.DZ4hGonn.js";const i="/blog/assets/010683df8f268a7e3b12217e.Dpzm6v5q.png",o="/blog/assets/c11bda716acce3946e8ca4a3.BhRFZvYU.png",r="/blog/assets/d30f35ff51901aa235927454.D_H6wORN.png",m=JSON.parse('{"title":"Collection集合（非常重要的一章，涉及到List、Set、Map，HashMap的底层源码分析，面试基本必问）","description":"","frontmatter":{"title":"Collection集合（非常重要的一章，涉及到List、Set、Map，HashMap的底层源码分析，面试基本必问）","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/136596597","date":"2024-03-10 10:16:23"},"headers":[],"relativePath":"tech/csdn/136596597.md","filePath":"tech/csdn/136596597.md","lastUpdated":1797005230000}'),s={name:"tech/csdn/136596597.md"};function p(u,t,d,h,c,g){return n(),a("div",null,[...t[0]||(t[0]=[l('<h1 id="collection集合-非常重要的一章-涉及到list、set、map-hashmap的底层源码分析-面试基本必问" tabindex="-1">Collection集合（非常重要的一章，涉及到List、Set、Map，HashMap的底层源码分析，面试基本必问） <a class="header-anchor" href="#collection集合-非常重要的一章-涉及到list、set、map-hashmap的底层源码分析-面试基本必问" aria-label="Permalink to &quot;Collection集合（非常重要的一章，涉及到List、Set、Map，HashMap的底层源码分析，面试基本必问）&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/136596597" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="_0"></a>集合</h2><h4><a id="t1"></a><a id="1_2"></a>1、集合的理解和好处</h4><h5><a id="1_4"></a>（1）数组</h5><ul><li>长度开始时必须指定，而且一旦指定，不能更改</li><li>保存的必须为同一类型的元素</li><li>使用数组进行增加/删除元素比较麻烦</li></ul><h5><a id="2_10"></a>（2）集合</h5><ul><li>可以动态的保存多个对象，使用比较方便</li><li>提供了一系列方便的操作对象的方法，<code>add,remove,set,get</code>等</li><li>使用集合添加，删除新元素比较简洁，方便</li></ul><h4><a id="t2"></a><a id="2_18"></a>2、集合的框架体系</h4><ul><li><strong>第一类：单列集合（List，Set）</strong></li></ul><p><img src="'+i+'" alt="在这里插入图片描述" loading="lazy"></p><ul><li><strong>第二类：双列集合（Map）</strong>，存放的是键值对形式</li></ul><p><img src="'+o+`" alt="在这里插入图片描述" loading="lazy"></p><h4><a id="t3"></a><a id="3COLLECTION_32"></a>3、COLLECTION接口和常用方法</h4><h5><a id="1COLLECTION_34"></a>（1）COLLECTION接口特点</h5><ul><li>collection实现子类可以存放多个元素，每个元素可以是Object</li><li>有些Collection实现类，可以存放重复的元素，有些不可以</li><li>有些Collection实现类，有些是有序的（List），有些不是有序（Set）</li><li>Collection接口没有直接的实现子类，是需要通过它的子接口Set和List实现的</li></ul><h5><a id="2COLLECTIONArrayList_41"></a>（2）COLLECTION接口方法-以ArrayList为例</h5><pre><code class="language-java">public static void main(String[] args) {
    List list = new ArrayList();
    list.add(&quot;滴滴&quot;);
    list.add(true);
    list.add(10);   //存放的是对象，Integer（10）
    list.remove(1); //删除对应下标元素
    list.remove(true);  //删除指定元素
    list.contains(&quot;jack&quot;);
    list.size();
    list.isEmpty();
    list.addAll(new ArrayList&lt;&gt;(Arrays.asList(&quot;shu&quot;,&quot;sho&quot;,&quot;sho&quot;)));
}
</code></pre><h5><a id="3COLLECTION__58"></a>（3）COLLECTION 接口遍历元素方式</h5><p><strong>第一种方式：Iterator（迭代器）</strong></p><p>Java迭代器（Iterator）是 Java 集合框架中的一种机制，是一种用于遍历集合（如列表、集合和映射等）的接口。</p><p>它提供了一种统一的方式来访问集合中的元素，而不需要了解底层集合的具体实现细节。Iterator本身并不存放对象。</p><p>迭代器接口定义了几个方法，最常用的是以下三个：</p><ul><li><strong>next()</strong> - 返回迭代器的下一个元素，并将迭代器的指针移到下一个位置。</li><li><strong>hasNext()</strong> - 用于判断集合中是否还有下一个元素可以访问。</li><li><strong>remove()</strong> - 从集合中删除迭代器最后访问的元素（可选操作）。</li></ul><p><strong>第二种方式：增强for循环</strong></p><p><strong>两种方式举例：</strong></p><pre><code class="language-java">public static void main(String[] args) {
    // 创建集合
    ArrayList&lt;String&gt; sites = new ArrayList&lt;String&gt;();
    sites.add(&quot;Google&quot;);
    sites.add(&quot;Runoob&quot;);
    sites.add(&quot;Taobao&quot;);
    sites.add(&quot;Zhihu&quot;);
    //创建迭代器，进行遍历,相当于一个指针
    Iterator iterator = sites.iterator();
    while(iterator.hasNext()){
        String str = (String)iterator.next();
        System.out.println(str);
        if(str.equals(&quot;Google&quot;)){   //如果是google，删除当前元素
            iterator.remove();
        }
    }
    //进行下次遍历的时候要对迭代器进行重置
    iterator = sites.iterator();
    //另外一种遍历方式，增强for循环
    for(String str : sites){
        System.out.println(str);
    }
}
</code></pre><h4><a id="t4"></a><a id="4LIST_104"></a>4、LIST接口和常用方法</h4><h5><a id="1List_106"></a>（1）List接口介绍</h5><ul><li>List集合中元素有序，可以重复</li><li>List集合中每个元素都有对应的顺序索引</li><li>List容器中元素都对应一个整数型的序号记录其位置，可以根据序号取元素</li><li>常用的接口实现类有ArrayList,LinkedList和Vector</li></ul><h5><a id="2List_113"></a>（2）List常用方法</h5><p>可以参考COLLECTION的方法介绍，基本一致，具体的建议看官方文档。</p><pre><code class="language-java">public static void main(String[] args) {
    List list = new ArrayList();
    list.add(&quot;张三丰&quot;);
    list.add(&quot;潘小青&quot;);
    list.add(1,&quot;邹昊飞&quot;);  //在index = 1的地方插入
    list.set(1,&quot;明星&quot;);       //在指定index插入设置元素
    list.get(1);            //获取下标为1的元素
    list.remove(1);    //删除下标为1的元素
}
</code></pre><h4><a id="t5"></a><a id="5ArrayList_131"></a>5、ArrayList底层结构与源码分析</h4><h5><a id="1ArrayList_133"></a>（1）ArrayList的注意事项</h5><ul><li>允许所有类型的元素，包括空值null，并且可以多个</li><li>ArrayList是由数组实现数据存储的</li><li>ArrayList基本等同于Vector，除了ArrayList是线程不安全的（执行效率高），<strong>在多线程的情况下，不建议使用ArrayList</strong></li></ul><h5><a id="2ArrayList_139"></a>（2）ArrayList的底层结构</h5><ul><li>ArrayList中维护了一个Object类型的数组elementData <ul><li><code>transient Object[] elementData;</code></li></ul></li><li>当创建ArrayList对象时，<strong>如果使用的是无参构造器，则初始化elementData容量为0，第一次添加，则扩容elementData为10，如果需要再次扩容，则扩容elementData为1.5倍</strong></li><li>如果使用的是<strong>指定大小的构造器，则初始elementData为指定大小，如果需要扩容，则直接扩容elementData为1.5倍。</strong></li></ul><p><strong>核心源代码：</strong></p><pre><code class="language-java">private void grow(int minCapacity) {
    // overflow-conscious code
    int oldCapacity = elementData.length;
    int newCapacity = oldCapacity + (oldCapacity &gt;&gt; 1);		//1.5倍
    if (newCapacity - minCapacity &lt; 0)
        newCapacity = minCapacity;
    if (newCapacity - MAX_ARRAY_SIZE &gt; 0)
        newCapacity = hugeCapacity(minCapacity);
    // minCapacity is usually close to size, so this is a win:
    elementData = Arrays.copyOf(elementData, newCapacity);
}
</code></pre><h4><a id="t6"></a><a id="6Vector_164"></a>6、Vector底层结构与源码分析</h4><h5><a id="1_166"></a>（1）定义说明</h5><ul><li>Vector底层也是一个对象数组，protected Object[] elementData;</li><li>Vector是线程同步的，即线程安全，Vector类的操作方法带有synchronized</li><li>在开发中，需要线程同步安全时，考虑使用Vector</li></ul><h5><a id="2__172"></a>（2） 底层结构</h5><ul><li>当创建Vector对象时，<strong>如果使用的是无参构造器，则初始化elementData容量为0，第一次添加，则扩容elementData为10，如果需要再次扩容，则扩容elementData为2倍</strong></li><li>如果使用的是<strong>指定大小的构造器，则初始elementData为指定大小，如果需要扩容，则直接扩容elementData为2倍。</strong></li></ul><p><strong>源代码：</strong></p><pre><code class="language-java">private void grow(int minCapacity) {
    // overflow-conscious code
    int oldCapacity = elementData.length;
    //扩充为两倍
    int newCapacity = oldCapacity + ((capacityIncrement &gt; 0) ?		//三元运算符
                                     capacityIncrement : oldCapacity);
    if (newCapacity - minCapacity &lt; 0)
        newCapacity = minCapacity;
    if (newCapacity - MAX_ARRAY_SIZE &gt; 0)
        newCapacity = hugeCapacity(minCapacity);
    elementData = Arrays.copyOf(elementData, newCapacity);
}
</code></pre><h5><a id="3_VectorArrayList_194"></a>（3） Vector与ArrayList的对比</h5><div class="table-box"><table><thead><tr><th></th><th>底层结构</th><th>版本</th><th>线程安全（同步）效率</th><th>扩容倍数</th></tr></thead><tbody><tr><td>ArrayList</td><td>可变数组</td><td>jdk1.2</td><td>不安全，效率高</td><td>有参1.5倍<br>无参<br>1.第一次10<br>2.第二次1.5倍</td></tr><tr><td>Vector</td><td>可变数组</td><td>jdk1.0</td><td>安全，效率不高</td><td>有参2倍<br>无参<br>1.第一次10<br>2.第二次2倍</td></tr></tbody></table></div><h4><a id="t7"></a><a id="7LinkedList_203"></a>7、LinkedList底层结构</h4><h5><a id="1__205"></a>（1) 定义说明</h5><ul><li>LinkedList底层维护了一个双向链表</li><li>LinkedList中维护了两个属性first和last，分别指向首节点和尾结点</li><li><strong>LinkedList删除和添加元素的效率 较高</strong></li></ul><h5><a id="2__211"></a>（2） 源码分析</h5><ul><li><p>新增节点，直接在链表尾部新增节点。更改指针指向。</p><ul><li><pre><code class="language-java">void linkLast(E e) {
    final Node&lt;E&gt; l = last;
    final Node&lt;E&gt; newNode = new Node&lt;&gt;(l, e, null);
    last = newNode;
    if (l == null)		//为空和不为空的指向不一样；为空的话，first节点先指向第一个节点
        first = newNode;
    else				//不为空，新节点就需要接上前面那个链表
        l.next = newNode;
    size++;
    modCount++;
}
</code></pre></li></ul></li><li><p>删除节点，在移除prev链和next链的时候分别判断是否是第一个节点和最后一个节点，分开判断和执行，<strong>涉及链表的断链和接链可以学习一下。</strong></p><ul><li><pre><code class="language-java">unlink(Node&lt;E&gt; x) {
    // assert x != null;
    //先去这个节点的三个值
    final E element = x.item;
    final Node&lt;E&gt; next = x.next;
    final Node&lt;E&gt; prev = x.prev;
	//先处理prev，判断是否x前面是否为空，x是不是第一个节点
    if (prev == null) {
        first = next;
    } else {
        prev.next = next;
        x.prev = null;
    }
	//然后处理next，判断x后面是否为空，x是不是最后一个节点
    if (next == null) {
        last = prev;
    } else {
        next.prev = prev;
        x.next = null;
    }

    x.item = null;
    size--;
    modCount++;
    return element;
}
</code></pre></li></ul></li></ul><h4><a id="t8"></a><a id="8ArrayListLinkedList_262"></a>8、ArrayList与LinkedList对比</h4><h5><a id="1ArrayListLinkedList_264"></a>（1）ArrayList与LinkedList对比</h5><div class="table-box"><table><thead><tr><th></th><th>底层结构</th><th>增删的效率</th><th>改查的效率</th></tr></thead><tbody><tr><td>ArrayList</td><td>可变数组</td><td>较低，涉及扩容问题</td><td>较高，直接索引</td></tr><tr><td>LinkedList</td><td>双向链表</td><td>较高，直接断链接链</td><td>较低，遍历链表</td></tr></tbody></table></div><h5><a id="2ArrayListLinkedList_271"></a>（2）如何选择ArrayList和LinkedList</h5><ul><li><p><strong>涉及改查的操作多，选择ArrayList</strong></p></li><li><p><strong>涉及增删的操作比较多，选择LinkedList</strong></p></li><li><p><strong>一般来说，在程序中，80%-90%都是查询，大部分情况选择ArrayList</strong></p></li><li><p>根据具体业务灵活选择</p></li></ul><h4><a id="t9"></a><a id="9Set_283"></a>9、Set接口和常用方法</h4><h5><a id="1_285"></a>（1）接口基本介绍</h5><ul><li>无序（添加和取出的顺序不一致），没有索引</li><li><strong>不允许重复元素，所以最多包含一个null(自动去重)</strong></li><li>继承了COLLECTION接口，方法与COLLECTION接口一致</li></ul><h5><a id="2_Set_291"></a>（2） Set接口的遍历方式</h5><ul><li>可以使用迭代器</li><li>增强for循环</li><li><strong>不能使用索引的方式来获取</strong></li></ul><p><strong>示例:</strong></p><pre><code class="language-java">//遍历方式
//第一种方式，迭代器的方式
Iterator iterator = set.iterator();
while(iterator.hasNext()){
    System.out.println(iterator.next());
}
//第二种方式，采用增强for循环
for(Object o : set){
    System.out.println(&quot;o:&quot;+o);
}
</code></pre><h4><a id="t10"></a><a id="10SetHashSet_314"></a>10、Set接口实现类-HashSet</h4><h5><a id="1_316"></a>（1）接口基本介绍</h5><ul><li><p>继承了Set接口</p></li><li><p><strong>HashSet底层实际上是HashMap，参考源码</strong></p><ul><li><pre><code class="language-java">public HashSet() {
    map = new HashMap&lt;&gt;();
}
</code></pre></li></ul></li><li><p>可以存放null，但是只能有一个null（不能有重复元素）</p></li><li><p><strong>HashSet不保证元素是有序的，取决于hash,再确定索引</strong></p></li></ul><h5><a id="2hashequals_332"></a>（2）底层结构以及源码分析（hash()+equals())</h5><ul><li><strong>HashSet的底层是HashMap</strong></li><li>添加一个元素时，先得到hash值，代码会转为索引</li><li>找到存储数据表table，看这个索引位置是否已经存放的有元素</li><li>如果没有，直接加入</li><li>如果有，调用equals比较，如果相同，就放弃添加，如果不相同，则添加到最后</li><li><strong>在Java8中，如果一条链表的元素个数到达TREEIFY_THRESHOLD(默认是8),并且table的大小 &gt;=MIN_TREEIFY_CAPACITY(默认64),就会进行树化（红黑树）</strong></li></ul><p><strong>源码分析：</strong></p><pre><code class="language-java">//第一步：转为HashMap，所以HashSet的本质就是HashMap
public HashSet() {
        map = new HashMap&lt;&gt;();
    }

//第二步：进入put， PRESENT可以认为是一个常量，所有的HashSet的value都是一样的
public boolean add(E e) {
    return map.put(e, PRESENT)==null;
}
//第三步：进入putVal，也就是整个的核心代码
public V put(K key, V value) {
        return putVal(hash(key), key, value, false, true);
    }

//第四步：核心，将值插入到HashMap中，涉及扩容以及转为红黑树问题
//刚开始的结构是数组+链表
final V putVal(int hash, K key, V value, boolean onlyIfAbsent,
                   boolean evict) {
        Node&lt;K,V&gt;[] tab; Node&lt;K,V&gt; p; int n, i;		//辅助变量
    	//table为HashMap的数组，类型是Node[]
    	//如果当前table为空或者大小为0，第一次扩容到16个空间大小
        if ((tab = table) == null || (n = tab.length) == 0)
            n = (tab = resize()).length;
    
    	//如果当前key的hash值不在tab里面，直接创建新节点加入
        if ((p = tab[i = (n - 1) &amp; hash]) == null)//根据hash值与（n-1)进行与操作得到下标索引值
            tab[i] = newNode(hash, key, value, null);
    
    	//如果当前key的hash值计算得到的索引不在当前表中，就继续判断
        else {
            Node&lt;K,V&gt; e; K k;		//辅助变量
            //判断该key是否已经在HashMap中
            //满足两个条件之一：就不能加入
            //1、准备加入的key值与当前Node的key值相同
            //2、key不为空并且p节点的key的equals()与准备加入的key相同
            //其中的equals函数是根据需要可以重写的，所以具体问题具体分析
            if (p.hash == hash &amp;&amp;
                ((k = p.key) == key || (key != null &amp;&amp; key.equals(k))))
                e = p;
            
            //如果第一个key不相同，就判断当前节点是否是一个红黑树，如果是，则在红黑树上面进行添加
            else if (p instanceof TreeNode)
                e = ((TreeNode&lt;K,V&gt;)p).putTreeVal(this, tab, hash, key, value);
            
            //如果不在红黑树上面，那就在链表中添加节点，遍历当前节点所在的链表
            else {
                //for循环比较该链表，并用bincount计数，判断是否需要转为红黑树
                for (int binCount = 0; ; ++binCount) {
                    
                    //如果后续没有找到，就直接创建一个新的节点插入到后面
                    if ((e = p.next) == null) {
                        p.next = newNode(hash, key, value, null);
                        //如果长度大于等于8的时候，就需要考虑是否需要转换为红黑树了
                        if (binCount &gt;= TREEIFY_THRESHOLD - 1) // -1 for 1st
                            treeifyBin(tab, hash);
                        break;		//for循环无限循环，得通过break来跳出
                    }
                    
                    //在链表中找到了，无需插入，直接break
                    if (e.hash == hash &amp;&amp;
                        ((k = e.key) == key || (key != null &amp;&amp; key.equals(k))))
                        break;		//for循环无限循环，得通过break来跳出
                    p = e;
                }
            }
            if (e != null) { // existing mapping for key
                V oldValue = e.value;
                if (!onlyIfAbsent || oldValue == null)
                    e.value = value;		//这里是hashMap的对传进来相同的key中不同的value进行的更新
                afterNodeAccess(e);
                return oldValue;
            }
        }
        ++modCount;
    	//每次加入一个节点都需要++size，然后再来判断是否需要扩容
        if (++size &gt; threshold)
            resize();
        afterNodeInsertion(evict);
        return null;
    }
</code></pre><h5><a id="3HashSet_426"></a>（3）HashSet的扩容机制</h5><ol><li>HashSet的底层是HashMap，第一次添加是，table数组扩容到16，临界值（threhold）是*加载因子（loadFactor)是0.75 = 12,</li><li>如果table数组使用到了临界值12，就会扩容到16 * 2 = 32，新的临界值就是32 * 0.75 = 24,依此类推</li><li>在Java8中，如果一条链表的元素个数到达TREEIfy——THRESHOLD（默认是8），并且table的大小&gt;=MIN_TREEIFY_CAPACITY（默认是64），就会进行树化（红黑树），否则仍然采用数组的扩容机制</li></ol><h4><a id="t11"></a><a id="11SETLinkedHashSet_434"></a>11、SET接口实现类-LinkedHashSet</h4><h5><a id="1_436"></a>（1）接口基本介绍</h5><ul><li>LinkeHashSet 是HashSet的子类</li><li><strong>linkedHashSet 底层是一个LinkedHashMap，底层维护了一个数组+双向链表</strong>（有head和tail指针）</li><li><strong>LinkedHashSet根据元素的hashCode值来决定元素的存储位置，同时采用链表维护元素插入的时候的相对位置，这可以使得元素是以插入顺序保存的。</strong></li><li>LinkedHashSet不允许添加重复元素</li></ul><h5><a id="2_443"></a>（2）底层源码分析</h5><p>本身数组是<code>HashMap$Node[]</code>类型，存放的元素数据是<code>LinkedHashMap$Entry</code>类型，二者有继承关系</p><pre><code class="language-java">static class Entry&lt;K,V&gt; extends HashMap.Node&lt;K,V&gt; {
    Entry&lt;K,V&gt; before, after;		//继承了HashMapNode，变成了双向链表
    Entry(int hash, K key, V value, Node&lt;K,V&gt; next) {
        super(hash, key, value, next);
    }
}
</code></pre><p><strong>其余的插入操作、扩容操作和判断元素是否相同的操作与HashMap一致。</strong></p><h4><a id="t12"></a><a id="12SetTreeSet_460"></a>12、Set接口实现类—TreeSet</h4><h5><a id="1TreeSet_462"></a>（1）TreeSet注意事项</h5><ol><li>TreeSet接口继承了Set接口</li><li>底层是TreeMap,TreeMap的底层是红黑树</li><li>使用无参构造时，仍然是无序的</li><li>使用有参构造，需要自己传入比较器（匿名内部类来实现制定规则的排序）</li></ol><p><strong>举例：</strong></p><pre><code class="language-java">//无参构造器无序，需要重新定义一个比较器（匿名内部类）
        TreeSet treeSet = new TreeSet(new Comparator() {
            @Override
            public int compare(Object o1, Object o2) {
//                return ((String)o1).compareTo((String)o2);
                //自定义比较函数，如果比较函数中两个值相同，就默认这两个元素相同，不会加入到Set当中
                return ((String)o1).length() - ((String)o2).length();
            }
        });
        treeSet.add(&quot;wwc&quot;);     //底层是TreeMap
        treeSet.add(&quot;liujie&quot;);
        treeSet.add(&quot;luoxiang&quot;);
        treeSet.add(&quot;hanjie&quot;);  //如果是比较长度的话，这个与liujie长度相同，不会加入到treeSet中
        System.out.println(treeSet);
</code></pre><h4><a id="t13"></a><a id="13Map_490"></a>13、Map接口和常用方法</h4><h5><a id="1MapJdk18_492"></a>（1）Map接口的特点（Jdk1.8）</h5><ul><li>Map与COLLECTION并列存在。用于保存具有映射关系的数据Key—Value</li><li><strong>Map中的Key和Value可以是任何引用类型的数据，会封装在<code>HashMap$Node</code>对象中</strong></li><li>Map中的Key不允许重复，原因和HashSet一样</li><li>Map中的value可以重复</li><li>Map的key可以为null，value也可以为null，注意key为null时，只能有一个，value为null时，可以有多个</li><li>常用String类型作为Map的key</li><li>Key和Value存在单向一对一的关系，即可以通过指定的key，总能找到对应的value</li><li><strong>一对k-v是放在一个HashMap $ Node中的，因为Node实现了Entry接口，有些书上也说一对k-v就是一个Entry</strong></li></ul><p><strong>举例：</strong></p><pre><code class="language-java">public static void main(String[] args) {
    Map map = new HashMap();
    map.put(&quot;no1&quot;,&quot;jack&quot;);  //key唯一，相同则覆盖
    map.put(&quot;no1&quot;,&quot;jerry&quot;);
    map.put(null,null);     //都可以为null
    map.put(&quot;no2&quot;,null);    //value可以重复，也可以多个null
    System.out.println(map.get(&quot;no1&quot;)); //通过get方法获取
    System.out.println(map);    //顺序不是加入的顺序
}
</code></pre><h5><a id="2MapNodeEntry_517"></a>（2）Map中Node与Entry的关系辨析</h5><p><strong>Map底层用一个table以数组+链表+红黑书组织HashMap$Node，为了方便管理把Node封装为entry，再将entry放到EntrySet中</strong></p><p><img src="`+r+`" alt="外链图片转存失败,源站可能有防盗链机制,建议将图片保存下来直接上传" loading="lazy"></p><ol><li><p>k-v 最后是HashMap$Node node = newNode(hash, key, value, null)</p></li><li><p>k-v为了方便程序员的遍历，还会创建EntrySet集合，集合存放的元素是Entry，一个Entry对象就有key和value</p><ul><li><pre><code class="language-java">Set&lt;Map.Entry&lt;K, V&gt;&gt; entrySet();  //entryset结构
</code></pre></li></ul></li><li><p>entrySet中，定义的类型是Map.Entry，但<strong>实际上存放的还是HashMap $ Node（Node实现了Map.Entry的接口）</strong></p></li><li><p>当把HashMap $ Node对象存放到entrySet就<strong>方便我们的遍历</strong>（Map本身并没有迭代器），因为Map.Entry提供了重要的方法：K getKey()和V getValue()</p></li></ol><p><strong>举例：</strong></p><pre><code class="language-java">Map map = new HashMap();
map.put(&quot;no1&quot;,123);
//结构：Set&lt;Map.Entry&lt;K, V&gt;&gt; entrySet();
Set set = map.entrySet();
System.out.println(set.getClass());         //HashMap$EntrySet
for(Object entry :set){
    System.out.println(entry.getClass());   //HashMap$Node
    //向下转型Object-&gt;Map.Entry
    Map.Entry entry1 = (Map.Entry)entry;
    System.out.println(&quot;entry1.getKey(): &quot;+entry1.getKey() +&quot;   entry1.getValue():  &quot; + entry1.getValue());
}
</code></pre><h5><a id="3Map_552"></a>（3）Map的常用方法</h5><pre><code class="language-java">Map map = new HashMap();
map.put(&quot;no1&quot;,&quot;jack&quot;);  //添加
map.put(&quot;no2&quot;,&quot;jerry&quot;);  //添加
String  str = (String)map.get(&quot;no1&quot;); //获取
System.out.println(str);
map.size();                 //map大小
map.remove(&quot;no1&quot;);      //删除
System.out.println(map.isEmpty());  //判断是否为空
map.clear();            //清空
System.out.println(map.containsKey(&quot;no2&quot;)); //判断这个键是否存在
</code></pre><h5><a id="4Map_567"></a>（4）Map接口的遍历方法</h5><p>稍微比list，set麻烦，但是基本原理一致</p><pre><code class="language-java">//keyset，获取所有的键
//values，获取所有的值
//entryset，获取所有的键值对
Map map = new HashMap();
map.put(&quot;邓超&quot;, &quot;孙俪&quot;);
map.put(&quot;王宝强&quot;, &quot;马蓉&quot;);
map.put(&quot;宋喆&quot;, &quot;马蓉&quot;);
map.put(&quot;刘令博&quot;, null);
map.put(null, &quot;刘亦菲&quot;);
map.put(&quot;鹿晗&quot;, &quot;关晓彤&quot;);

//第一组：取出所有的key，然后通过get方法获取value，遍历方式为增强for循环和迭代器
Set keyset = map.keySet();
//1、增强for循环
for(Object key : keyset){
    System.out.println(key+&quot;-&quot;+map.get(key));
}
//2、迭代器
Iterator iterator = keyset.iterator();
while(iterator.hasNext()){
    Object key = iterator.next();
    System.out.println(key+&quot;-&quot;+map.get(key));
}

//第二组：把所有的values取出来，遍历所有的values，但是无法获取key
Collection values = map.values();
//1、增强for循环
for(Object value : keyset){
    System.out.println(value);
}
//2、迭代器
iterator = values.iterator();
while(iterator.hasNext()){
    Object value = iterator.next();
    System.out.println(value);
}

//第三组：使用EntrySet，然后使用entry的getKey和getValue方法
Set entrySet = map.entrySet();
//1、增强for循环
for(Object entry : entrySet){
    Map.Entry mentry = (Map.Entry)entry;        //向下转型
    System.out.println(mentry.getKey()+&quot;-&quot;+mentry.getValue());
}
//2、迭代器
iterator = entrySet.iterator();
while(iterator.hasNext()){
    Map.Entry mentry = (Map.Entry)iterator.next();  //向下转型
    System.out.println(mentry.getKey()+&quot;-&quot;+mentry.getValue());
}
</code></pre><h4><a id="t14"></a><a id="14MapHashMap_626"></a>14、Map接口实现类-HashMap</h4><h5><a id="1HashMap_628"></a>（1）HashMap基本介绍</h5><ol><li>HashMap是以key-val对来存储数据的</li><li>HashMap是Map接口使用频率最高的实现类</li><li>如果添加相同的key，则会覆盖原来的key-val，等同于修改</li><li>与HashSet一样，不保证映射的顺序</li><li>HashMap没有实现同步，线程不安全，方法没有做同步互斥的操作，没有synchronized</li></ol><h5><a id="2HashMap_636"></a>（2）HashMap底层源码分析</h5><p><strong>扩容机制：</strong>（与HashSet一样）</p><ol><li>第一次添加是，table数组扩容到16，临界值（threhold）是*加载因子（loadFactor)是0.75 = 12,</li><li>如果table数组使用到了临界值12，就会扩容到16 * 2 = 32，新的临界值就是32 * 0.75 = 24,依此类推</li><li>在Java8中，如果一条链表的元素个数到达TREEIfy——THRESHOLD（默认是8），并且table的大小&gt;=MIN_TREEIFY_CAPACITY（默认是64），就会进行树化（红黑树），否则仍然采用数组的扩容机制</li></ol><p><strong>源码分析参考HashSet</strong></p><h4><a id="t15"></a><a id="15MapHashTable_648"></a>15、Map接口实现类-HashTable</h4><h5><a id="1_650"></a>（1）接口基本介绍</h5><ol><li>存放的是键值对：即 K-V</li><li><strong>hashtable的键和值都不能为null，否则会抛出NullPointerException</strong></li><li>hashTable使用方法基本与HashMap一致</li><li>HashTable是线程安全的（synchronized），hashMap是线程不安全的</li></ol><p><strong>示例：</strong></p><pre><code class="language-java">        Hashtable hashtable = new Hashtable();
        hashtable.put(&quot;no1&quot;,1);     //添加
//        hashtable.put(&quot;no1&quot;,null);  //空指针异常NullPointerException
//        hashtable.put(null,1);      //空指针异常NullPointerException
        hashtable.put(&quot;no1&quot;,2);     //替换
        hashtable.remove(&quot;no1&quot;);  //删除
        System.out.println(hashtable);
</code></pre><h5><a id="2_669"></a>（2）源码分析</h5><ul><li><p>底层是数组+链表，不会转化成红黑树</p><ul><li><pre><code class="language-java">//数组
Entry&lt;?,?&gt; tab[] = table;

//单个节点结构为链表
private static class Entry&lt;K,V&gt; implements Map.Entry&lt;K,V&gt; {
    final int hash;		
    final K key;
    V value;
    Entry&lt;K,V&gt; next;
</code></pre></li></ul></li><li><p>初始化容量为11，有一个临界值threhold = 当前容量 * loadFactor（0.75），超过临界值便会扩容，扩容机制为原来的两倍+1</p><ul><li><pre><code class="language-java">int newCapacity = (oldCapacity &lt;&lt; 1) + 1;
</code></pre></li></ul></li></ul><h5><a id="3_HashMapHashTable_691"></a>（3） HashMap与HashTable对比</h5><div class="table-box"><table><thead><tr><th></th><th>版本</th><th>线程安全（同步）</th><th>效率</th><th>允许null</th></tr></thead><tbody><tr><td>HashMap</td><td>1.2</td><td>不安全</td><td>高</td><td>可以</td></tr><tr><td>Hashtable</td><td>1.0</td><td>安全</td><td>低</td><td>不可以</td></tr></tbody></table></div><h4><a id="t16"></a><a id="16MapTreeMap_698"></a>16、Map接口实现类TreeMap</h4><h5><a id="1_700"></a>（1）接口基本介绍</h5><ol><li>TreeMap接口继承了Map接口</li><li>TreeMap的底层是红黑树</li><li>使用无参构造时，仍然是无序的</li><li>使用有参构造，需要自己传入比较器（匿名内部类来实现制定规则的排序）</li></ol><h5><a id="2_707"></a>（2）源码分析</h5><pre><code class="language-java">public V put(K key, V value) {	//添加元素的底层源码
    Entry&lt;K,V&gt; t = root;
    if (t == null) {			//当前为空的话，直接创新节点，加入到红黑树当中
        compare(key, key); // type (and possibly null) check
		//第一次加入数据也会进行比较，但是比较的话，是传入相同的值，排除非空的情况
        root = new Entry&lt;&gt;(key, value, null);
        size = 1;
        modCount++;
        return null;
    }
    int cmp;
    Entry&lt;K,V&gt; parent;
    // split comparator and comparable paths
    Comparator&lt;? super K&gt; cpr = comparator;	//如果自定义比较器不为空的话，也就是构造器传入了一个比较器的情况
    if (cpr != null) {
        do {					//遍历红黑树结构，看是否找到节点，通过比较器进行判断
            parent = t;
            cmp = cpr.compare(key, t.key);
            if (cmp &lt; 0)
                t = t.left;
            else if (cmp &gt; 0)
                t = t.right;
            else
                return t.setValue(value);	//找到了的话，直接覆盖原来的值，并返回
        } while (t != null);
    }
    else {			//没有传入比较器的情况，调用之前设置的比较器
        if (key == null)
            throw new NullPointerException();
        @SuppressWarnings(&quot;unchecked&quot;)
            Comparable&lt;? super K&gt; k = (Comparable&lt;? super K&gt;) key;
        do {
            parent = t;
            cmp = k.compareTo(t.key);
            if (cmp &lt; 0)
                t = t.left;
            else if (cmp &gt; 0)
                t = t.right;
            else
                return t.setValue(value);
        } while (t != null);
    }			
    //如果都没有找到，就需要在红黑树中，插入一个节点
    Entry&lt;K,V&gt; e = new Entry&lt;&gt;(key, value, parent);
    if (cmp &lt; 0)
        parent.left = e;
    else
        parent.right = e;
    fixAfterInsertion(e);
    size++;
    modCount++;
    return null;
}
</code></pre><h4><a id="t17"></a><a id="17MapProperties_767"></a>17、Map接口实现类-Properties</h4><h5><a id="1_769"></a>（1）基本介绍</h5><ol><li>Properties类继承自hashtable类并且实现了Map接口也是一种使用键值对的形式来保存数据</li><li>使用方法与HashTable类似</li><li>Properties可以用于从xxx.porperties文件之中，加载数据到Properties类对象，并进行读取和修改。xxx.properties文件通常作为配置文件。</li></ol><h5><a id="2_775"></a>（2）常用方法</h5><pre><code class="language-java">Properties properties = new Properties();
//properties.put(null, &quot;abc&quot;);//抛出 空指针异常
//properties.put(&quot;abc&quot;, null); //抛出 空指针异常
properties.put(&quot;john&quot;, 100);//k-v
properties.put(&quot;lucy&quot;, 100);
properties.put(&quot;lic&quot;, 100);
properties.put(&quot;lic&quot;, 88);//如果有相同的key ， value 被替换
System.out.println(&quot;properties=&quot; + properties);
properties.remove(&quot;lic&quot;);       //删除
System.out.println(properties.get(&quot;lucy&quot;));     //查找
</code></pre><h4><a id="t18"></a><a id="18_792"></a>18、总结，如何选择集合实现类</h4><p>选择什么集合实现类，主要取决于业务操作特点。</p><p><strong>主要参考以下几点：</strong></p><ul><li><strong>先判断存储类型（单列/双列）（一组对象/键值对形式）</strong><ul><li><strong>一组对象[单列]：Collection接口</strong><ul><li><strong>允许重复：List</strong><ul><li><strong>增删多：LinkedList[底层是双向链表]</strong></li><li><strong>改查多：ArrayList[底层是Object类型的可变数组]</strong></li></ul></li><li><strong>不允许重复：Set</strong><ul><li><strong>无序：hashSet[底层是HashMap，维护了一个哈希表[数组+链表+红黑树]]</strong></li><li><strong>排序：TreeSet</strong></li><li><strong>插入和取出顺序一致：LinkedHashSet，[数组+双向链表]</strong></li></ul></li></ul></li><li><strong>一组键值对[双列]：Map</strong><ul><li><strong>键无序：HashMap[底层是哈希表：jdk7：数组+链表，jdk8：数组+链表+红黑树]</strong></li><li><strong>键排序：TreeMap</strong></li><li><strong>键插入和取出顺序一致：LinkedHashMap</strong></li><li><strong>读取文件 Properties</strong></li></ul></li></ul></li></ul><h4><a id="t19"></a><a id="19COLLECTION_815"></a>19、COLLECTION工具类</h4><h5><a id="1_817"></a>（1）工具类基本介绍</h5><ul><li>Collections是一个集成了Set，List，Map的工具类</li><li>Collections中提供了一系列静态的方法对集合进行排序、查询、修改等操作</li></ul><h5><a id="2staticList_822"></a>（2）排序操作（均为static方法，针对List进行排序）</h5><p><strong>方法举例：</strong></p><pre><code class="language-java">/创建ArrayList 集合，用于测试.
List list = new ArrayList();
list.add(&quot;tom&quot;);
list.add(&quot;smith&quot;);
list.add(&quot;king&quot;);
list.add(&quot;milan&quot;);
list.add(&quot;tom&quot;);

//1、sort(list)针对元素的顺序比较后进行排序
Collections.sort(list);
//2、sort(list, Comparator)添加指定的比较器进行排序
Collections.sort(list, new Comparator() {
    @Override
    public int compare(Object o1, Object o2) {
        //这里指定顺序进行排序
        return ((String)o1).length() - ((String)o2).length();
    }
});
//3、reverse(List)反转list比较
Collections.reverse(list);
//4、shuffle(List)随机排序
Collections.shuffle(list);
//5、swap(list, int, int)交换元素位置
Collections.swap(list, 1, 3);
System.out.println(list);
</code></pre><h5><a id="3_854"></a>（3）其他方法</h5><pre><code class="language-java">//6、max(Collection)返回最大元素,可以添加比较器，自行设定规则，来确定最大
System.out.println(Collections.max(list));
Collections.max(list, new Comparator() {
    @Override
    public int compare(Object o1, Object o2) {
        //这里指定长度进行排序
        return ((String)o1).length() - ((String)o2).length();
    }
});
//7、min参考max，方法一致
//8、frequency(Collection, Object)统计元素出现次数
System.out.println(Collections.frequency(list,&quot;tom&quot;));
//9、copy(List dest, List src)将src中的内容复制到dest中
List list2 = new ArrayList();
for (int i = 0; i &lt; 10; i++) {
    list2.add(i);
}
Collections.copy(list2, list);   //list2的实际元素要比list多，不然会越界
System.out.println(list2);
//10、replaceAll(list, oldVal, newVal)将新值替换所有旧值
Collections.replaceAll(list,&quot;tom&quot;,&quot;merry&quot;);
System.out.println(list);
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const q=e(s,[["render",p]]);export{m as __pageData,q as default};
