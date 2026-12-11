import{_ as a,o as p,c as l,a2 as e}from"./chunks/framework.DZ4hGonn.js";const c=JSON.parse('{"title":"Numpy知识点回顾与学习","description":"","frontmatter":{"title":"Numpy知识点回顾与学习","customTag":"tech>Python机器学习入门","source":"https://blog.csdn.net/m0_46335449/article/details/132715945","date":"2023-09-06 15:11:03"},"headers":[],"relativePath":"tech/csdn/132715945.md","filePath":"tech/csdn/132715945.md","lastUpdated":1797005230000}'),i={name:"tech/csdn/132715945.md"};function t(r,n,u,o,s,y){return p(),l("div",null,[...n[0]||(n[0]=[e(`<h1 id="numpy知识点回顾与学习" tabindex="-1">Numpy知识点回顾与学习 <a class="header-anchor" href="#numpy知识点回顾与学习" aria-label="Permalink to &quot;Numpy知识点回顾与学习&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/132715945" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h2><a id="t0"></a><a id="Numpy_0"></a>Numpy知识点回顾与学习</h2><h3><a id="t1"></a><a id="Numpy_2"></a>什么是Numpy？</h3><p>Numpy使用Python进行科学计算的基础包。因为机器学习当中很多都会用到数组、线性代数等知识，经常需要和数组打交道，所以Numpy学习成为了科研之路上必须掌握的一门技能。Numpy包含以下的内容：</p><ul><li>一个强大的N维数组对象，可以通过这个对象进行矩阵的运算。</li><li>复杂的（广播）功能。</li><li>用于集成C/C++代码的工具。</li><li>有用的线性代数，傅里叶变换和随机数功能。</li><li>可以作为**通用数据的高校多维容器，定义任意的数据类型。**可以与各种数据库集成。</li></ul><h3><a id="t2"></a><a id="Numpy_12"></a>Numpy数据类型</h3><p>Numpy支持比Python更多的数据类型。</p><p>比如：</p><ul><li>5种基本数字类型：布尔型（bool），整数（int),无符号整数（uint），浮点数和复数。</li><li>8位长、16位长、32位长、64位长的整型数字和无符好整型数字</li></ul><h3><a id="t3"></a><a id="Numpy_21"></a>Numpy创建数组</h3><ul><li>numpy.array([需要的数组])</li><li>numpy.empty(shape,dtype=float,order=‘C’) <ul><li>shape为数组形状，例如[3,2]</li><li>dtype为数据类型，为可选</li><li>order为内存中存储元素的顺序，有’c’和‘f’两种方式,代表行优先和列优先。</li></ul></li><li>numpy.zeros(shape,dtype,order=‘C’) <ul><li>创建指定形状的数组，数组元素以0来填充</li></ul></li><li>numpy.ones(shape,dtype,order=‘C’) <ul><li>创建指定形状的数组，数组元素以1来填充</li></ul></li><li>numpy.zeros_like() <ul><li>创建与某个数组形状相同的数组，所有元素为0</li></ul></li><li>numpy.ones_like() <ul><li>创建与某个数组形状相同的数组，所有元素为1</li></ul></li><li>numpy.asarray() <ul><li>创建数组，可以将列表、元组转化为数组</li></ul></li><li>numpy.arange(start,stop,step,dtype) <ul><li>根据起始和终止设置范围，step设置为步长，生成ndarray</li></ul></li><li>numpy.linespace(start,stop,num=50,endpoint=True,retstep=False,dtype=None) <ul><li>根据样本的起始和终止位置，以及样本数，设置是否包含stop的值，retstep为间距，为等差数列</li></ul></li><li>numpy.logspace(start,stop,num,endpoint,base,dtype) <ul><li>基本同linespace，base是指去对数的时候log的下标。创建一个等比数列</li></ul></li></ul><pre><code class="language-python">#创建数组的各种方法
print(np.array([[1,2,3],[4,5,6]])) 
print(np.arange(10,20,2)) 
a = [(1,2,3),(4,5,6)] 
print(np.asarray(a)) 
print(np.ones((4,3),int,&#39;c&#39;)) print(np.linspace(10,20,5,False,True,float)) print(np.logspace(0,9,10,True,base=2))
</code></pre><pre><code>## Numpy的切片和索引
</code></pre><p>Numpy对象的内容可以通过索引和切片用来访问和修改，与Python中list的切片一样。</p><p>切面与索引举例：</p><pre><code class="language-python">#单维数组 
a = np.arange(10) 
print(slice(2,7,2)) 
print(a[2:7:2]) 
print(a[2:])  

#多维数组 
a = np.array([[1,2,3],[3,4,5],[4,5,6]]) 
print(a[1:])            #输出第二行和第三行 
print(a[...,1])         #第二列元素 
print(a[1,...])         #第二行元素 
print(a[...,1:])        #第二列以及后面的所有元素
</code></pre><h4><a id="t4"></a><a id="_75"></a>高级索引</h4><ul><li><p>整数数组索引</p><ul><li><p>一个数组访问另外一个数组，这个数组中的元素都是目标数组的某个维度的索引值。</p><pre><code class="language-python">import numpy as np    
x = np.array([[1,  2],  [3,  4],  [5,  6]])  
y = x[[0,1,2],  [0,1,0]]   
#访问（0，0），（1,1,），（2,0）这三个位置的元素
print (y)
</code></pre></li></ul></li><li><p>​ 布尔索引</p><ul><li>通过布尔运算，来获取符合指定条件的元素的数组。</li></ul><pre><code class="language-python">x = np.array([[  0,  1,  2],[  3,  4,  5],[  6,  7,  8],[  9,  10,  11]])  
print(x[x&gt;5])

a = np.array([np.nan,  1,2,np.nan,3,4,5])   
print (a[~np.isnan(a)])

a = np.array([1,  2+6j,  5,  3.5+5j])   
print (a[np.iscomplex(a)])
</code></pre></li><li><p>花式索引</p><ul><li>花式索引指的是利用整数数组进行索引。 **花式索引根据索引数组的值作为目标数组的某个轴的下标来取值。**花式索引跟切片不一样，它总是将数据复制到新数组中。</li></ul><pre><code class="language-python">x=np.arange(32).reshape((8,4)) 
print(x) 
# 二维数组读取指定下标对应的行 
print(&quot;-------读取下标对应的行-------&quot;) 
print (x[[4,2,1,7]])
</code></pre></li></ul><h3><a id="t5"></a><a id="Numpy_116"></a>Numpy广播</h3><p>广播（Broadcast)是numpy对不同形状的数组进行数值计算的方式。</p><pre><code class="language-python">#如果两个数组 a 和 b 形状相同，即满足 a.shape == b.shape，那么 a*b 的结果就是 a 与 b 数组对应位相乘。这要求维数相同，且各维度的长度相同。
a = np.array([1,2,3,4])  
b = np.array([10,20,30,40])  
c = a * b  
print (c)
#当运算中的 2 个数组的形状不同时，numpy 将自动触发广播机制
a = np.array([[ 0, 0, 0],            
            [10,10,10],            
            [20,20,20],            
            [30,30,30]]) 
b = np.array([0,1,2]) 
print(a + b)
&quot;&quot;&quot;
输出结果为：
[[ 0  1  2]  
[10 11 12]  
[20 21 22]  
[30 31 32]]
&quot;&quot;&quot;
</code></pre><p>广播的规则：</p><ul><li>让所有输入数组都向其中形状最长的数组看齐，形状中不足的部分都通过在前面加 1 补齐。</li><li>输出数组的形状是输入数组形状的各个维度上的最大值。</li><li>如果输入数组的某个维度和输出数组的对应维度的长度相同或者其长度为 1 时，这个数组能够用来计算，否则出错。</li><li>当输入数组的某个维度的长度为 1 时，沿着此维度运算时都用此维度上的第一组值。</li></ul></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const m=a(i,[["render",t]]);export{c as __pageData,m as default};
