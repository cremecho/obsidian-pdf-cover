# PDF Cover · 在笔记里预览 PDF 封面

把 PDF 拖进 Obsidian 笔记，正文里就会显示第一页和文件名。**双击封面或文件名**，系统默认的 PDF 阅读器会打开原文件。

[English](./README.md) · [从插件市场安装](https://community.obsidian.md/plugins/pdf-cover) · [示例文件](https://github.com/cremecho/obsidian-pdf-cover/tree/main/docs/example) · [反馈问题](https://github.com/cremecho/obsidian-pdf-cover/issues)

![用普通 PDF 嵌入展示《Coastal Atlas》的灯塔封面，双击即可打开原文件](./docs/cover-zh.png)

## 适合什么时候用

整理课程讲义时，可以给每一讲放一张小封面，下面写自己的摘要。复习时扫一眼就能找到对应的讲义。要在笔记里对照某一页的图表，给那一条引用加上页码即可。

| 插件信息 | 说明 |
| --- | --- |
| 作者 | [cremecho](https://github.com/cremecho) |
| 适用平台 | Obsidian 桌面版 1.16.0 及以上 |
| 显示位置 | 实时预览、阅读视图 |
| 使用条件 | 免费、离线可用，无需账号或额外依赖 |
| 许可 | [MIT](./LICENSE) |

## 安装

打开 [PDF Cover 插件市场页面](https://community.obsidian.md/plugins/pdf-cover)，点击 **Add to Obsidian**。也可以在桌面端进入 **设置 → 第三方插件 → 浏览**，搜索 **PDF Cover**，确认作者是 **cremecho**，然后点击「安装」和「启用」。

### 手动安装

1. 从[同一个发布版本](https://github.com/cremecho/obsidian-pdf-cover/releases/latest)下载 [main.js](https://github.com/cremecho/obsidian-pdf-cover/releases/latest/download/main.js)、[manifest.json](https://github.com/cremecho/obsidian-pdf-cover/releases/latest/download/manifest.json) 和 [styles.css](https://github.com/cremecho/obsidian-pdf-cover/releases/latest/download/styles.css)。
2. 在笔记库的 `.obsidian/plugins/` 下新建 `pdf-cover` 文件夹。
3. 把这三个文件直接放进 `pdf-cover`，中间不要再套一层目录。
4. 进入 **设置 → 第三方插件**，点击「已安装插件」旁的刷新按钮。
5. 启用 **PDF Cover**。已打开的笔记若仍显示旧样式，重新打开该标签页即可。

## 第一次使用

从资源管理器把 PDF 拖到笔记正文。Obsidian 会按你原有的附件设置保存文件。如果你已经用 Attachment Management 自动归档和重命名，也可以继续沿用原来的规则。

```md
![[Coastal Atlas.pdf]]
```

把光标移到下一行就能看到封面。已有的普通 PDF 嵌入也会生效，无需逐篇修改。用键盘时，先让封面获得焦点，再按 **Enter** 打开文件。

### 调整大小或保留阅读器

| 写法 | 显示效果 |
| --- | --- |
| `![[Coastal Atlas.pdf]]` | 默认宽 240 像素，窄窗口下会自动缩小 |
| `![[Coastal Atlas.pdf\|180]]` | 以 180 像素宽度显示封面 |
| `![[Coastal Atlas.pdf#page=2]]` | 使用内置阅读器，定位到第 2 页 |
| `[[Coastal Atlas.pdf]]` | 普通文字链接，保留原来的打开方式 |

![左侧用竖线加 180 缩小封面，右侧用 #page=2 在内置阅读器中查看路线图](./docs/pages-zh.png)

**试一试**　把[两页示例 PDF](./docs/example/Coastal%20Atlas.pdf) 和[配套笔记](./docs/example/Field%20notes.md) 下载到库内同一文件夹，保留原文件名。打开笔记，你会看到首页的灯塔和第 2 页的路线图。双击灯塔封面，就能在系统默认应用中翻阅完整的 PDF。

## 常见问题

**为什么只看到文字或完整阅读器？**

先检查链接前面的 `!`，再确认笔记处于实时预览或阅读视图。源码模式会显示原文。带 `#page=`、`#height=` 等参数的嵌入仍由原阅读器处理。若另一个插件也会替换 PDF 预览，两个插件可能互相影响。

**能让某一份 PDF 从第一页开始翻阅吗？**

把这一处写成 `![[Coastal Atlas.pdf#page=1]]`。其他位置仍可用同一个文件显示封面。

**封面会多占一份附件空间吗？**

插件在封面接近可见区域时，用 Obsidian 自带的 PDF.js 在内存中绘制首页。它不会另存图片、改写笔记或移动附件。停用插件后，普通嵌入恢复原生显示。

**加密文件或预览失败怎么办？**

双击提示文字即可尝试用外部阅读器打开。若没有反应，检查链接指向的附件是否存在，以及系统是否为 PDF 设置了默认应用。

## 隐私与兼容性

PDF Cover 在本地读取库内 PDF，不上传文件、不收集遥测数据。双击后，系统会把文件交给你选择的阅读器，阅读器的网络行为由其自身设置决定。

封面和双击打开流程已在 Windows、Obsidian 1.16.2 和 Adobe Acrobat 上实测。插件调用了 Obsidian 的内部嵌入和外部打开接口，应用升级可能影响兼容性。遇到问题可[提交反馈](https://github.com/cremecho/obsidian-pdf-cover/issues/new)，请附上系统、应用版本和能复现的最短示例，避免上传私人文档。
