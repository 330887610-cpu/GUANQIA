# 关卡设计师作品集网站

一个专为游戏关卡设计师打造的简约作品集网站。**不需要会写代码**，只需编辑一个配置文件，放入你的作品图片即可。

## 快速开始

### 1. 安装依赖（仅第一次）

```bash
npm install
```

### 2. 本地预览

```bash
npm run dev
```

浏览器打开 `http://localhost:5173` 就能看到网站。

### 3. 修改内容

打开 `src/data/config.js`，修改里面的文字信息：
- 你的名字、职位、个人简介
- 作品名称、描述、标签
- 联系方式、社交链接

把你的作品截图放到 `public/images/works/` 文件夹里，然后在 `config.js` 中更新图片路径。

**提示**：图片建议使用 16:9 比例的横图，宽度 1280px 左右即可。

### 4. 构建部署

```bash
npm run build
```

构建完成后，`dist` 文件夹就是你的网站文件。

---

## 部署到 GitHub Pages（免费）

### 方法一：通过 GitHub 网页操作

1. 在 GitHub 新建一个仓库（例如 `level-designer-portfolio`）
2. 把整个项目文件夹上传到仓库
3. 进入仓库 → Settings → Pages
4. Source 选择 "GitHub Actions"，使用 Vite 的自动部署工作流
5. 修改 `vite.config.js` 中的 `base` 为 `'/<你的仓库名>/'`
6. 推送代码后自动部署

### 方法二：使用 Vercel（更简单）

1. 注册 [Vercel](https://vercel.com)（用 GitHub 账号登录）
2. 导入你的 GitHub 仓库
3. Vercel 自动识别 Vite 项目，一键部署
4. 每次推送代码自动更新网站

---

## 文件结构

```
├── public/images/works/   ← 你的作品图片放这里
├── src/
│   ├── data/config.js     ← ★ 你只需要编辑这个文件 ★
│   ├── components/        ← 页面组件（不需要管）
│   ├── App.jsx            ← 主应用
│   ├── App.css            ← 组件样式
│   └── index.css          ← 全局样式
├── index.html
├── package.json
└── vite.config.js
```

---

## 常见问题

### Q: 修改 config.js 后网站没变化？
保存文件后，`npm run dev` 模式会自动刷新。如果没有，检查：
- 是否保存了文件
- 引号、逗号是否写对（比如字符串要用英文引号 `"..."` 或 `'...'`）
- 每个作品 `{ }` 之间要用英文逗号隔开

### Q: 图片不显示？
检查路径是否正确：
- 图片放在 `public/images/works/` 里
- config.js 中的路径要写 `/images/works/你的文件名.jpg`

### Q: 怎么添加更多作品？
在 config.js 的 `works` 数组里复制一个 `{ ... }` 块，粘贴后修改内容即可。

### Q: 怎么修改网站颜色？
编辑 `src/index.css`，找到 `:root` 里的颜色变量，修改即可。

---

## 技术栈

- React 19 + Vite
- 纯 CSS（无框架依赖）
- 响应式设计（桌面 / 平板 / 手机）
- 深色主题
