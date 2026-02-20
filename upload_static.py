#!/usr/bin/env python3
"""上传静态文件到服务器"""

import paramiko
import os
from pathlib import Path

# 服务器配置
SERVER_IP = "107.173.171.189"
SERVER_USER = "root"
SERVER_PASS = "jK739NHc41jUam1qYJ"
DEPLOY_DIR = "/var/www/w09ronlonscrubber-python"

def main():
    # 连接服务器
    print(f"连接服务器 {SERVER_IP}...")
    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    ssh.connect(SERVER_IP, username=SERVER_USER, password=SERVER_PASS)
    
    sftp = ssh.open_sftp()
    
    # 确保目标目录存在
    remote_static = f"{DEPLOY_DIR}/static/products"
    try:
        sftp.mkdir(f"{DEPLOY_DIR}/static")
    except:
        pass
    try:
        sftp.mkdir(remote_static)
    except:
        pass
    
    # 上传产品图片
    local_products = Path("static/products")
    if local_products.exists():
        files = list(local_products.glob("*.webp"))
        print(f"找到 {len(files)} 个产品图片")
        
        for i, file in enumerate(files, 1):
            remote_path = f"{remote_static}/{file.name}"
            print(f"[{i}/{len(files)}] 上传: {file.name}")
            sftp.put(str(file), remote_path)
    
    # 上传其他静态文件
    for static_dir in ["static/images", "static/css", "static/js"]:
        local_dir = Path(static_dir)
        if local_dir.exists():
            try:
                sftp.mkdir(f"{DEPLOY_DIR}/{static_dir}")
            except:
                pass
            
            for file in local_dir.rglob("*"):
                if file.is_file():
                    rel_path = file.relative_to("static")
                    remote_path = f"{DEPLOY_DIR}/static/{rel_path}"
                    print(f"上传: {rel_path}")
                    try:
                        sftp.put(str(file), remote_path)
                    except Exception as e:
                        print(f"  跳过: {e}")
    
    sftp.close()
    ssh.close()
    print("\n上传完成！")

if __name__ == "__main__":
    main()
