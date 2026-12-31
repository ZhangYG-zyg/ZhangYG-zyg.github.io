---
title: 鸣潮测试服私服游玩教程（4.0 版本）
date: 2026-12-30 22:40:00
tags:
  - 鸣潮
  - 私服
  - 教程
categories:
  - 游戏
description: 鸣潮 4.0 测试服私服（zigrika）游玩教程，包含环境准备、包体获取、资源部署、启动与常见问题排查。
cover: /images/covers/wuwa-ps-4-0.jpg
top_img: /img/banner.svg
series: 鸣潮测试服私服游玩教程
---

## 准备工作

### 1 - 安装 Git

参考教程：[Git 安装参考教程（CSDN）](https://blog.csdn.net/2301_80035882/article/details/155000175)

### 2 - 加入 Discord 讨论组（账号自行注册）

讨论组链接：[Reversed Rooms（Discord）](https://discord.gg/reversedrooms)

### 3 - 代理（如果你有代理可以忽略）

安装链接：[Clash Verge Rev（GitHub）](https://github.com/clash-verge-rev/clash-verge-rev)

### 4.0 私服游玩所需资源清单

```text
清单一览
├── Wuthering Waves 4.0 Beta OS 测试服包体
├── zigrika
├── BinData.zip
├── helios.dll
├── helios_launcher.exe
├── Client-Win64-ShippingBase.dll
├── rr_fixes_100_p.pak
└── missing-paks.zip
```

### 文件存放路径所示

```text
WuWaPS/
├── *Wuthering Waves 4.0 Beta OS/
│   └── Client/
│       ├── Binaries/
│       │   └── Win64/
│       │       ├── *Client-Win64-ShippingBase.dll
│       │       ├── *helios_launcher.exe
│       │       └── *helios.dll
│       └── Content/
│           └── Paks/
│               ├── *missing-paks.zip 解压后的一系列文件
│               └── *rr_fixes_100_p.pak
└── *zigrika/
    └── assets/
        └── *BinData
```

## 获取包体

加入 **reversedrooms** 讨论组后，在侧边栏找到 **resource-sharing** 频道，然后找到 **Wuthering Waves X.X Beta** 标题的消息。本文档以 **4.0** 版本为例。

```text
Wuthering Waves 4.0 Beta OS
Transfer.it: https://transfer.it/t/gB6MrmR0UD4J
```

然后访问该链接下载相应的测试服包体。

## 解压包体

在 D 盘创建 **WuWaPS** 文件夹，然后将测试服包体解压至 **WuWaPS** 文件夹中。

## 部署环境

在 **WuWaPS** 文件夹中拉取 **zigrika**。

操作：在 **WuWaPS** 文件夹中右键 → 显示更多选项 → **Open Git Bash Here**（需要安装好 Git）。

![在 WuWaPS 文件夹打开 Git Bash](/images/wuwa-ps-4-0/01-git-bash.png)

然后键入以下命令克隆 [zigrika 仓库](https://git.xeondev.com/WavyRooms/zigrika.git) 并回车：

```bash
git clone https://git.xeondev.com/WavyRooms/zigrika.git
```

以下是完成操作后的文件目录：

![克隆 zigrika 后的目录](/images/wuwa-ps-4-0/02-zigrika-clone.png)

接下来访问 [WavyRooms/zigrika-bindata（Releases）](https://git.xeondev.com/WavyRooms/zigrika-bindata/releases) 获取最新发布的 **BinData.zip** 压缩包，并将其解压至 **zigrika** 目录下的 **assets** 文件夹中。

![BinData 解压到 assets 目录](/images/wuwa-ps-4-0/03-bindata.png)

在 **reversedrooms** 讨论组的 **zigrika** 频道右上角已标注消息中找到 **how to install** 下载一系列所需文件。

![zigrika 频道置顶消息](/images/wuwa-ps-4-0/04-zigrika-channel.png)

![how to install 所需文件](/images/wuwa-ps-4-0/05-how-to-install.png)

然后将 **Client-Win64-ShippingBase.dll**、**helios_launcher.exe**、**helios.dll** 文件复制到以下路径：

```text
D:\WuWaPS\Wuthering Waves (Beta) Game\Client\Binaries\Win64
```

然后访问 [WavyRooms/zigrika-pakfile（Releases）](https://git.xeondev.com/WavyRooms/zigrika-pakfile/releases/) 下载最新发布的 **rr_fixes_100_p.pak** 以及 **missing-paks.zip** 解压后的一系列文件，并复制到以下路径：

```text
D:\WuWaPS\Wuthering Waves (Beta) Game\Client\Content\Paks
```

## 环境搭建

打开 **zigrika** 文件夹，并**打开代理**。在顶部文件地址栏输入 **powershell**。

![在文件资源管理器地址栏输入 powershell](/images/wuwa-ps-4-0/06-powershell.png)

在弹出的命令行终端键入以下命令：

```cmd
start start-zizzy.cmd
```

看到显示三条 **info** 后，**不要关闭该命令行窗口**。接下来**关闭代理**，打开新的命令行窗口键入以下命令（如果你的测试服包体存放于其他盘符，修改 **D:\WuWaPS** 即可；也可自行选择其他方法启动，带上相关参数即可）：

```cmd
"D:\WuWaPS\Wuthering Waves (Beta) Game\Client\Binaries\Win64\helios_launcher.exe" -ForceDisableCSharpEnvironment -krqlv=hd
```

> **注意**
>
> 如果遇到下载资源且进度卡住的情况，按 Ctrl+C 终止 **helios_launcher.exe** 生成的命令窗口，然后重新运行**上述命令**启动游戏。重复该步骤至资源下载完成。

## 进入游戏

以上步骤完成后，会成功显示游戏登录界面，如下图：

![游戏登录界面](/images/wuwa-ps-4-0/07-login.png)

绿色框随便填，红色框必须填写：

```text
http://127.0.0.1:10001
```

然后登录便可进入游戏。

## Q&A 和一些可能用得到的东西

### 游玩提醒

包体只提供游戏角色游玩（可以抽卡，但无法换取当期体验角色），无剧情。体验角色时不建议进行其他操作，例如用频整器洗声骸词条，不然会卡死。

### zigrika 启动

**zigrika** 启动卡在输出两条 **info**。

解决方法：在 **zigrika** 生成的命令框中按一下 Ctrl+C。如果前面配置无误即可正常显示第三条 **info**；如果报错则需要重新配置 **zigrika**。

### 调用怪物指令

在聊天框输入 **spawn id** 命令后发送即可生成怪物，**id** 需改为具体数值：

```text
spawn 109007931
```

**id** 参考列表（节选，内容来源于网络）：

```text
109005531: human
109007035: big guys
109007862: buttefly
109007931: blowfish
110000150: stone man
110002948: purple rammus
110700013: smal rock
110700173: red rammus
111000227: wolf
```

### 弹出提示框

提示“**系统提示：获取远程配置失败，请检查网络连接后重启客户端尝试**”

- 造成原因：在环境搭建步骤**一直开着代理**，或者**忘记开代理**。
- 解决方案：启动 **zigrika** 时需要开启代理，出现三条 **info** 后便可关闭代理，随后以管理员身份运行 **helios_launcher.exe** 启动游戏即可。

提示“**系统提示：网络请求超时，无法连接服务器，请稍后再尝试。**”

- 造成原因：游戏登录界面左上角地址未填完整或填写错误。
- 解决方案：完整键入 `http://127.0.0.1:10001`。

## 参考

- [《鸣潮》的 rabby/xeondev/Reversed Rooms 私服简要运行教程（3.3 版本） - Sunset 的重构博客](https://blog.sunmkt.uk/post/wuwa-ps-zigrika/)
- [YouTube 视频教程](https://www.youtube.com/watch?v=5ob6tmorDZY)

![参考教程截图](/images/wuwa-ps-4-0/08-reference.png)
