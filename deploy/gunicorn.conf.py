# Gunicorn 配置文件
# 生产环境端口: 8009

import multiprocessing

# 绑定地址 - 端口 8009
bind = "0.0.0.0:8009"

# 工作进程数
workers = multiprocessing.cpu_count() * 2 + 1

# 工作模式
worker_class = "sync"

# 超时时间
timeout = 120

# 保持连接时间
keepalive = 5

# 日志配置
accesslog = "-"
errorlog = "-"
loglevel = "info"

# 进程名
proc_name = "w09ronlonscrubber-python"

# 最大请求数后重启
max_requests = 1000
max_requests_jitter = 100
