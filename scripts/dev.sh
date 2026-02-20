#!/bin/bash
set -Eeuo pipefail

# Flask 项目启动脚本
# 开发环境端口: 5000
# 生产环境端口: 8009

PORT=5000
COZE_WORKSPACE_PATH="${COZE_WORKSPACE_PATH:-$(pwd)}"

cd "${COZE_WORKSPACE_PATH}"

echo "Starting Flask development server on port ${PORT}..."
echo "Access the application at: http://localhost:${PORT}"
echo ""

# 启动 Flask 开发服务器
python app.py
