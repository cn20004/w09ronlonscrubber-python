#!/bin/bash
# RONLON Scrubber 完整服务器部署脚本
# 在本地电脑执行: ./server-setup.sh

set -e

# ==================== 配置 ====================
SERVER_IP="107.173.171.189"
SERVER_USER="root"
SERVER_PASS="jK739NHc41jUam1qYJ"
DOMAIN="ronlonscrubber.com"
PROJECT_NAME="w09ronlonscrubber-python"
DEPLOY_DIR="/var/www/$PROJECT_NAME"
PORT=8009

# ==================== 颜色输出 ====================
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

log_info() { echo -e "${GREEN}[INFO]${NC} $1"; }
log_warn() { echo -e "${YELLOW}[WARN]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

echo "========================================="
echo "  RONLON Scrubber 服务器完整部署"
echo "========================================="
echo "服务器: $SERVER_IP"
echo "域名: $DOMAIN"
echo "部署目录: $DEPLOY_DIR"
echo "端口: $PORT"
echo "========================================="

# ==================== SSH命令函数 ====================
ssh_cmd() {
    sshpass -p "$SERVER_PASS" ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP "$1"
}

ssh_script() {
    sshpass -p "$SERVER_PASS" ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP 'bash -s'
}

# ==================== 步骤1: 服务器环境初始化 ====================
echo ""
log_info "[1/7] 服务器环境初始化..."
log_info "安装必要软件包..."

ssh_script << 'ENDSSH'
set -e

echo "更新系统包..."
apt update -qq

echo "安装系统依赖..."
apt install -y -qq python3 python3-pip python3-venv nginx curl

echo "检查Python版本..."
python3 --version

echo "检查Nginx版本..."
nginx -v

echo "✓ 系统环境初始化完成"
ENDSSH

log_info "✓ 服务器环境初始化完成"

# ==================== 步骤2: 克隆项目到服务器 ====================
echo ""
log_info "[2/7] 克隆项目到服务器..."

ssh_cmd "mkdir -p $DEPLOY_DIR"

log_info "上传项目文件..."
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

log_info "✓ 项目文件上传完成"

# ==================== 步骤3: 创建Python虚拟环境 ====================
echo ""
log_info "[3/7] 创建Python虚拟环境..."

ssh_script << ENDSSH
set -e
cd $DEPLOY_DIR

echo "创建虚拟环境..."
if [ -d "venv" ]; then
    echo "虚拟环境已存在，删除重建..."
    rm -rf venv
fi
python3 -m venv venv

echo "✓ 虚拟环境创建完成"
ENDSSH

log_info "✓ Python虚拟环境创建完成"

# ==================== 步骤4: 安装所有依赖 ====================
echo ""
log_info "[4/7] 安装所有依赖..."

ssh_script << ENDSSH
set -e
cd $DEPLOY_DIR

echo "激活虚拟环境..."
source venv/bin/activate

echo "升级pip..."
pip install --upgrade pip -q

echo "安装项目依赖..."
pip install -r requirements.txt -q

echo "安装Gunicorn..."
pip install gunicorn -q

echo "已安装的包:"
pip list | grep -E "Flask|gunicorn|SQLAlchemy"

echo "✓ 依赖安装完成"
ENDSSH

log_info "✓ 所有依赖安装完成"

# ==================== 步骤5: 初始化数据库 ====================
echo ""
log_info "[5/7] 初始化数据库..."

ssh_script << ENDSSH
set -e
cd $DEPLOY_DIR

echo "创建instance目录..."
mkdir -p instance
chmod 755 instance

echo "初始化数据库..."
source venv/bin/activate

python3 << 'PYEOF'
from app import app, db
from models import User, Product, Blog, SEOSettings, PageSEO
import os

with app.app_context():
    # 创建所有表
    db.create_all()
    print("✓ 数据库表创建完成")
    
    # 检查是否需要创建管理员
    if User.query.count() == 0:
        admin = User(username='admin', email='admin@ronlon.com')
        admin.set_password('SeGa800x')
        db.session.add(admin)
        print("✓ 管理员账号创建完成 (admin / SeGa800x)")
    
    # 创建默认SEO设置
    if SEOSettings.query.count() == 0:
        seo = SEOSettings(
            site_name='RONLON Machinery',
            site_url='https://ronlonscrubber.com',
            default_title='RONLON | Industrial Floor Scrubbers & Sweepers',
            default_description='Leading manufacturer of industrial floor scrubbers and sweepers.',
            default_keywords='floor scrubber, floor sweeper, industrial cleaning equipment, RONLON'
        )
        db.session.add(seo)
        print("✓ SEO设置初始化完成")
    
    db.session.commit()
    print("✓ 数据库初始化完成")
PYEOF

echo "✓ 数据库初始化完成"
ENDSSH

log_info "✓ 数据库初始化完成"

# ==================== 步骤6: 配置systemd服务 ====================
echo ""
log_info "[6/7] 配置systemd服务..."

ssh_script << ENDSSH
set -e

PROJECT_NAME="w09ronlonscrubber-python"
DEPLOY_DIR="/var/www/$PROJECT_NAME"

echo "创建日志目录..."
mkdir -p /var/log/$PROJECT_NAME
chmod 755 /var/log/$PROJECT_NAME

echo "复制systemd服务文件..."
cp $DEPLOY_DIR/deploy/$PROJECT_NAME.service /etc/systemd/system/

echo "重载systemd..."
systemctl daemon-reload

echo "启用服务..."
systemctl enable $PROJECT_NAME

echo "✓ systemd服务配置完成"
ENDSSH

log_info "✓ systemd服务配置完成"

# ==================== 步骤7: 启动Gunicorn服务 ====================
echo ""
log_info "[7/7] 启动Gunicorn服务..."

ssh_script << ENDSSH
set -e

PROJECT_NAME="w09ronlonscrubber-python"
DEPLOY_DIR="/var/www/$PROJECT_NAME"

echo "设置文件权限..."
chown -R www-data:www-data $DEPLOY_DIR
chmod -R 755 $DEPLOY_DIR
chmod -R 777 $DEPLOY_DIR/instance

echo "停止旧服务..."
systemctl stop $PROJECT_NAME 2>/dev/null || true

echo "启动新服务..."
systemctl start $PROJECT_NAME

echo "等待服务启动..."
sleep 3

echo "检查服务状态..."
systemctl status $PROJECT_NAME --no-pager || true

echo ""
echo "检查端口监听..."
ss -tlnp | grep 8009 && echo "✓ 服务正在监听端口 8009" || echo "✗ 端口8009未监听"

echo "✓ Gunicorn服务启动完成"
ENDSSH

# ==================== 配置Nginx ====================
echo ""
log_info "配置Nginx..."

ssh_script << ENDSSH
set -e

PROJECT_NAME="w09ronlonscrubber-python"

echo "删除默认站点..."
rm -f /etc/nginx/sites-enabled/default

echo "配置新站点..."
cp /var/www/$PROJECT_NAME/deploy/nginx.conf /etc/nginx/sites-available/$PROJECT_NAME
ln -sf /etc/nginx/sites-available/$PROJECT_NAME /etc/nginx/sites-enabled/

echo "测试Nginx配置..."
nginx -t

echo "重载Nginx..."
systemctl reload nginx

echo "✓ Nginx配置完成"
ENDSSH

log_info "✓ Nginx配置完成"

# ==================== 清除Cloudflare缓存 ====================
echo ""
log_info "清除Cloudflare缓存..."

ZONE_ID="a23a40afe7dd8e151780d99a5ebe3b68"
API_TOKEN="oBndPGnDkbCpSRRODNrtlVIfJUZXhSQacE4-enbU"

curl -s -X POST "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/purge_cache" \
    -H "Authorization: Bearer $API_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"purge_everything":true}' > /dev/null

log_info "✓ Cloudflare缓存已清除"

# ==================== 完成 ====================
echo ""
echo "========================================="
echo -e "${GREEN}  部署完成！${NC}"
echo "========================================="
echo ""
echo "网站地址: https://www.$DOMAIN"
echo "后台地址: https://www.$DOMAIN/admin/login"
echo "管理员账号: admin"
echo "管理员密码: SeGa800x"
echo ""
echo "========================================="
echo "常用管理命令:"
echo "========================================="
echo "查看服务状态: ssh root@$SERVER_IP 'systemctl status $PROJECT_NAME'"
echo "查看应用日志: ssh root@$SERVER_IP 'tail -f /var/log/$PROJECT_NAME/error.log'"
echo "重启服务:     ssh root@$SERVER_IP 'systemctl restart $PROJECT_NAME'"
echo "查看Nginx日志: ssh root@$SERVER_IP 'tail -f /var/log/nginx/error.log'"
echo "========================================="
