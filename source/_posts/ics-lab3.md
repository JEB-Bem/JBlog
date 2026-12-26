---
filename: ics-lab3.md
indent: true
date: 2026-12-17 20:24:02
title: 计算机系统基础Ⅱ Lab3 - DosLab
tags: [DOS, 计算机系统基础, 8086]
description: 欢迎来到计算机系统基础Ⅱ实验
---

> - 本文提供[在线版本](https://chrjeb.cn/ics-lab3.html)，最新信息将会更新在在线版本上.
> - 本文参考 蒋永国《<汇编语言>上机实验内容》

:::warn
- Lab2 实验报告提交截止: <span style="color: orange;">2026-12-18 23:59</span>
- Lab3 实验报告提交截止: <span style="">2027-01-04 23:59</span>
- Lab2 OJ 关闭: <span style="color: orange;">2026-12-18 23:59</span>
:::

## 1. 实验要求

### 1.0 评分准则

Lab3 采用课上检查，你需要确保完全理解实验报告所写（先提交实验报告，再进行实验检查），对你所写的代码负责，若能够基本复述实验代码的功能，则至少可以获得 $70\%$ 的分数. 我们可能会抽取部分**实验代码**询问其功能，或抽取**实验报告内容**询问掌握情况.

其余要求同 Lab1.

### 1.1 实验报告

:::caut
在 AI 教学中心（智慧树），你需要同时提交**实验报告**和**实验代码**.
:::

**文件命名** `Lab3-姓名-学号.pdf`（实验报告） 和 `Lab3-Code-姓名-学号.zip`（实验代码）.

**实验报告内容** 包括实验过程（**重点：简述程序的思路**）与截图（编写代码、汇编并运行程序）、遇到的问题（如果有）.

**调查** 你可以写任何在本次实验中遇到的无法解决的问题（如果有），可以是你无法理解的内容，认为讲义存在描述模糊的地方，无法理解的设计等（建议、反馈等，帮助我们优化课程实验，不计入最终成绩）.

## 2. 实验内容

### 2.1 实验环境

本次实验可以在 Windows、macOS、Linux 上完成，请根据[计算机系统基础Ⅱ Lab3 DosLab 实验环境配置](/ics-lab3-env.html)完成实验环境配置.

### 2.2 实验介绍

本次实验主要是为了锻炼大家的汇编能力和文档阅读能力，你可以在 **AI** 的辅助下阅读相关文档，但需要自己独立完成汇编代码的编写与调试.

#### 实验框架

实验框架如下：

```bash
$ tree .
.
├── dosbox.conf
├── HELLO.S
├── installers
├── sublab2
├── sublab3
├── sublab4
├── docs
└── tools
    ├── DEBUG.COM
    ├── edit.com
    ├── exe2bin.com
    ├── CV.EXE
    ├── LINK.EXE
    └── MASM.EXE
```

- *installers/* 是为大家提供的安装包，当网络不可用时，可以使用我们提供的安装包；
- *HELLO.S* 为示例运行代码；
- *tools/* 目录中是为大家提供的编辑、汇编、链接、调试等的工具；
- *docs/* 是可供参考的手册，实验指南中会引用；
- *sublabX/* 为子实验目录.

**在该目录下**启动一个终端，运行以下命令启动 DOSBox:

```bash
$ dosbox .
```

然后使用以下命令汇编和链接 *HELLO.S* 文件（要求输入时，回车使用默认选项即可）：

```bash
C:\>TOOLS\MASM.EXE HELLO.S
C:\>TOOLS\LINK.EXE HELLO.OBJ
```

![20261217-f368d4966fa0fc5c.png](./images/20261217-f368d4966fa0fc5c.png)
![20261217-3cb76209bb4e39c6.png](./images/20261217-3cb76209bb4e39c6.png)

然后运行程序，应该输出 `Hello, world.`:

![20261217-0c0e29db30378ff3.png](./images/20261217-0c0e29db30378ff3.png)

这说明环境成功配置了，出现问题的同学可联系助教.

#### 你需要做什么？

跟随讲义，阅读文档，编写汇编代码并进行使用相关工具，完成每一个 sublabs.

:::tip
- 怎么编写代码？  
  你可以在 DOSBox 中使用 `EDIT.COM` 工具编写，也可以使用你的宿主机中自带的编辑器.
- 更好地完成本实验  
  - [neuviemeporte/mzretools](https://github.com/neuviemeporte/mzretools) 是一套类似于 readelf 的分析工具，可以查看 MZ 文件的相关信息，有兴趣的同学可以尝试使用；
  - 如果大家安装了 NASM，其默认提供了一个工具 *ndisasm*，可以用于反汇编.
  - 为了格式美观，请调整你的文本编辑器，将汇编代码的缩进宽度设置为 8
:::

### 2.3 实验指南

为了不在每一次手动指定 *MASM* 等工具的路径，可以在每次启动 dosbox 时注入 *tools/* 的路径到 *PATH* （希望你在配置环境的时候已经了解过环境变量的知识，注意这里的环境变量是供 DOSBox 而非宿主机使用的），我们已经为大家提供了一个项目级的 *dosbox.conf*（避免污染全局的 conf）：

```js
[autoexec]
set PATH=%PATH%;C:\TOOLS
```

使用以下命令启动，就可以自动注入环境变量，大家也可以自行添加需要自动执行的命令，简化操作：

```bash
dosbox . -userconf -conf ./dosbox.conf
```

#### SubLab1 IBM-PC寻址方式及DEBUG的使用 (20%)

**【实验目的】**

1. 熟悉DEBUG的功能，运行并掌握其常用命令.
2. 使用DEBUG，通过数据传送指令观察IBM-PC机各种寻址方式的区别.

**【实验内容】**

我们需要熟悉 *DEBUG* 工具的加载及其常用命令（`A`、`U`、`R`、`D`、`E`、`T`、`P`、`G`、`Q`）的使用情况.

![DEBUG(SYMDEB)的命令一览](./images/20261218-26dae2a58a9211f9.png)

:::note
DOSBox 运行 `DEBUG.COM` 工具之后,一切立即数和地址数据默认为十六进制数,在输入时数的后面不需要后缀 `H`，也不需要前缀 `0x`（`0x` 前缀在 *DEBUG* 工具中本就**不合法**）.
:::

**任务** 将数据段（*DATA SEGMENT*）中的两个数求和，并将结果也保存在数据段中.

**阅读文档**

- *DEBUG 命令详细解释.doc* - 所有内容
- *MASM_v5.1.pdf 18.1, 18.2* - p365-370 (你需要理解 `CLD` 和 `MOVSB` 的功能)
- *[MASM_v4.0 - SYMDEB](https://bitsavers.trailing-edge.com/pdf/microsoft/masm/Microsoft_MASM_4.0_1985/410610001-400-R01-1285_Microsoft_Macro_Assembler_4.0_Users_Guide_1985.pdf?utm_source=chatgpt.com#page=93)* - p91-162 (建议阅读)

**实验步骤（要求复现）**

我们需要准备数据：

```bash
DS:0000  2301 2500                                #.%.
```

准备代码：

```bash
CS:0100  A10000            mov ax,[0x0]
CS:0103  03060200          add ax,[0x2]
CS:0107  A30400            mov [0x4],ax
CS:010A  CB                RETF
```

现在我们需要调用 *DEBUG* 工具提供的命令来写入代码和数据，为了写入数据，可以使用 `E` 指令（`.` 前的字节是旧数据，`.` 后的字节是新数据）：

```bash
- E DS:0000
0A9E:0000  CD.23   20.01   9D.25   AA.00
```

现在需要写入代码，可以使用 `E` 指令，也可以使用 `A` 指令，这是因为我们在前面已经给出了代码编译后的机器码，故代码在内存中的二进制形式我们已经知道了.

- `E` 指令：
  ```bash
  - E CS:0100
  0A9E:0100  2E.A1   C1.00   04.00   C6.03   04.06   60.02   56.00   D0.A3
  0A9E:0108  50.04   55.00   53.CB
  ```
- `A` 指令：
  ```bash
  - A CS:0100
  0A9E:0100 MOV   AX,[0000]
  0A9E:0103 ADD   AX,[0002]
  0A9E:0107 MOV   [0004],AX
  0A9E:010A RETF
  0A9E:010B
  ```

可以通过 `U` 指令验证程序被正确写入，通过 `D` 指令验证数据被正确写入：

![20261218-92ef9fa65c38b852.png](./images/20261218-92ef9fa65c38b852.png)

**请通过 `R` 指令查看段寄存器的值，思考为什么要从 `CS:0100` 开始写入代码？**

接下来可以使用 `T` 指令逐行调试上述程序（请通过检查寄存器的值验证程序的正确性），需要重置调试器状态时，可以使用 `R` 指令重置 `IP` 和 `CS`（这也是 DOS 加载一个程序，初始化时所做的事情）:

```bash
- R IP
IP 010A
:0100
- R CS
CS 7375
:0A9E
```

注意 `010A` 和 `7375` 都是旧值，`0100` 和 `0A9E` 是新值.

接下来尝试 `G` 指令. 从 `CS:100` 开始，到 `CS:107` 结束：

```bash
-G =100 107
AX=0148  BX=0000  CX=0000  DX=0000  SP=FFFD  BP=0000  SI=0000  DI=0000
DS=0A9E  ES=0A9E  SS=0A9E  CS=0A9E  IP=0107   NV UP EI NG NZ NA PO NC
0A9E:0107 A30400         MOV    [0004],AX                          DS:0004=EA00
```

接下来我们尝试写一段较复杂的程序（确保你理解 `REP` 和 `CLD` 指令）：

```asm
-A 100
0A9E:0100  DB '1234567890'
0A9E:010A  CLD
0A9E:010B  MOV SI, 100H
0A9E:010E  MOV DI, 200H
0A9E:0111  MOV CX, 0AH
0A9E:0114  REP MOVSB
0A9E:0116
```

使用 `G =10A 116` 运行程序（也可以手动使用 `R` 设置 `IP` 和 `CS` 的值，然后使用 `T` 单步执行）.

运行到 `0A9E:116` 之后，就可以使用 `D 100 L 0AH` 显示 `DS:100` 开始的 10 个字节内容，然后再使用 `D ES:200 L 0AH` 检查目标位置是否正确复制了源地址的 10 个字节.

#### SubLab2 熟悉指令系统 (20%)

**【实验目的】**

1. 熟悉8088/8086的指令书写格式、功能.
2. 能熟练运用数据传递、算术、逻辑三类指令.

**【实验内容】**

**任务** 使用 *DEBUG* 工具验证计算 $(W - (X \times Y + Z - 540)) / X$ 的汇编程序，其中

- $540$ 为十进制数；
- 运算均使用**有符号计算**；
- 商需存入 $AX$ 寄存器，余数存入 $DX$ 寄存器.

**阅读文档**

- *MASM_v5.1.pdf 16.{1,2,3,4}* - p307-316

:::caut
*MASM_v5.1.pdf p308* 第一段存在笔误：

```diff
- The result of the operation is stored in the source operand.
+ The result of the operation is stored in the destination operand.
```

*MASM_v5.1.pdf p310* 存在笔误：

```diff
- When used with AAA and DAA, they can used to do calculations on BCD numbers.
+ When used with AAS and DAS, they can be used to do calculations on BCD numbers.

- The result of the operation is stored in the source operand.
+ The result of the operation is stored in the destination operand.
```
:::

**实验步骤**

阅读文档，在 *sublab2/MAIN.S* 中编写正确代码. 我们需要在 DOSBox 中验证程序的正确性，用以下命令汇编、链接程序：

```bash
> CD SUBLAB2\
> MASM MAIN.S
> LINK MAIN.OBJ
```

若没有报错，则可以开始调试该程序：

```bash
> DEBUG MAIN.EXE
```

使用 `T` 或 `G` 指令进行调试，当程序执行到 `mov	ah, 4CH` 之前时，`AX` 的值应该为 `0xFFCE`，`DX` 的值应为 `0xF121`.

#### SubLab3 建立运行汇编语言程序 (20%)

**【实验目的】**

1. 掌握汇编语言程序格式及其它命令的作用.
2. 掌握汇编、链接、运行汇编程序的全过程，并能检查修改程序简单错误.

**【实验内容】**

**任务** 补全 *sublab3/MAIN.S*：仅当两个字符串长度相同、且对应位置的每个字节都相等时，输出 `Match.`；否则输出 `NO Match!`.

**阅读文档**

- *MASM_v5.1.pdf 17.1.2.1 Comparing and Jumping* - p335-337；
- *MASM_v5.1.pdf 18.4 Comparing Strings* - p371-372；

**实验步骤**

打开 *sublab3/MAIN.S*，首先阅读代码，`DATA` 段中的字符串 `string1`、`string2` 和 `mess1` 紧挨着存放，方便使用偏移来求字符串长度；

程序首先将两个字符串长度分别放入 `AX` 和 `BX`，比较它们，若不等就转到 `miss`，相等时进行后续比较，即通过 `REPE CMPSB` 逐字节比较是否相等，决定是否跳到 `match`；最终输出比较结果.

你需要据此思路完成汇编代码编写，之后在 DOSBox 中进入实验目录，依次汇编、链接、运行（提示输入文件名时，回车使用默认值）：

   ```bash
   > CD SUBLAB3\
   > MASM MAIN.S
   > LINK MAIN.OBJ
   > .\MAIN.EXE
   ```

切换测试用例检验程序正确性时，先注释当前的两行 `string1`、`string2` 定义，再取消下一组的注释，确保每次只启用一组. 每次保存后都要重新执行 `MASM`、`LINK`，再运行新生成的 `MAIN.EXE`，对照预期输出：

若结果不符，可用 `DEBUG MAIN.EXE` 调试.

#### SubLab4 循环程序设计 (40%)

**【实验目的】**

1. 加深对循环程序的理解.  
2. 能构造出正确的循环结构并能实现较复杂的算法.  

**【实验内容】**

**任务** 补全 *sublab4/MAIN.S*：从键盘读入恰好四个十六进制数字（接受 `0`–`9`、`A`–`F` 和 `a`–`f`）并输出对应的 16 位二进制数. 若遇到非法字符则立即输出 `Invalid input.` 并退出.

**阅读文档**

- *MASM_v5.1.pdf 16.6.1 AND Operations*、*16.6.2 OR Operations* - p320-322；*16.8 Shifting and Rotating Bits* - p325-327：理解如何用掩码处理 ASCII 字母，以及 `SHL` 对空出的低位和进位标志 `CF` 的影响.
- *MASM_v5.1.pdf 17.2 Looping* - p343-344

**实验步骤**

1. 打开 *sublab4/MAIN.S*，从 `input_loop` 开始阅读. 每轮通过 `INT 21H` 的 `01H` 功能读入并回显一个字符；此时 `AL` 保存的是 ASCII 码，不是这个字符代表的数值. 补全 `CH` 的初值和四条 `CMP` 的比较边界：先判断数字；非数字经过 `AND` 统一大小写后，还要判断是否落在合法字母范围内. 注意：这里 `CMP` 的占位值是**字符边界**，不是循环次数.
2. 跟踪 `success` 处的累积过程：每读入一个合法数字，就将 `BX` 左移四位，再把该数字写入空出的低四位. 例如上一个字符是 `1`，则本轮输入 `a` 后，`BX` 应从 `0001H` 变为 `001AH`. 注意输入阶段 `CH` 保存剩余位数；
3. 阅读 `output_loop`：此时整个 `CX` 才用作循环计数器. 观察 `SHL BX,1` 把哪一位移入 `CF`，以及 `ADC DL,0` 如何将它变成可打印的字符. 思考：当 `BX` 一开始为零时，为什么仍会输出 16 个 `0`？
4. 保存后在 DOSBox 中依次汇编、链接、运行. **每改一次源码，都要重新汇编、链接**.

   ```bash
   > CD SUBLAB4\
   > MASM MAIN.S
   > LINK MAIN.OBJ
   > .\MAIN.EXE
   ```

若结果不符，可用 `DEBUG MAIN.EXE` 调试.

**SubLab{5, 6, 7}** 不要求大家完成，感兴趣的同学联系助教尝试这些实验.

### 2.4 注意事项与提示

1. 你可以使用 `DEBUG <ProgramName>` 调试一个程序，比如 `DEBUG HELLO.EXE`；

#### references

- 参考教材 《计算机系统-基于 x86+Linux 平台》
- 参考教材 [OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/)
- 参考教材 CSAPP

