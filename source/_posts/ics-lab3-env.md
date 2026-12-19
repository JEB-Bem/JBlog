---
filename: ics-lab3-env.md
indent: true
date: 2026-11-30 13:12:04
title: 计算机系统基础Ⅱ Lab3 DosLab 实验环境配置
tags: [计算机系统基础, Linux]
description: 计算机系统基础Ⅱ汇编实验环境配置讲义
---

> 本文提供[在线版本](https://chrjeb.cn/ics-lab3-env.html).

## 1 Installation

[DOSBox](https://www.dosbox.com/information.php) 是一款 x86 PC DOS 模拟器，用来运行 DOS 游戏或程序：

![20261130-4ac220fe182e5d7a.png](./images/20261130-4ac220fe182e5d7a.png)

本次实验，我们使用这款模拟器来体验实地址模式汇编编程. DOSBox 的安装非常简单：

:::spoi Linux

Ubuntu

```bash
apt install dosbox
```

ArchLinux

```bash
pacman -S dosbox
```

其他 Distro 自行搜索或询问 AI，相信能使用其他发行版的同学也不需要这份指南了.
:::

:::spoi Windows
前往[SourceForge](https://sourceforge.net/projects/dosbox/files/dosbox/0.74-3/)下载 *DOSBox0.74-3-win32-installer.exe* 进行安装.

也可以使用实验附件中提供的安装包.
:::

:::spoi MacOS
前往[SourceForge](https://sourceforge.net/projects/dosbox/files/dosbox/0.74-3/)下载 *DOSBox-0.74-3-3.dmg* 进行安装.

也可以使用实验附件中提供的安装包.
:::

## 2 Configuration

:::tip
若在打开 DosBox 后你的鼠标不可用，请使用 `Ctrl+F10`，想要退出请使用 `Ctrl+F9` 或使用命令 `exit`.
:::

::::spoi Linux

使用你喜欢的编辑器（比如 vim）打开 DoxBox 在 Linux 上的配置文件（Windows 和 MacOS 请不要这样做）：

```bash
# 替换下面的版本号为你安装的版本号，可以使用 `dosbox -v` 获得，
# 比如，助教的版本为 0.74-3，因此需要编辑：
# vim ~/.dosbox/dosbox-0.74-3.conf
$ vim ~/.dosbox/dosbox-<VersionNumber>.conf
```

**\[edit 2026-12-19\]** 首先需要修改分辨率，因为大家使用的显示器大都是 2K、3K 甚至 4K 分辨率，**但如果你的显示器是 1K 的，就不需要修改了**！请直接进行下面的 `[cpu]` 相关的配置.

定位到 `[sdl]`，将 `output` 修改为：

```js
output=openglnb
```

也可以修改为（推荐使用上面的 `openglnb`）:

```js
output=opengl
```


然后修改 `windowresolution` 为一个比较适宜的分辨率，你可以在修改后通过 `dosbox` 命令启动，来检查分辨率是否合适，比如助教的设置为：

```js
windowresolution=2560x1600
```

如果你希望全屏显示，可以将 `fullscreen` 设置为 `true`，将 `fullresolution` 也设置为刚刚的分辨率.

:::caut
**\[edit 2026-12-19\]** 这时请一定启动 dosbox 检查，若没有正常显示 DOSBox 启动界面，需要将 `output` 修改回 `surface`，并**寻找其他方法来放大画面**.
:::

~~接下来定位到 \[cpu\] 项，编辑其下方的 core 为：~~  
**\[edit 2026-12-19\]** 接下来定位到 `[cpu]` 项，编辑其下方的 `cputype` 为：

```js
cputype=386
```

如此便配置完毕了.

::::

:::spoi Windows

为了在命令行中启动 dosbox，需要配置[环境变量](https://learn.microsoft.com/en-us/windows/win32/procthread/environment-variables).

首先需要去复制 DosBox 的安装路径，右键桌面的 DosBox 快捷方式，打开文件所在位置，如果文件类型还是一个快捷方式，需要再次右键打开文件所在位置，否则当前位置就是安装路径：

![20261217-b5476757bc70faa5.png](./images/20261217-b5476757bc70faa5.png)

然后你可以使用 `Win + R` 然后运行 `sysdm.cpl` 打开系统属性，然后在 `高级 > 环境变量` 进入环境变量编辑界面，选择 `Path` 然后编辑：

![20261217-620448a7376c6123.png](./images/20261217-620448a7376c6123.png)

添加（如果是 Win10 或 Win11）一个项；或者在字符串末端写入 `;<你的 DosBox 安装目录>`（注意删除`<>`，保留 `;`），在 Win7 上的最终结果是：

![20261217-138717f4db91a491.png](./images/20261217-138717f4db91a491.png)

之后最好重启你的 Windows，当然，不是必须的，新启动的程序都能使用到这个环境变量.

打开一个新的终端，应该能够正常运行（如果字体比较小，这是正常的）：

```cmd
> dosbox
```

![20261217-a4bcd5157476e8d8.png](./images/20261217-a4bcd5157476e8d8.png)

现在来配置 DosBox 本身的配置选项，打开开始菜单，点击 `所有程序 > DosBox-0.74-3 > Options > DosBox-0.74-3 Options`，应该会打开一个记事本程序，其内容是配置文件.

![20261217-03a293d28fb0e5b4.png](./images/20261217-03a293d28fb0e5b4.png)

需要编辑的内容参考 Linux 节.
:::

:::spoi MacOS
MacOS 的配置文件位置见官网[wiki](https://www.dosbox.com/wiki/Dosbox.conf#Mac_OS_X)，找到配置文件位置后，剩余内容参考 Linux 节.
:::


