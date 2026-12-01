# repository说明

最近秋招结束，重新打开 <https://csdiy.wiki> 开始学习一部分课程。浏览网页的过程中发现了部分问题，很多网页的评论区无法加载几年前的评论，但是项目的仓库里是有历史评论的存档的。让codex分析了一下问题，写了一个简单的Tampermonkey脚本，可以便捷的加载评论。

之前我是每次都要按 F12，打开 Console 控制台，粘贴特定的代码。但这样很麻烦，不如插件来的方便。

## 使用方式

打开 Tampermonkey 脚本 和 csdiy-comments.user.js

1. 在 Chrome 或 Edge 安装 Tampermonkey，并在扩展设置里启用 允许用户脚本。Tampermonkey 官方说明
2. 打开 Tampermonkey 的管理面板 → 新建脚本，将文件内容完整复制进去，按 Ctrl + S 保存。
3. 刷新课程页面，滚动到底部。脚本会根据课程地址自动加载历史评论，同一课程有多个讨论时可以用下拉菜单切换。

## 使用效果

![error: cannot loading the picture, please check the availablity of plugin](assets/2026-12-01-17-06-58.png)
