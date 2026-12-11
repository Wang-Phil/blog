import{_ as t,o as i,c as a,a2 as e}from"./chunks/framework.DZ4hGonn.js";const m=JSON.parse('{"title":"排序的基本操作","description":"","frontmatter":{"title":"排序的基本操作","customTag":"tech>吉大数据结构复习","source":"https://blog.csdn.net/m0_46335449/article/details/127154118","date":"2022-10-03 17:32:18"},"headers":[],"relativePath":"tech/csdn/127154118.md","filePath":"tech/csdn/127154118.md","lastUpdated":1797005230000}'),o={name:"tech/csdn/127154118.md"};function l(r,n,p,d,h,g){return i(),a("div",null,[...n[0]||(n[0]=[e(`<h1 id="排序的基本操作" tabindex="-1">排序的基本操作 <a class="header-anchor" href="#排序的基本操作" aria-label="Permalink to &quot;排序的基本操作&quot;">​</a></h1><blockquote><p>原文：<a href="https://blog.csdn.net/m0_46335449/article/details/127154118" target="_blank" rel="noreferrer">CSDN · Phil_jida</a></p></blockquote><div class="csdn-article"><h4><a id="t0"></a><a id="_0"></a>插入排序</h4><h5><a id="_1"></a>直接插入排序</h5><pre><code class="language-cpp">
//直接插入排序（适合有序数据量不大的序列）
void InsertSort(int *a,int n){
    int i,j;
    for(int i = 1; i &lt; n;i++){
        int temp = a[i];            //temp存储当前需要判断的值
        int j = i-1;
        while(j&gt;=0 &amp;&amp; a[j] &gt; temp){//不断判断，并且移位，找到合适插入位置
            a[j+1] = a[j];
            j--;
        }
        a[j+1] = temp;
    }
}
</code></pre><h5><a id="_19"></a>折半插入排序</h5><pre><code class="language-cpp">//折半插入排序
void InsertMidSort(int *a, int n){
    int i,j,low,high;
    for(int i = 1; i &lt; n;i++){
        int temp = a[i];
        low = 0;    high = i-1;     //设置查找范围
        while(low &lt;= high){
            int mid = (high+low)/2;
            if(a[mid] &gt; temp) high = mid - 1;
            else low = mid + 1;
        }
        for(j = i-1;j &gt;= high+1;j--){
            a[j+1] = a[j];
        }
        a[high+1] = temp;
    }
}
</code></pre><h5><a id="_40"></a>希尔排序</h5><pre><code class="language-cpp">//希尔排序
void ShellSort(int *a, int n){
    int i,j,temp,front,gap;
    for(int gap = n/2; gap&gt;=1; gap/=2){//不断减小步长
        for(i = 0; i &lt; gap; i++){       //每次分组的第一个下标
            for(j = i+gap; j &lt; n; j+=gap){//从每一组的第二个元素开始比较
                temp = a[j];
                front = j-gap;          //每组的前一个元素
                while(temp &lt; a[front] &amp;&amp; front &gt;= 0){       //找到合适的前移位置
                        a[front+gap] = a[front];
                        front-=gap;
                }
                a[front+gap] = temp;
            }
        }
    }
}
</code></pre><h4><a id="t1"></a><a id="_61"></a>交换排序</h4><h5><a id="_62"></a>冒泡排序</h5><pre><code class="language-cpp">//冒泡排序
void BubbleSort(int *a, int n){
    int i,j;
    for(i = 0; i &lt; n-1; i++){//排序趟数
        int flag = 0;
        for(j = 0; j &lt; n-1-i; j++){//比较次数
            if(a[j] &gt; a[j+1]){//升序排序
                int temp = a[j];
                a[j] = a[j+1];
                a[j+1] = temp;
                flag = 1;
            }
        }
        if(flag == 0){//已经有序，直接退出
            return;
        }

    }
}
</code></pre><h5><a id="_85"></a>快速排序</h5><pre><code class="language-cpp">//快速排序（递归）
void QuickSort(int *a, int low,int high){
    if(low &lt; high){//递归跳出循环 
    	int i = low, j = high;
	    int key = a[i];
	    while(i &lt; j){//第一遍排序
	        while(i &lt; j &amp;&amp; a[j] &gt;= key) j--;
	        while(i &lt; j &amp;&amp; a[i] &lt;= key) i++;

            if(i&lt;j){
            int temp = a[i];
            a[i] = a[j];
            a[j] = temp;
            }
	    }
	    int temp = a[j];
        a[j] = key;
        a[low] = temp;
        QuickSort(a,low,j-1);
        QuickSort(a,j+1,high);
	}
}
</code></pre><h4><a id="t2"></a><a id="_111"></a>选择排序</h4><h5><a id="_112"></a>简单选择排序</h5><pre><code class="language-cpp">//简单选择排序
void SelectSort(int *a, int n){
    //每次从n-i-1中选择最小的元素
    int i,j;
    for(int i = 0; i &lt; n-1; i++){//一共进行n-1趟 
        int min = i;
        for(j = i+1; j &lt; n; j++){
            if(a[j] &lt; a[min])//如果当前遍历到的数值更小，则进行替换
                min = j;        //更新最小元素位置
        }
    	if(min != i){//与找到的最小值进行替换
            int temp = a[i];
            a[i] = a[min];
            a[min] = temp;
        } 
    }
}
</code></pre><h5><a id="_133"></a>堆排序</h5><pre><code class="language-cpp">//堆调整的算法
void HeadAdjust(int *a, int k, int n){
	int i,temp;
	temp = a[k];	//记录当前根节点的值，以便后序进行赋值
	for(i = 2*k; i &lt; n; i=i*2){
		if(i &lt; n &amp;&amp; a[i+1] &gt; a[i]){//i表示较大的那个节点 
			i++;
		}
		if(temp &gt;= a[i]) break; 		//根节点最大不用调整
		else{
			a[k] = a[i];				//根节点赋值为子节点值较大的那个
			k = i;						//修改k值，方便后序进行调整 
		}
	}
	a[k] = temp;						//调整完，根节点的值，存放在当前空着的子节点中 
} 


//堆排序
void BuildMaxHeap(int *a, int n){
	for(int i = n/2; i&gt;=0;i--){//从[n/2]~0,反复调整堆 
		HeadAdjust(a,i,n);
	} 
} 

void HeapSort(int *a, int n){
	BuildMaxHeap(a,n);		//这里只是建立了一个大根堆，不一定有序，所以还得继续调整 
	for(int i = n-1; i &gt; 0;i--){
		int temp = a[i];
		a[i] = a[0];
		a[0] = temp;
		HeadAdjust(a,0,i-1);	
	}
}
</code></pre><h4><a id="t3"></a><a id="_171"></a>归并排序</h4><pre><code class="language-cpp">//归并排序
int n = 10;
void Merge(int *a, int low, int mid, int high){//将两段有序的有序表合成一个新的有序表
    int i,j,k;
    int *b = (int *)malloc(sizeof(int)*n);
    for(i = low; i &lt;= high; i++){//辅助数组b存储a当前所有值
        b[i] = a[i];
    }
    for(i=low,j=mid+1,k=i; i&lt;=mid &amp;&amp;j&lt;=high; k++){
        if(b[i] &lt;= b[j]){   
            a[k] = b[i++];
        }
        else{
            a[k] = b[j++];
        }
    }
    while(i&lt;=mid) a[k++] = b[i++];
    while(j&lt;=high) a[k++] = b[j++];
}

void MergeSort(int *a, int low, int high){
    if(low &lt; high){
        int mid = (low+high)/2;
        MergeSort(a,low,mid);       //对左侧子序列进行划分
        MergeSort(a,mid+1,high);    //对右侧子序列进行划分
        Merge(a,low,mid,high);      //归并
    }
}
</code></pre></div><hr><p>本文由作者的 CSDN 博客迁移，保留原文内容及 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 许可声明。</p>`,5)])])}const s=t(o,[["render",l]]);export{m as __pageData,s as default};
