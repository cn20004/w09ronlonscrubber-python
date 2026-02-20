#!/bin/bash
# SSH 免密登录配置脚本
# 在本地机器上运行此脚本

SERVER_IP="107.173.171.189"
SERVER_USER="root"
SERVER_PORT="22"

echo "========================================="
echo "配置 SSH 免密登录"
echo "========================================="
echo "服务器: $SERVER_IP"
echo "用户: $SERVER_USER"
echo ""

# 检查是否已有密钥
if [ ! -f ~/.ssh/id_rsa ]; then
    echo "生成 SSH 密钥..."
    ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa -N ""
    echo "✓ SSH 密钥已生成"
else
    echo "✓ SSH 密钥已存在"
fi

echo ""
echo "复制公钥到服务器..."
echo "请输入服务器密码: jK739NHc41jUam1qYJ"
echo ""
ssh-copy-id -p $SERVER_PORT $SERVER_USER@$SERVER_IP

echo ""
echo "测试 SSH 连接..."
ssh -p $SERVER_PORT $SERVER_USER@$SERVER_IP "echo '✓ SSH 免密登录配置成功!'"

echo ""
echo "========================================="
echo "配置完成！现在可以使用以下命令登录："
echo "ssh root@107.173.171.189"
echo "========================================="
