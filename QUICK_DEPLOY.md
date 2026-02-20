# 快速部署指南

## Cloudflare 配置（已完成 ✓）

| 项目 | 状态 |
|------|------|
| DNS 记录 | ✓ 指向 107.173.171.189 |
| SSL/TLS | ✓ Full 模式 |
| Always HTTPS | ✓ 已开启 |
| CDN 加速 | ✓ 已开启 |
| 代理模式 | ✓ 已开启（隐藏源站IP） |

## 部署步骤

### 方法一：一键部署脚本

1. **下载项目文件**（在 Coze 平台下载整个项目）

2. **在本地终端执行**：
```bash
cd /path/to/downloaded/project
chmod +x deploy/one-click-deploy.sh
./deploy/one-click-deploy.sh
```

### 方法二：手动部署

```bash
# 1. 登录服务器
ssh root@107.173.171.189
# 密码: jK739NHc41jUam1qYJ

# 2. 安装依赖
apt update && apt install -y python3 python3-pip python3-venv nginx

# 3. 创建目录
mkdir -p /var/www/w09ronlonscrubber-python
cd /var/www/w09ronlonscrubber-python

# 4. 上传项目文件（在本地执行）
scp -r ./* root@107.173.171.189:/var/www/w09ronlonscrubber-python/

# 5. 配置环境（在服务器执行）
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
mkdir -p instance

# 6. 配置服务
cp deploy/w09ronlonscrubber-python.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable w09ronlonscrubber-python
systemctl start w09ronlonscrubber-python

# 7. 配置 Nginx
rm /etc/nginx/sites-enabled/default
cp deploy/nginx.conf /etc/nginx/sites-available/w09ronlonscrubber-python
ln -s /etc/nginx/sites-available/w09ronlonscrubber-python /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
```

## 访问地址

- **网站**: https://www.ronlonscrubber.com
- **后台**: https://www.ronlonscrubber.com/admin/login
- **管理员**: admin / SeGa800x
