#!/bin/bash
# RONLON Scrubber 一键部署脚本
# 在本地电脑上运行此脚本

set -e

# ==================== 配置 ====================
SERVER_IP="107.173.171.189"
SERVER_USER="root"
SERVER_PASS="jK739NHc41jUam1qYJ"
DOMAIN="ronlonscrubber.com"
PROJECT_NAME="w09ronlonscrubber-python"
DEPLOY_DIR="/var/www/$PROJECT_NAME"
PORT=8009

echo "========================================="
echo "RONLON Scrubber 一键部署"
echo "========================================="
echo "服务器: $SERVER_IP"
echo "域名: $DOMAIN"
echo "部署目录: $DEPLOY_DIR"
echo "========================================="

# ==================== 步骤1: 上传项目文件 ====================
echo ""
echo "[1/6] 上传项目文件..."

# 检查 sshpass
if ! command -v sshpass &> /dev/null; then
    echo "安装 sshpass..."
    if command -v apt-get &> /dev/null; then
        sudo apt-get install -y sshpass
    elif command -v yum &> /dev/null; then
        sudo yum install -y sshpass
    elif command -v brew &> /dev/null; then
        brew install sshpass
    fi
fi

# 上传文件
sshpass -p "$SERVER_PASS" rsync -avz --progress \
    --exclude='.git' \
    --exclude='node_modules' \
    --exclude='__pycache__' \
    --exclude='*.pyc' \
    --exclude='src' \
    --exclude='.next' \
    --exclude='instance/*.db' \
    -e "ssh -o StrictHostKeyChecking=no" \
    ./ \
    $SERVER_USER@$SERVER_IP:$DEPLOY_DIR/

echo "✓ 文件上传完成"

# ==================== 步骤2: 安装依赖 ====================
echo ""
echo "[2/6] 安装系统依赖..."

sshpass -p "$SERVER_PASS" ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP << 'ENDSSH'
# 更新系统
apt update

# 安装必要软件
apt install -y python3 python3-pip python3-venv nginx

# 创建目录
mkdir -p /var/www/w09ronlonscrubber-python
mkdir -p /var/log/w09ronlonscrubber-python

echo "✓ 系统依赖安装完成"
ENDSSH

# ==================== 步骤3: 配置Python环境 ====================
echo ""
echo "[3/6] 配置 Python 环境..."

sshpass -p "$SERVER_PASS" ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP << 'ENDSSH'
cd /var/www/w09ronlonscrubber-python

# 创建虚拟环境
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi

# 激活并安装依赖
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

# 创建instance目录
mkdir -p instance

# 设置权限
chown -R www-data:www-data /var/www/w09ronlonscrubber-python
chmod -R 755 /var/www/w09ronlonscrubber-python

echo "✓ Python 环境配置完成"
ENDSSH

# ==================== 步骤4: 配置Systemd服务 ====================
echo ""
echo "[4/6] 配置 Systemd 服务..."

sshpass -p "$SERVER_PASS" ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP << 'ENDSSH'
PROJECT_NAME="w09ronlonscrubber-python"

# 复制服务文件
cp /var/www/$PROJECT_NAME/deploy/$PROJECT_NAME.service /etc/systemd/system/

# 重载并启用
systemctl daemon-reload
systemctl enable $PROJECT_NAME

echo "✓ Systemd 服务配置完成"
ENDSSH

# ==================== 步骤5: 配置Nginx ====================
echo ""
echo "[5/6] 配置 Nginx..."

sshpass -p "$SERVER_PASS" ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP << 'ENDSSH'
PROJECT_NAME="w09ronlonscrubber-python"

# 删除默认配置
rm -f /etc/nginx/sites-enabled/default

# 复制新配置
cp /var/www/$PROJECT_NAME/deploy/nginx.conf /etc/nginx/sites-available/$PROJECT_NAME

# 创建软链接
ln -sf /etc/nginx/sites-available/$PROJECT_NAME /etc/nginx/sites-enabled/

# 测试配置
nginx -t

# 重载Nginx
systemctl reload nginx

echo "✓ Nginx 配置完成"
ENDSSH

# ==================== 步骤6: 启动服务 ====================
echo ""
echo "[6/6] 启动服务..."

sshpass -p "$SERVER_PASS" ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP << 'ENDSSH'
PROJECT_NAME="w09ronlonscrubber-python"

# 重启服务
systemctl restart $PROJECT_NAME

# 检查状态
sleep 2
systemctl status $PROJECT_NAME --no-pager || true

echo ""
echo "检查端口..."
ss -tlnp | grep 8009 || echo "服务可能未启动，请检查日志"
ENDSSH

# ==================== 完成 ====================
echo ""
echo "========================================="
echo "部署完成！"
echo "========================================="
echo ""
echo "网站地址: https://www.$DOMAIN"
echo "后台地址: https://www.$DOMAIN/admin/login"
echo "管理员账号: admin / SeGa800x"
echo ""
echo "常用命令:"
echo "  查看状态: ssh root@$SERVER_IP 'systemctl status $PROJECT_NAME'"
echo "  查看日志: ssh root@$SERVER_IP 'journalctl -u $PROJECT_NAME -f'"
echo "  重启服务: ssh root@$SERVER_IP 'systemctl restart $PROJECT_NAME'"
echo "========================================="
