import{_ as n,o as t,c as o,a2 as r}from"./chunks/framework.DZ4hGonn.js";const h=JSON.parse('{"title":"Java多线程","description":"","frontmatter":{"title":"Java多线程","customTag":"tech>JavaSE","source":"https://blog.csdn.net/m0_46335449/article/details/145325179","date":"2025-01-23 16:04:21"},"headers":[],"relativePath":"tech/csdn/145325179.md","filePath":"tech/csdn/145325179.md","lastUpdated":1797005230000}'),a={name:"tech/csdn/145325179.md"};function i(l,e,c,s,d,u){return t(),o("div",null,[...e[0]||(e[0]=[r(`<h1 id="java多线程" tabindex="-1">Java多线程 <a class="header-anchor" href="#java多线程" aria-label="Permalink to &quot;Java多线程&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/145325179" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="Java_0"></a><span class="words-blog hl-git-1">Java</span>多线程</h2><p>现在多线程有比较多的方法实现。目前在实习期间这边主要是采用线程池的方法来实现。</p><p>多线程是 Java 中非常重要的一个特性，它允许程序同时执行多个任务，从而提高程序的效率和响应能力。在本文中，我们将详细介绍多线程的概念、优势、实现方式以及相关的高级并发工具和应用场景。</p><hr><h3><a id="t1"></a><a id="1__8"></a>1. 什么是多线程</h3><p>多线程是指在一个程序中同时运行多个线程，每个线程可以看作是一个独立的执行路径。线程是操作系统调度的最小单位，而一个进程可以包含多个线程。</p><p>在 Java 中，线程由 <code>Thread</code> <span class="new-words-blog"> 类 <i alt="类" class="words-blog-icon"></i></span>或实现 <code>Runnable</code> 接口来表示。多线程的核心思想是并发执行任务，从而提高程序的性能。</p><hr><h3><a id="t2"></a><a id="2__16"></a>2. 多线程的优势</h3><ol><li><strong>提高资源利用率</strong>：多线程可以充分利用多核 CPU 的计算能力，提升程序的执行效率。</li><li><strong>提高程序响应性</strong>：在 GUI 应用中，主线程可以处理用户交互，后台线程可以执行耗时任务，避免界面卡顿。</li><li><strong>简化程序设计</strong>：将复杂的任务分解为多个线程独立执行，逻辑更清晰。</li><li><strong>支持异步操作</strong>：多线程可以实现异步任务处理，避免阻塞主线程。</li></ol><hr><h3><a id="t3"></a><a id="3__25"></a>3. 创建和管理线程</h3><p>在 Java 中，创建线程有以下几种方式：</p><h4><a id="t4"></a><a id="31__Thread__29"></a>3.1 继承 <code>Thread</code> 类</h4><pre><code class="language-java">class MyThread extends Thread {
    @Override
    public void run() {
        System.out.println(&quot;Thread is running...&quot;);
    }
}

public class Main {
    public static void main(String[] args) {
        MyThread thread = new MyThread();
        thread.start(); // 启动线程
    }
}
</code></pre><h4><a id="t5"></a><a id="32__Runnable__47"></a>3.2 实现 <code>Runnable</code> 接口</h4><pre><code class="language-java">class MyRunnable implements Runnable {
    @Override
    public void run() {
        System.out.println(&quot;Thread is running...&quot;);
    }
}

public class Main {
    public static void main(String[] args) {
        Thread thread = new Thread(new MyRunnable());
        thread.start();
    }
}
</code></pre><h4><a id="t6"></a><a id="33__65"></a>3.3 使用线程池</h4><p>线程池是管理线程的高级方式，推荐在实际开发中使用。线程池（<span class="words-blog hl-git-1">Thread</span> Pool）是一种多线程管理机制，它通过提前创建一组线程来处理任务，避免了频繁创建和销毁线程的开销。线程池可以复用线程，提升程序性能，并提供更好的资源管理。</p><p>在 Java 中，线程池由 <code>java.util.concurrent</code> 包中的 <code>Executor</code> 框架提供，主要通过 <code>ExecutorService</code> 接口和其实现类来使用。</p><h4><a id="t7"></a><a id="_71"></a>为什么使用线程池？</h4><ol><li><strong>减少资源消耗</strong>：线程池通过复用线程，避免了频繁创建和销毁线程的开销。</li><li><strong>提高响应速度</strong>：任务到达时可以直接复用已有线程，无需等待新线程创建。</li><li><strong>提高线程管理能力</strong>：线程池可以限制线程的数量，避免系统资源耗尽。</li><li><strong>简化并发编程</strong>：线程池提供了方便的 API，简化了多线程任务的管理。</li></ol><hr><h4><a id="t8"></a><a id="_80"></a>线程池的常见类型</h4><p>Java 提供了几个常见的线程池实现，可以通过 <code>Executors</code> 工厂类创建：</p><ol><li><p><strong><code>newFixedThreadPool(int nThreads)</code></strong></p><ul><li><p>创建一个固定大小的线程池。</p></li><li><p>适用于需要限制线程数量的场景。</p></li><li><p>示例：</p><pre><code class="language-java">ExecutorService executor = Executors.newFixedThreadPool(3);
</code></pre></li></ul></li><li><p><strong><code>newCachedThreadPool()</code></strong></p><ul><li><p>创建一个可缓存的线程池，线程数量不固定，空闲线程会被回收。</p></li><li><p>适用于短时间内需要大量线程的场景。</p></li><li><p>示例：</p><pre><code class="language-java">ExecutorService executor = Executors.newCachedThreadPool();
</code></pre></li></ul></li><li><p><strong><code>newSingleThreadExecutor()</code></strong></p><ul><li><p>创建一个单线程的线程池，所有任务按顺序执行。</p></li><li><p>适用于需要顺序执行任务的场景。</p></li><li><p>示例：</p><pre><code class="language-java">ExecutorService executor = Executors.newSingleThreadExecutor();
</code></pre></li></ul></li><li><p><strong><code>newScheduledThreadPool(int corePoolSize)</code></strong></p><ul><li><p>创建一个支持定时和周期性任务的线程池。</p></li><li><p>适用于需要定时任务的场景。</p></li><li><p>示例：</p><pre><code class="language-java">ScheduledExecutorService executor = Executors.newScheduledThreadPool(2);
</code></pre></li></ul></li></ol><hr><h4><a id="t9"></a><a id="_134"></a>线程池的使用方法</h4><p>以下是线程池的常见使用步骤：</p><ol><li><strong>创建线程池</strong>：通过 <code>Executors</code> 工厂类创建线程池。</li><li><strong>提交任务</strong>：使用 <code>execute()</code> 或 <code>submit()</code> 方法提交任务。</li><li><strong>关闭线程池</strong>：使用 <code>shutdown()</code> 或 <code>shutdownNow()</code> 方法关闭线程池。</li></ol><h5><a id="_142"></a>示例：固定大小线程池</h5><pre><code class="language-java">import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class ThreadPoolExample {
    public static void main(String[] args) {
        // 创建一个固定大小为3的线程池
        ExecutorService executor = Executors.newFixedThreadPool(3);

        // 提交5个任务到线程池
        for (int i = 1; i &lt;= 5; i++) {
            int taskId = i;
            executor.execute(() -&gt; {
                System.out.println(&quot;Task &quot; + taskId + &quot; is running on thread: &quot; + Thread.currentThread().getName());
                try {
                    Thread.sleep(1000); // 模拟任务执行时间
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            });
        }

        // 关闭线程池
        executor.shutdown();
        System.out.println(&quot;All tasks submitted.&quot;);
    }
}
</code></pre><p><strong>输出示例</strong>：</p><pre><code>Task 1 is running on thread: pool-1-thread-1
Task 2 is running on thread: pool-1-thread-2
Task 3 is running on thread: pool-1-thread-3
Task 4 is running on thread: pool-1-thread-1
Task 5 is running on thread: pool-1-thread-2
All tasks submitted.
</code></pre><hr><h4><a id="t10"></a><a id="_submit__Future__186"></a>使用 <code>submit()</code> 和 <code>Future</code> 获取任务结果</h4><p>线程池的 <code>submit()</code> 方法可以返回一个 <code>Future</code> 对象，用于获取任务的执行结果或捕获异常。</p><h5><a id="_submit__Future_190"></a>示例：使用 <code>submit()</code> 和 <code>Future</code></h5><pre><code class="language-java">import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class FutureExample {
    public static void main(String[] args) {
        ExecutorService executor = Executors.newFixedThreadPool(2);

        // 提交任务并获取 Future 对象
        Future&lt;Integer&gt; future = executor.submit(() -&gt; {
            System.out.println(&quot;Task is running on thread: &quot; + Thread.currentThread().getName());
            Thread.sleep(2000); // 模拟任务执行时间
            return 42; // 返回结果
        });

        try {
            // 获取任务结果
            Integer result = future.get();
            System.out.println(&quot;Task result: &quot; + result);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            executor.shutdown();
        }
    }
}
</code></pre><hr><h4><a id="t11"></a><a id="_223"></a><span class="words-blog hl-git-1">定时任务</span>线程池</h4><p><code>ScheduledExecutorService</code> 提供了定时和周期性任务的支持。</p><h5><a id="_227"></a>示例：定时任务</h5><pre><code class="language-java">import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class ScheduledThreadPoolExample {
    public static void main(String[] args) {
        ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);

        // 定时任务：延迟2秒后执行
        scheduler.schedule(() -&gt; {
            System.out.println(&quot;Task executed after 2 seconds.&quot;);
        }, 2, TimeUnit.SECONDS);

        // 周期性任务：延迟1秒后每3秒执行一次
        scheduler.scheduleAtFixedRate(() -&gt; {
            System.out.println(&quot;Periodic task executed at: &quot; + System.currentTimeMillis());
        }, 1, 3, TimeUnit.SECONDS);

        // 运行10秒后关闭线程池
        scheduler.schedule(() -&gt; {
            scheduler.shutdown();
            System.out.println(&quot;Scheduler shutdown.&quot;);
        }, 10, TimeUnit.SECONDS);
    }
}
</code></pre><hr><h4><a id="t12"></a><a id="_259"></a>线程池的注意事项</h4><ol><li><strong>线程池大小的选择</strong>： <ul><li>线程池大小应根据任务的性质和系统资源来选择。</li><li>CPU 密集型任务：线程池大小应接近 CPU 核心数。</li><li>I/O 密集型任务：线程池大小可以大于 CPU 核心数。</li></ul></li><li><strong>避免线程泄漏</strong>： <ul><li>使用完线程池后，必须调用 <code>shutdown()</code> 方法关闭线程池。</li><li>如果不关闭线程池，程序可能无法正常退出。</li></ul></li><li><strong>任务队列的使用</strong>： <ul><li>线程池内部使用任务队列存储待执行任务。</li><li>如果任务过多，可能导致队列溢出。</li></ul></li><li><strong>异常处理</strong>： <ul><li>在线程池中，未捕获的异常可能导致线程终止。</li><li>推荐在任务中使用 <code>try-catch</code> 捕获异常。</li></ul></li></ol><pre><code class="language-java">import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Main {
    public static void main(String[] args) {
        ExecutorService executor = Executors.newFixedThreadPool(3);
        for (int i = 0; i &lt; 5; i++) {
            executor.execute(() -&gt; System.out.println(&quot;Thread is running...&quot;));
        }
        executor.shutdown();
    }
}
</code></pre><hr><h3><a id="t13"></a><a id="4__292"></a>4. 线程的<span class="new-words-blog"> 生命周期 <i alt="生命周期" class="words-blog-icon"></i></span></h3><p>线程的生命周期包括以下几个状态：</p><ol><li><strong>新建（New）</strong>：线程对象被创建，但未调用 <code>start()</code> 方法。</li><li><strong>就绪（Runnable）</strong>：调用 <code>start()</code> 方法后，线程进入就绪状态，等待 CPU 调度。</li><li><strong>运行（Running）</strong>：线程被 CPU 调度后开始执行。</li><li><strong>阻塞（Blocked）</strong>：线程因等待资源或锁而暂停执行。</li><li><strong>终止（Terminated）</strong>：线程执行完毕或被强制终止。</li></ol><hr><h3><a id="t14"></a><a id="5__304"></a>5. 线程同步和互斥</h3><p>在多线程环境中，多个线程可能会同时访问共享资源，导致数据不一致的问题。为了解决这个问题，可以使用线程同步和互斥机制。</p><h4><a id="t15"></a><a id="51__synchronized__308"></a>5.1 使用 <code>synchronized</code> 关键字</h4><pre><code class="language-java">class Counter {
    private int count = 0;

    public synchronized void increment() {
        count++;
    }

    public synchronized int getCount() {
        return count;
    }
}
</code></pre><h4><a id="t16"></a><a id="52__ReentrantLock_324"></a>5.2 使用 <code>ReentrantLock</code></h4><pre><code class="language-java">import java.util.concurrent.locks.ReentrantLock;

class Counter {
    private int count = 0;
    private final ReentrantLock lock = new ReentrantLock();

    public void increment() {
        lock.lock();
        try {
            count++;
        } finally {
            lock.unlock();
        }
    }

    public int getCount() {
        return count;
    }
}
</code></pre><hr><h3><a id="t17"></a><a id="6__350"></a>6. 线程调度和控制</h3><p>线程调度是指操作系统根据一定的算法分配 <span class="new-words-blog"> CPU <i alt="CPU" class="words-blog-icon"></i></span> 时间片给线程。Java 提供了一些方法来控制线程的执行：</p><ul><li><code>sleep(long millis)</code>：让线程休眠指定时间。</li><li><code>join()</code>：等待线程执行完毕。</li><li><code>yield()</code>：让出当前线程的 CPU 时间片。</li><li><code>setPriority(int priority)</code>：设置线程优先级。</li></ul><p>示例：</p><pre><code class="language-java">public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread thread = new Thread(() -&gt; {
            for (int i = 0; i &lt; 5; i++) {
                System.out.println(&quot;Thread is running...&quot;);
                try {
                    Thread.sleep(1000);
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        });
        thread.start();
        thread.join(); // 等待线程执行完毕
        System.out.println(&quot;Main thread finished.&quot;);
    }
}
</code></pre><hr><h3><a id="t18"></a><a id="7__383"></a>7. <span class="words-blog hl-git-1">线程安全</span>和共享资源</h3><p>线程安全是指多个线程访问共享资源时，程序的行为是可预测的。常见的线程安全问题包括：</p><ol><li><strong>数据竞争</strong>：多个线程同时修改共享变量。</li><li><strong>死锁</strong>：多个线程相互等待对方释放资源。</li></ol><p>解决方法：</p><ul><li>使用 <code>synchronized</code> 或 <code>Lock</code> 保护共享资源。</li><li>避免嵌套锁，减少死锁风险。</li><li>使用线程安全的集合类，如 <code>ConcurrentHashMap</code>。</li></ul><hr><h3><a id="t19"></a><a id="8__398"></a>8. <span class="new-words-blog"> 并发编程 <i alt="并发编程" class="words-blog-icon"></i></span>实践</h3><p>在实际开发中，以下是一些常见的并发编程实践：</p><ol><li><p><strong>生产者-消费者模型</strong><br> 使用阻塞队列实现生产者和消费者之间的通信。</p><pre><code class="language-java">import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;

public class ProducerConsumer {
    public static void main(String[] args) {
        BlockingQueue&lt;Integer&gt; queue = new ArrayBlockingQueue&lt;&gt;(10);

        Thread producer = new Thread(() -&gt; {
            try {
                for (int i = 0; i &lt; 10; i++) {
                    queue.put(i);
                    System.out.println(&quot;Produced: &quot; + i);
                }
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        });

        Thread consumer = new Thread(() -&gt; {
            try {
                for (int i = 0; i &lt; 10; i++) {
                    int value = queue.take();
                    System.out.println(&quot;Consumed: &quot; + value);
                }
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
        });

        producer.start();
        consumer.start();
    }
}
</code></pre></li><li><p><strong>线程池的使用</strong><br> 使用线程池管理线程，避免频繁创建和销毁线程。</p></li></ol><hr><h3><a id="t20"></a><a id="9_Java__446"></a>9. Java 高级并发工具</h3><p>Java 提供了一些高级并发工具，简化了多线程编程：</p><ol><li><strong><code>CountDownLatch</code></strong>：用于等待多个线程完成任务。</li><li><strong><code>CyclicBarrier</code></strong>：用于让多个线程在某个点上同步。</li><li><strong><code>Semaphore</code></strong>：用于控制同时访问资源的线程数量。</li><li><strong><code>ExecutorService</code></strong>：线程池管理工具。</li><li><strong><code>ForkJoinPool</code></strong>：用于分治任务的线程池。</li></ol><p>示例：<code>CountDownLatch</code></p><pre><code class="language-java">import java.util.concurrent.CountDownLatch;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        CountDownLatch latch = new CountDownLatch(3);

        for (int i = 0; i &lt; 3; i++) {
            new Thread(() -&gt; {
                System.out.println(Thread.currentThread().getName() + &quot; finished.&quot;);
                latch.countDown();
            }).start();
        }

        latch.await(); // 等待所有线程完成
        System.out.println(&quot;All threads finished.&quot;);
    }
}
</code></pre><hr><h3><a id="t21"></a><a id="10__480"></a>10. 多线程应用场景</h3><ol><li><strong>Web 服务器</strong>：处理多个用户请求。</li><li><strong>文件处理</strong>：同时读取和写入多个文件。</li><li><strong>游戏开发</strong>：处理玩家输入、渲染画面和后台逻辑。</li><li><strong>数据处理</strong>：并行处理大数据任务。</li><li><strong>爬虫程序</strong>：同时抓取多个网页。</li></ol></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const g=n(a,[["render",i]]);export{h as __pageData,g as default};
