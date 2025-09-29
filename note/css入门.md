# css入门

## 默认文档流

- 块级元素-上下
- 行内元素-左右

| 特性     | 块级元素 (block-level)       | 行内元素 (inline)                 | 行内块元素 (inline-block)      |
| ------ | ------------------------ | ----------------------------- | ------------------------- |
| 占据空间   | 占满整行宽度                   | 仅占内容宽度                        | 仅占内容宽度，但可设置宽高             |
| 排列方式   | 从上到下堆叠                   | 从左到右排列                        | 从左到右排列，可设置宽高              |
| 可设置宽高  | 可以                       | 不生效                           | 可以                        |
| 默认元素示例 | `<div>`, `<p>`, `<h1>` 等 | `<span>`, `<a>`, `<strong>` 等 | `<img>`, `<button>`（默认行为） |
| 换行行为   | 前后会换行                    | 不换行                           | 不换行，但可以换行外边距隔开            |
| 使用场景   | 大块容器、段落、布局               | 文本、内嵌标签                       | 小组件、按钮、可排横向的元素            |

| 类型                     | 元素示例                                                                                                                                                                       | 特点                                           |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **块级元素 (block-level)** | `<div>`, `<p>`, `<h1>`\~`<h6>`, `<ul>`, `<ol>`, `<li>`, `<table>`, `<form>`, `<header>`, `<footer>`, `<section>`, `<article>`, `<aside>`, `<nav>`, `<blockquote>`, `<pre>` | 独占一行，从上到下排列，可设置宽高                            |
| **行内元素 (inline)**      | `<span>`, `<a>`, `<strong>`, `<em>`, `<b>`, `<i>`, `<u>`, `<img>`, `<label>`, `<abbr>`, `<cite>`, `<code>`, `<kbd>`, `<samp>`, `<q>`, `<br>`, `<sub>`, `<sup>`             | 仅占内容宽度，从左到右排列，不会换行，默认不支持宽高设置（部分例外，如 `<img>`） |


## 盒模型

- 尺寸
  - `width` / `height`：宽/高
  - `padding`：内边距
  - `margin`：外边距
  - `box-sizing`：如何计算盒子尺寸
- 布局
  - `display`：布局类型
    - `block`  
    - `inline`
    - `flex`
    - `grid`
    - `inline-block`
  - gap：元素间距
  - `position`：定位方式
    - `static`  
    - `relative`
    - `absolute`
    - `fixed`  
    - `sticky`
  - top,left,right,bottom: 配合定位使用
  - `z-index`：层级高低
  - `float`：浮动（较旧方式）
  - `clear`：清除浮动
- 背景与边框样式
  - `background-color`：背景颜色
  - `background-image`：背景图
  - `background-size`：背景尺寸
  - `background-position`：背景位置
  - `background-repeat`：是否重复
  - `border`：边框样式
  - `border-radius`：圆角
  - `box-shadow`：盒子阴影
  
## flex布局

- 主轴和交叉轴
- 属性
  - flex-direction
  - flex-wrap
  - 子元素属性
    - flex-grow
    - flex-shrink
    - flex-basis
    - align-self
    - justify-content
      - between：等距排列
      - center：居中
  - align-items
  - align-content
  

## Grid布局

- `display: grid`
- `grid-template-columns` / `grid-template-rows`：定义列/行结构
- `gap`：网格间距
- `grid-column` / `grid-row`：子项跨列/行设置

## 富文本属性

- 文本样式
  - `color`：字体颜色
  - `font-size`：字体大小
  - `font-weight`：粗细
  - `font-family`：字体
  - `line-height`：行高
  - `text-align`：文本对齐方式
  - `text-decoration`：下划线等
  - `letter-spacing`：字间距
  - `word-spacing`：词间距
- 列表和表格
  - `list-style`：列表符号样式
  - `border-collapse`：表格边框合并
  - `table-layout`：表格布局
- 图片和媒体
  - `object-fit`：图片或视频适应方式
    - cover：比例缩放铺满
    - contain：强制完整显示
    - fil：拉伸铺满
  - `max-width`：最大宽度
  - `height: auto`：按比例缩放

## 过渡和动画

- `transition`：过渡动画
- `animation`：关键帧动画
- `transform`：2D/3D变换
- `opacity`：透明度

## 伪类

- hover
- active
- focus
- visited
- first-child

## 其他常用属性
- `overflow`：溢出处理（`hidden`、`scroll`、`auto`）
- `cursor`：鼠标指针样式（如 `pointer`）
- `visibility`：可见性（`visible`、`hidden`）
- `pointer-events`：鼠标事件穿透控制
  

