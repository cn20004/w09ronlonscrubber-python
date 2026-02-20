# RONLON Scrubber Python - 部署指南

## 服务器信息

| 项目 | 值 |
|------|-----|
| IP地址 | 107.173.171.189 |
| 用户名 | root |
| SSH端口 | 22 |
| 域名 | ronlonscrubber.com |
| 部署目录 | /var/www/w09ronlonscrubber-python |
| 生产端口 | 8009 |

## 快速部署

### 1. 配置 SSH 免密登录（首次部署）

在本地机器执行：
```bash
# 生成密钥（如果没有）
ssh-keygen -t rsa -b 4096

# 复制公钥到服务器
ssh-copy-id root@107.173.171.189

# 测试连接
ssh root@107.173.171.189
```

### 2. 一键部署

```bash
cd /workspace/projects
chmod +x deploy/deploy.sh
./deploy/deploy.sh
```

### 3. 配置 SSL 证书

```bash
# 登录服务器
ssh root@107.173.171.189

# 安装 certbot
apt install certbot python3-certbot-nginx

# 获取证书
certbot --nginx -d ronlonscrubber.com -d www.ronlonscrubber.com

# 自动续期
certbot renew --dry-run
```

## 服务管理命令

```bash
# 查看状态
systemctl status w09ronlonscrubber-python

# 重启服务
systemctl restart w09ronlonscrubber-python

# 查看日志
journalctl -u w09ronlonscrubber-python -f

# 查看应用日志
tail -f /var/log/w09ronlonscrubber-python/error.log
```

## 网站访问

- **网站**: https://ronlonscrubber.com
- **后台**: https://ronlonscrubber.com/admin/login
- **管理员**: admin / SeGa800x

## 手动部署步骤

如果需要手动部署：

```bash
# 1. 同步文件
rsync -avz -e ssh /workspace/projects/ root@107.173.171.189:/var/www/w09ronlonscrubber-python/

# 2. 登录服务器
ssh root@107.173.171.189

# 3. 创建虚拟环境
cd /var/www/w09ronlonscrubber-python
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
pip install gunicorn

# 4. 安装服务
cp deploy/w09ronlonscrubber-python.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable w09ronlonscrubber-python
systemctl start w09ronlonscrubber-python

# 5. 配置 Nginx
cp deploy/nginx.conf /etc/nginx/sites-available/w09ronlonscrubber-python
ln -s /etc/nginx/sites-available/w09ronlonscrubber-python /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```
