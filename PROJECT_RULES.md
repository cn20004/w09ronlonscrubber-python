# 项目规则 (PROJECT RULES)

## VPS 服务器信息

### RackNerd VPS
| 项目 | 值 |
|------|-----|
| IP地址 | 107.173.171.189 |
| 用户名 | root |
| SSH端口 | 22 |
| 域名 | ronlonscrubber.com |
| 部署目录 | /var/www/w09ronlonscrubber-python |
| 密码 | 见 .env 文件 |

### Cloudflare 配置
| 项目 | 值 |
|------|-----|
| 域名 | ronlonscrubber.com |
| Account ID | 1d0ffcf050ee5df3adcc3c3c9c2e4554 |
| API Token | 见 .env.cloudflare 文件 |

## 端口规则

- 开发环境: 5000
- 生产环境: 8015
- **禁止使用 9000** (沙箱系统服务)

## 执行规则

- AI 必须一口气完成所有工作
- 禁止 AI 自动启动/重启/关闭服务

## 品牌信息

- 品牌: RONLON
- 电话: +86 180 6663 3292
- 邮箱: sales@ronlon.com

## 管理员账号

- 用户名: admin
- 密码: 见服务器部署文档

## Git 仓库

| 平台 | 名称 | 地址 | API Token |
|------|------|------|-----------|
| Gitee (国内) | origin | https://gitee.com/cn20004/w09ronlonscrubber-python | 见 .env.git |
| GitHub (国外) | github | https://github.com/cn20004/w09ronlonscrubber-python | 见 .env.git |

### 推送命令
```bash
# 推送到两个仓库
git push origin main && git push github main
```

## 网站访问

- 网站地址: https://www.ronlonscrubber.com
- 后台地址: https://www.ronlonscrubber.com/admin/login
