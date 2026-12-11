---
title: Go 语言基础
description: Go 环境变量、变量声明、判断与循环、函数、指针、数组和切片的学习笔记。
customTag: tech>Go
---

# Go 语言基础

> 本文迁移自 [CSDN：go语言基础](https://blog.csdn.net/m0_46335449/article/details/148147918)，作者 Phil_jida。迁移时整理了排版，并修正部分笔误与不准确表述。

## 1 Go 环境变量

### 1.1 GOROOT

`GOROOT` 指向 Go 的安装目录，包含编译器、标准库等文件。通常由安装工具配置，无需手动设置。

### 1.2 GOPATH

`GOPATH` 是 Go 工作空间路径，传统的 GOPATH 模式下有以下目录结构：

```text
.（GOPATH 的路径）
├── bin
├── pkg
└── src
```

- `src`：存放项目源代码，比如 `.go`、`.c`、`.h`、`.s` 等。
- `pkg`：传统模式下存放编译生成的包文件；模块缓存通常位于 `pkg/mod`。
- `bin`：默认存放 `go install` 安装的可执行文件，也可以通过 `GOBIN` 指定安装目录。

在传统 GOPATH 模式下，项目源码放在 `src` 中，一般一个目录对应一个项目。使用 Go Modules 时，项目可以放在 GOPATH 之外，并通过 `go.mod` 管理依赖。

#### 1.2.1 全局 GOPATH

可以为多个项目共用一个 GOPATH。

#### 1.2.2 项目 GOPATH

传统模式下，也可以为项目单独设置 GOPATH。使用 Go Modules 时，通常通过项目自己的 `go.mod` 管理依赖，无需为每个项目设置 GOPATH。

## 2 Go 变量声明

Go 导入包时，包名和目录名不要求完全一致，但习惯上通常保持一致。

### 2.1 变量定义

```go
var a int
var b float32
var c, d float64
e, f := 9, 10
var g = "Ricardo"
```

Go 使用 `var` 声明变量，类型写在变量名之后，也允许一次定义多个变量并同时赋值。

另一种方式是使用短变量声明 `:=`，无需写 `var`，Go 会根据右侧的值推导类型。短变量声明只能用于函数内部。

> Go 是静态强类型语言，每个变量都有确定的类型，不能随意存储其他类型的数据。

### 2.2 匿名变量

空白标识符 `_` 可以用于忽略不需要的值。比如函数返回多个值，而我们只需要其中一部分，就可以用 `_` 占位；它不会创建一个可供后续读取的变量。

```go
func main() {
    // 仅需要第二个返回值，使用空白标识符忽略第一、第三个返回值。
    _, v, _ := getData()
    fmt.Println(v)
}

// 返回三个值的函数。
func getData() (int, int, int) {
    return 2, 4, 8
}
```

### 2.3 常量

在 Go 中，使用 `const` 定义常量，不能使用 `:=`。

## 3 判断

Go 的 `if` 条件不需要小括号，但语句块的大括号是必须的。例如：

```go
func pow(x, n, lim float64) float64 {
    if v := math.Pow(x, n); v < lim {
        return v
    }
    return lim
}
```

Go 还可以在判断条件之前执行一个简单语句，用 `;` 与条件分隔。

## 4 循环

Go 使用 `for` 表达循环。和判断语句一样，循环条件不需要小括号。

```go
sum := 0
for i := 0; i < 10; i++ {
    sum += i
}
fmt.Println(sum)
```

省略初始化语句和后置语句，就可以写成类似 `while` 的循环：

```go
sum = 1
for sum < 100 {
    sum += sum
}
```

这里将 `sum` 初始化为 `1`，避免原文中从 `0` 开始不断翻倍导致的无限循环。

无限循环可以这样写：

```go
for {
}
```

## 5 函数

### 5.1 函数的定义

Go 使用 `func` 定义函数，命名通常采用驼峰形式。

> 首字母小写的函数只能在包内使用；首字母大写的函数可以导出，在包外通过导入该包调用。可以类比其他语言的私有和公开成员，但 Go 的可见性边界是包。

函数可以不接受参数，也可以接受多个参数。参数列表中，变量名在前，类型在后；返回类型写在参数列表之后。

```go
func add(x int, y int) int {
    return x + y
}
```

相邻参数的类型相同时，可以省略前面参数的类型，上面的函数也可以写成：

```go
func add(x, y int) int {
    return x + y
}
```

与 C、Java 不同，Go 函数可以返回多个值：

```go
func swap(a, b string) (string, string) {
    return b, a
}
```

返回值也可以命名：

```go
func split(sum int) (x, y int) {
    x = sum * 4 / 9
    y = sum - x
    return
}
```

命名返回值可以理解为在函数顶部预先声明的变量，不带参数的 `return` 会返回这些变量的当前值。

### 5.2 defer

`defer` 用于推迟函数调用。

> 延迟调用的参数会在执行 `defer` 语句时立即求值，而调用本身会在所在函数即将返回时执行。

示例：

```go
func deferFunc() {
    defer fmt.Println("world")
    fmt.Println("hello")
}
```

执行效果：先打印 `hello`，再打印 `world`。

典型场景包括关闭文件、释放数据库连接等。将资源的获取与清理代码写在一起，可以让代码更整洁，也能降低写完较长业务逻辑后忘记释放资源的概率。

## 6 指针

Go 和 C 一样，使用 `&` 取地址，使用 `*` 读取指针指向的值。

> 与 C 不同，Go 的普通指针不支持指针算术运算。

## 7 数组

Go 中可以这样定义数组：

```go
var a [10]int
```

这会将变量 `a` 声明为包含 10 个整数的数组。

> 数组的长度是类型的一部分，声明后不能改变。

### 7.1 切片

与 Python 类似，Go 切片的索引范围是**左闭右开**：

```go
num[1:4] // 取下标 1 到 3 的元素。
```

```go
func testSplit() {
    str := [4]string{
        "aaa",
        "bbb",
        "ccc",
        "ddd",
    }
    fmt.Println(str)

    a := str[0:2]
    b := str[1:3]
    fmt.Println(a, b)

    // 修改切片元素，也会修改底层数组中的对应元素。
    b[0] = "XXX"
    fmt.Println(a, b)
    fmt.Println(str)
}
```

切片操作不会复制数组元素，而是创建一个引用底层数组的切片。修改切片元素，会影响底层数组中的对应元素。

- 切片描述底层数组中的一段，本身不单独存储这些元素。
- 更改切片的元素会修改其底层数组中对应的元素。
- 与它共享底层数组的其他切片，也能观察到对应位置的修改。

### 7.2 make

可以使用内建函数 `make` 创建切片。

先区分两个概念：

- `len`（长度）：切片当前包含的元素个数。
- `cap`（容量）：从切片起始位置到底层数组末尾的元素个数。

例如，若 `str` 是长度为 5 的数组，`str[0:0]` 得到的切片长度为 0，容量仍为 5。

`make` 会分配一个元素为零值的底层数组，并返回引用它的切片：

```go
a := make([]int, 5) // len(a)=5, cap(a)=5
```

要指定容量，可以传入第三个参数：

```go
b := make([]int, 0, 5) // len(b)=0, cap(b)=5

b = b[:cap(b)] // len(b)=5, cap(b)=5
b = b[1:]     // len(b)=4, cap(b)=4
```

因此，创建切片时有两种常见形式：

- `make([]T, length)`：指定元素类型和长度，容量与长度相同。
- `make([]T, length, capacity)`：同时指定长度和容量，容量不能小于长度。

这里是内建函数 `make` 支持不同参数形式，并非 Java 式的方法重载。

---

原文：[go语言基础 — Phil_jida](https://blog.csdn.net/m0_46335449/article/details/148147918)。本文遵循 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 许可；本迁移版整理了排版，并修正部分示例和表述。
