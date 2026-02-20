#!/bin/bash
# RONLON Scrubber Python 一键部署脚本
# 使用: ./deploy.sh

set -e

# 服务器配置
SERVER_IP="107.173.171.189"
SERVER_USER="root"
SERVER_PORT="22"
DOMAIN="ronlonscrubber.com"
PROJECT_NAME="w09ronlonscrubber-python"
DEPLOY_DIR="/var/www/$PROJECT_NAME"
PORT=8009

echo "========================================="
echo "RONLON Scrubber Python 部署脚本"
echo "========================================="
echo "服务器: $SERVER_IP"
echo "域名: $DOMAIN"
echo "部署目录: $DEPLOY_DIR"
echo "端口: $PORT"
echo "========================================="

# 同步项目文件
echo ""
echo "[1/5] 同步项目文件到服务器..."
rsync -avz --progress \
    --exclude='.git' \
    --exclude='node_modules' \
    --exclude='__pycache__' \
    --exclude='*.pyc' \
    --exclude='.env' \
    --exclude='instance/*.db' \
    -e "ssh -p $SERVER_PORT" \
    /workspace/projects/ \
    $SERVER_USER@$SERVER_IP:$DEPLOY_DIR/

# 在服务器上执行部署命令
echo ""
echo "[2/5] 在服务器上创建目录和虚拟环境..."
ssh -p $SERVER_PORT $SERVER_USER@$SERVER_IP << 'ENDSSH'
PROJECT_DIR="/var/www/w09ronlonscrubber-python"

# 创建目录
mkdir -p $PROJECT_DIR
mkdir -p /var/log/w09ronlonscrubber-python

# 创建虚拟环境
cd $PROJECT_DIR
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi

# 激活虚拟环境并安装依赖
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
pip install gunicorn

# 确保 instance 目录存在
mkdir -p instance

# 设置权限
chown -R www-data:www-data $PROJECT_DIR
chmod -R 755 $PROJECT_DIR
ENDSSH

echo ""
echo "[3/5] 配置 Systemd 服务..."
ssh -p $SERVER_PORT $SERVER_USER@$SERVER_IP << 'ENDSSH'
PROJECT_NAME="w09ronlonscrubber-python"

# 复制 systemd 服务文件
cp /var/www/$PROJECT_NAME/deploy/$PROJECT_NAME.service /etc/systemd/system/

# 重载 systemd
systemctl daemon-reload

# 启用服务
systemctl enable $PROJECT_NAME
ENDSSH

echo ""
echo "[4/5] 配置 Nginx..."
ssh -p $SERVER_PORT $SERVER_USER@$SERVER_IP << 'ENDSSH'
DOMAIN="ronlonscrubber.com"
PROJECT_NAME="w09ronlonscrubber-python"

# 复制 Nginx 配置
cp /var/www/$PROJECT_NAME/deploy/nginx.conf /etc/nginx/sites-available/$PROJECT_NAME

# 创建软链接
ln -sf /etc/nginx/sites-available/$PROJECT_NAME /etc/nginx/sites-enabled/

# 测试 Nginx 配置
nginx -t

# 重载 Nginx
systemctl reload nginx
ENDSSH

echo ""
echo "[5/5] 启动服务..."
ssh -p $SERVER_PORT $SERVER_USER@$SERVER_IP << 'ENDSSH'
PROJECT_NAME="w09ronlonscrubber-python"

# 重启服务
systemctl restart $PROJECT_NAME

# 检查状态
systemctl status $PROJECT_NAME --no-pager
ENDSSH

echo ""
echo "========================================="
echo "部署完成！"
echo "========================================="
echo "网站地址: https://$DOMAIN"
echo "后台地址: https://$DOMAIN/admin/login"
echo "管理员账号: admin / SeGa800x"
echo "========================================="
echo ""
echo "常用命令:"
echo "  查看状态: ssh root@$SERVER_IP 'systemctl status $PROJECT_NAME'"
echo "  查看日志: ssh root@$SERVER_IP 'journalctl -u $PROJECT_NAME -f'"
echo "  重启服务: ssh root@$SERVER_IP 'systemctl restart $PROJECT_NAME'"
