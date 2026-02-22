# RONLON Scrubber - 工业清洁设备网站

[![Gitee](https://img.shields.io/badge/Gitee-origin-red)](https://gitee.com/cn20004/w09ronlonscrubber-python)
[![GitHub](https://img.shields.io/badge/GitHub-github-blue)](https://github.com/cn20004/w09ronlonscrubber-python)

RONLON 工业清洁设备外贸独立站，展示洗地机、扫地机等产品。

## 网站截图

### 首页

![RONLON 首页](docs/screenshots/homepage.png)

## 功能特性

- **产品展示**: 工业洗地机、扫地机产品展示
- **公司介绍**: 企业资质、发展历程介绍
- **联系表单**: 客户询盘提交功能
- **博客系统**: 行业资讯、产品知识文章
- **后台管理**: 产品、博客、询盘、SEO 管理
- **SEO 优化**: 响应式设计、搜索引擎友好

## 技术栈

| 技术 | 版本 |
|------|------|
| Flask | 3.0.0 |
| Flask-SQLAlchemy | 3.1.1 |
| SQLite | - |
| Gunicorn | 生产服务器 |
| Nginx | 反向代理 |
| Tailwind CSS | CDN |

## 快速开始

### 开发环境

```bash
# 安装依赖
pip install -r requirements.txt

# 初始化数据库
python init_data.py

# 启动开发服务器
python app.py
```

### 生产部署

```bash
# 使用 Gunicorn 启动
gunicorn -c deploy/gunicorn.conf.py app:app

# 或使用 Systemd 服务
systemctl start w09ronlonscrubber
```

## 项目结构

```
├── app.py                 # Flask 主应用
├── models.py              # 数据模型
├── config.py              # 配置文件
├── init_data.py           # 初始化数据
├── templates/             # Jinja2 模板
│   ├── admin/            # 后台模板
│   ├── partials/         # 公共组件
│   └── *.html            # 前台页面
├── static/               # 静态文件
│   └── products/         # 产品图片
├── deploy/               # 部署脚本
│   ├── nginx.conf        # Nginx 配置
│   └── *.service         # Systemd 服务
└── instance/             # 数据库文件
```

## 访问地址

- **网站**: https://www.ronlonscrubber.com
- **后台**: https://www.ronlonscrubber.com/admin/login

## Git 仓库

| 平台 | 名称 | 地址 |
|------|------|------|
| Gitee (国内) | origin | https://gitee.com/cn20004/w09ronlonscrubber-python |
| GitHub (国外) | github | https://github.com/cn20004/w09ronlonscrubber-python |

### 推送命令

```bash
# 推送到两个仓库
git push origin main && git push github main
```

## 品牌信息

- **品牌**: RONLON
- **电话**: +86 180 6663 3292
- **邮箱**: sales@ronlon.com

## License

MIT
