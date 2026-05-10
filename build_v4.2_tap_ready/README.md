# 洪荒：量劫之路 - 部署指南

## 快速开始

游戏为纯静态网页，无需后端服务器，可直接在浏览器中打开 `index_v4.html` 运行。

---

## 部署到 GitHub Pages（推荐）

### 步骤 1：创建 GitHub 仓库

```bash
# 初始化 Git 仓库
git init

# 添加文件
git add index_v4.html

# 提交
git commit -m "v4.2: 洪荒量劫之路网页版"

# 创建 GitHub 仓库后，添加远程地址
git remote add origin https://github.com/你的用户名/你的仓库名.git

# 推送到 GitHub
git push -u origin main
```

### 步骤 2：启用 GitHub Pages

1. 打开 GitHub 仓库页面
2. 点击 **Settings** → **Pages**
3. Source 选择 **Deploy from a branch**
4. Branch 选择 **main**，文件夹选择 **/(root)**
5. 点击 **Save**

### 步骤 3：访问游戏

几分钟后，游戏将在以下地址可用：
```
https://你的用户名.github.io/你的仓库名/
```

---

## 部署到 Vercel

### 方法 1：通过 CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 在项目目录运行
vercel

# 按提示操作，选择默认配置即可
```

### 方法 2：通过网页

1. 访问 [vercel.com](https://vercel.com)
2. 使用 GitHub 账号登录
3. 点击 **New Project**
4. 导入 GitHub 仓库
5. Framework 选择 **Other**
6. 点击 **Deploy**

部署完成后，Vercel 会提供一个 `xxx.vercel.app` 域名。

---

## 部署到 Netlify

### 方法 1：拖拽上传

1. 访问 [app.netlify.com/drop](https://app.netlify.com/drop)
2. 将 `index_v4.html` 文件拖入页面
3. 等待部署完成

### 方法 2：通过 CLI

```bash
# 安装 Netlify CLI
npm i -g netlify-cli

# 登录
netlify login

# 部署
netlify deploy --prod

# 或指定文件
netlify deploy --prod --dir=. --file=index_v4.html
```

### 方法 3：连接 Git 仓库

1. 访问 [app.netlify.com](https://app.netlify.com)
2. 点击 **Add new site** → **Import an existing project**
3. 连接 GitHub 仓库
4. 构建命令留空，发布目录填 `.` 或 `/`
5. 点击 **Deploy site**

---

## 自定义域名（可选）

### GitHub Pages

1. 在仓库根目录创建 `CNAME` 文件，内容为你的域名
2. 在域名 DNS 添加 CNAME 记录指向 `你的用户名.github.io`

### Vercel

1. 进入项目 Settings → Domains
2. 添加自定义域名
3. 按提示配置 DNS

### Netlify

1. 进入 Site settings → Domain management
2. 点击 **Add custom domain**
3. 按提示配置 DNS

---

## 文件结构

```
build_v4.2_tap_ready/
├── index_v4.html        # 游戏主文件（286KB）
├── tap_launch_plan.md   # TapTap 上架素材
├── README.md            # 本部署指南
├── walkthrough_log.txt  # 通关日志
├── test_report.md       # 测试报告
└── project_manifest.txt # 项目清单
```

---

## 注意事项

1. **文件大小**：游戏数据嵌入 HTML，单文件约 286KB，首次加载可能需要几秒
2. **浏览器兼容**：支持所有现代浏览器（Chrome、Firefox、Safari、Edge）
3. **移动端**：已适配移动端，支持触摸操作
4. **存档**：使用 localStorage 保存，清除浏览器数据会丢失存档
5. **离线**：首次加载后可离线游玩

---

## 更新游戏

更新 `index_v4.html` 后，重新推送到仓库即可：

```bash
git add index_v4.html
git commit -m "更新游戏版本"
git push
```

GitHub Pages / Vercel / Netlify 会自动重新部署。

---

## 问题排查

### 游戏无法加载

- 检查浏览器控制台是否有错误
- 确认文件完整下载（286KB）
- 尝试清除浏览器缓存

### 存档丢失

- localStorage 数据与域名绑定
- 更换域名或清除浏览器数据会导致存档丢失

### 移动端显示异常

- 确保使用最新版浏览器
- 尝试刷新页面

---

## 技术支持

如有问题，请提交 Issue 到 GitHub 仓库。
