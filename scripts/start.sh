#!/bin/bash
set -Eeuo pipefail

# Flask 项目启动脚本
# 开发环境端口: 5000
# 生产环境端口: 8009

COZE_WORKSPACE_PATH="${COZE_WORKSPACE_PATH:-$(pwd)}"
PORT="${PORT:-5000}"

cd "${COZE_WORKSPACE_PATH}"

echo "Starting Flask production server on port ${PORT}..."

# 使用 Gunicorn 启动生产服务器
gunicorn -w 4 -b 0.0.0.0:${PORT} --access-logfile - --error-logfile - app:app
