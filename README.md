# BiliMili 管理端

本地 Kubernetes 入口：http://localhost:8788。基于原 Vue 管理端，修正文章服务接口前缀、分类字段、审核状态切换刷新和操作提示，首页显示实际视频及文章审核数量。

开发时执行 `npm ci`、`npm run serve`，通过 `/api` 代理连接本机 18080 网关。正式构建使用 `npm run build`；Dockerfile 从 `dist` 制作 Nginx 镜像。统一部署请在并列的 `BiliMili_backend_V3` 目录运行 `./deploy/deploy-frontends.ps1`。

使用独立管理员 demo_admin，密码保存在后端 `deploy/.local/frontend-accounts.json`。账号准备脚本为 `python deploy/prepare_frontend_demo.py`，只更新该演示管理员的权限，不提升普通演示用户的权限。

实机已验证管理员登录、首页数量、视频与文章审核列表及详情。未执行稿件删除或完整上传审核流程。完整部署、重开端口转发和截图方法见后端 `deploy/README.md`。
