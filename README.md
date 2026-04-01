# 26-0401-assignment — 个人网站

> 一个学习网站制作的课程作业，使用 **纯 HTML5 / CSS3 / 原生 JavaScript** 构建，无需任何第三方框架依赖。

## 技术特点

| 特性 | 说明 |
|------|------|
| 轻量级 | 零依赖，仅 HTML + CSS + JS，首屏加载极快 |
| 研究价值 | 涵盖 CSS 动画、IntersectionObserver、Typed 效果、响应式布局等核心 Web 技术 |
| 精美设计 | 深色主题、渐变色彩、毛玻璃导航栏、流畅动效 |
| 响应式 | 移动端、平板、桌面全适配 |

## 项目结构

```
.
├── index.html        # 主页面（语义化 HTML5）
├── css/
│   └── style.css     # 所有样式（CSS 变量 + 动画 + 响应式）
├── js/
│   └── main.js       # 交互逻辑（Typed 打字效果、滚动高亮、表单验证等）
└── README.md
```

## 页面结构

- **Hero** — 全屏首屏，打字动效展示职业角色
- **About** — 个人介绍、信息列表、下载简历按钮
- **Skills** — 分类技能栏（前端 / 后端 / 工具），进度条动画
- **Projects** — 4 个项目卡片，悬停缩放效果
- **Contact** — 联系信息 + 带验证的表单

## 本地运行

直接用浏览器打开 `index.html` 即可，无需任何构建步骤。

```bash
# 可选：使用 Python 启动本地服务器
python3 -m http.server 8080
# 然后访问 http://localhost:8080
```

## 学习要点

- **CSS 自定义属性**（CSS Variables）实现统一主题管理
- **CSS `clamp()`** 实现流体字体排版
- **`@keyframes` 动画**：fadeUp、floatY、blink、pulse-ring
- **`IntersectionObserver` API** 实现懒加载滚动显示
- **原生 JS 打字机效果**（无需 Typed.js 库）
- **CSS Grid + Flexbox** 响应式布局
- **表单无障碍验证**（`novalidate` + JS 验证）
