# 荷风入境 · 层层修护

这是一个面向美容师培训授课的静态交互页面：讲师点击六层皮肤剖面，右侧即时切换对应的「问题表现 → 产品修护路径」。页面不自动播放，支持页面按钮和键盘左右方向键切换。

## 本地预览

在此目录启动任意静态服务器即可：

```powershell
python -m http.server 4173
```

然后打开 <http://localhost:4173>。直接双击 `index.html` 也能查看基础页面，但通过静态服务器预览更接近 GitHub Pages 的运行方式。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个仓库（可选公开或私有，Pages 的可用性以账号方案为准）。
2. 将本目录中的全部文件放到仓库根目录，提交并推送到默认分支：

   ```powershell
   git init
   git add .
   git commit -m "Create skin repair interactive lesson"
   git branch -M main
   git remote add origin https://github.com/<your-account>/<your-repository>.git
   git push -u origin main
   ```

3. 在仓库的 **Settings → Pages** 中，将 **Build and deployment** 设为 **Deploy from a branch**，选择 `main` / `/ (root)` 并保存。
4. 等待部署完成后，GitHub 会给出 `https://<your-account>.github.io/<your-repository>/` 地址。

页面是纯 HTML/CSS/JavaScript，不需要后端或数据库。动效引擎 GSAP 以本地公开构建随站点发布，因此离线演示也能保留切换过渡；GSAP 及其插件采用 MIT 许可。
