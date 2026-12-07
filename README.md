# Academic Homepage

一个零依赖、响应式的中英双语个人学术网站。当前首页将个人简介、教育背景、学术成果和学术经历整合在一起；页眉语言按钮会记住访客上次选择的语言。

## 本地预览

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 修改内容

- 中英文内容：编辑各 HTML 元素的 `data-zh` / `data-en` 属性
- 首页入口：编辑 `index.html`
- 首页简介与研究兴趣：编辑 `index.html`
- 详细页面：编辑 `publications.html` 和 `experience.html`
- 配色与排版：编辑 `styles.css` 顶部的 CSS 变量
- 证件照、Q 版形象与学校标识：位于 `网站图标/`
- 会议照片：位于 `会议相册/`，首页会议卡片在 `index.html` 中按论文对应图片
- 荣誉证书：位于 `荣誉证书/`，首页荣誉卡片在 `index.html` 中编辑
- `publications.html` 和 `experience.html` 是独立旧页面，不是首页导航使用的内容

## 发布

可以直接部署到 GitHub Pages、Netlify 或 Vercel，无需构建步骤。
