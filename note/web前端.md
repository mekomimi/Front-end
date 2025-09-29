# web前端开发

## 技术栈选型

1. HTML + CSS + JavaScript（基础扎实最关键）
2. 浏览器原理 + 网络协议
3. TypeScript（现代 JS 替代）
4. React（或 Vue，但建议优先 React）
5. 工具链：Git、Webpack/Vite、NPM/Yarn
6. UI 库（Tailwind、MUI、AntD）
7. 接口交互：REST、GraphQL、Axios/fetch
8. 项目实战（自己做几个小项目，哪怕是静态页面）

## 设计稿->网页代码

1. HTML：结构化内容
练习目标：看到一个 UI，知道用哪些标签来组织内容。
学什么：
常用标签：div, section, ul/li, form, button, input, img 等
布局结构的嵌套方式（卡片、头部、导航、列表等）

2. CSS：还原外观样式
练习目标：能用 CSS 把排版、颜色、字体、边框等还原出来。
学什么：
布局：Flexbox（必学）、Grid（建议）
选择器：.class, #id, div > p, ul li a 等
样式：颜色、背景、字体、间距（margin/padding）、边框、圆角、阴影

3. 响应式设计（适配手机、PC）
学什么：
Media Queries（CSS 响应式规则）
移动优先开发思想（Mobile-first）

### 模仿实战（强烈推荐）
找一个简单的 UI 设计稿，手写 HTML + CSS 去还原它。

推荐资源：
- Frontend Mentor（有真实设计稿 + 评分系统）
- Dribbble（好看但偏艺术风）
- Figma 社区（能下载源文件）

一次只做一个组件（如按钮、卡片、导航条）
多做几次，就知道：什么样的设计用什么结构 + 样式能还原

### 用 Tailwind CSS 快速开发

Tailwind 是一个原子级 CSS 框架，边写结构边写样式，特别适合前端初学者减少“命名困难”和写 CSS 的痛苦。

例子：
<div class="bg-white shadow-md rounded-lg p-4">
  <h2 class="text-xl font-bold mb-2">标题</h2>
  <p class="text-gray-600">这是内容</p>
</div>

### 练手项目推荐（从简单到稍难）

- 个人名片页面（头像 + 简介 + 链接按钮）
- 登录页面（输入框 + 提交按钮 + 链接）
- 商品卡片（图片 + 标题 + 价格 + 按钮）
- 响应式导航栏
- 简单博客主页或 UI 页面（如 Twitter 克隆首页）