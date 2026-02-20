# 配置文件
# 开发环境端口: 5000 (默认)
# 生产环境端口: 8009 (部署时通过环境变量设置)

import os

# 获取项目根目录 - 使用固定路径确保热重载时也能正确找到数据库
BASE_DIR = os.environ.get('COZE_WORKSPACE_PATH', '/workspace/projects')
if not os.path.isabs(BASE_DIR):
    BASE_DIR = os.path.abspath(BASE_DIR)

# 确保 instance 目录存在
INSTANCE_DIR = os.path.join(BASE_DIR, 'instance')
os.makedirs(INSTANCE_DIR, exist_ok=True)

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'ronlon-secret-key-2024')
    # 使用绝对路径
    SQLALCHEMY_DATABASE_URI = os.environ.get(
        'DATABASE_URL', 
        f'sqlite:///{os.path.join(INSTANCE_DIR, "ronlon.db")}'
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # 端口配置 - 开发默认 5000，生产通过 PORT 环境变量设置
    PORT = int(os.environ.get('PORT', 5000))
    
    # 会话配置
    SESSION_COOKIE_SECURE = True
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = 'Lax'
    PERMANENT_SESSION_LIFETIME = 86400  # 24小时

# 网站配置 - 嵌套结构，符合模板要求
SITE_CONFIG = {
    'site': {
        'name': 'RONLON Machinery',
        'description': 'RONLON Machinery - Leading manufacturer of industrial floor scrubbers and sweepers',
        'url': 'https://ronlonscrubber.com',
    },
    'brand': {
        'name': 'RONLON',
        'tagline': 'Professional Industrial Cleaning Equipment',
    },
    'seo': {
        'keywords': ['industrial floor scrubber', 'industrial sweeper', 'floor cleaning machine', 'road sweeper'],
        'ogImage': '/images/og-image.jpg',
    },
    'contact': {
        'phone': '+86 180 6663 3292',
        'email': 'sales@ronlon.com',
        'address': 'Room D1412, No.501, Qihang Times Square, Fengdong New City, Xi\'an, China',
    },
    'domain': 'ronlonscrubber.com',
    'port': 8009,
}
