#!/usr/bin/env python3
"""
Cloudflare 配置管理脚本
用于管理 ronlonscrubber.com 的 Cloudflare 设置
"""

import requests
import json

# 配置
API_TOKEN = "oBndPGnDkbCpSRRODNrtlVIfJUZXhSQacE4-enbU"
ZONE_ID = "a23a40afe7dd8e151780d99a5ebe3b68"
BASE_URL = "https://api.cloudflare.com/client/v4"

HEADERS = {
    "Authorization": f"Bearer {API_TOKEN}",
    "Content-Type": "application/json"
}

def get_zone_info():
    """获取域名信息"""
    response = requests.get(f"{BASE_URL}/zones/{ZONE_ID}", headers=HEADERS)
    return response.json()

def get_setting(setting_name):
    """获取单个设置"""
    response = requests.get(f"{BASE_URL}/zones/{ZONE_ID}/settings/{setting_name}", headers=HEADERS)
    return response.json()

def update_setting(setting_name, value):
    """更新单个设置"""
    data = {"value": value}
    response = requests.patch(f"{BASE_URL}/zones/{ZONE_ID}/settings/{setting_name}", 
                              headers=HEADERS, json=data)
    return response.json()

def get_dns_records():
    """获取DNS记录"""
    response = requests.get(f"{BASE_URL}/zones/{ZONE_ID}/dns_records", headers=HEADERS)
    return response.json()

def update_dns_record(record_id, record_type, name, content, proxied=True):
    """更新DNS记录"""
    data = {
        "type": record_type,
        "name": name,
        "content": content,
        "proxied": proxied
    }
    response = requests.put(f"{BASE_URL}/zones/{ZONE_ID}/dns_records/{record_id}",
                           headers=HEADERS, json=data)
    return response.json()

def purge_cache():
    """清除所有缓存"""
    response = requests.post(f"{BASE_URL}/zones/{ZONE_ID}/purge_cache",
                            headers=HEADERS, json={"purge_everything": True})
    return response.json()

def show_status():
    """显示当前状态"""
    print("=" * 50)
    print("Cloudflare 配置状态 - ronlonscrubber.com")
    print("=" * 50)
    
    settings = [
        ("ssl", "SSL/TLS 模式"),
        ("always_use_https", "Always Use HTTPS"),
        ("automatic_https_rewrites", "Automatic HTTPS Rewrites"),
        ("brotli", "Brotli 压缩"),
        ("rocket_loader", "Rocket Loader"),
        ("always_online", "Always Online"),
        ("minify", "代码压缩"),
    ]
    
    for setting_id, setting_name in settings:
        result = get_setting(setting_id)
        if result.get("success"):
            value = result["result"].get("value")
            if isinstance(value, dict):
                value = f"CSS:{value.get('css')} JS:{value.get('js')} HTML:{value.get('html')}"
            status = "✓" if value in ["on", "full", "flexible", "strict"] or "on" in str(value) else "✗"
            print(f"{status} {setting_name}: {value}")
    
    print("\n" + "=" * 50)
    print("DNS 记录")
    print("=" * 50)
    
    dns_result = get_dns_records()
    if dns_result.get("success"):
        for record in dns_result["result"]:
            if record["type"] in ["A", "AAAA", "CNAME"]:
                proxied = "✓ 已代理" if record.get("proxied") else "✗ 未代理"
                print(f"  {record['name']} ({record['type']}) -> {record['content']} [{proxied}]")

if __name__ == "__main__":
    import sys
    
    if len(sys.argv) > 1:
        command = sys.argv[1]
        
        if command == "status":
            show_status()
        elif command == "purge":
            result = purge_cache()
            print("缓存清除:", "成功" if result.get("success") else "失败")
        elif command == "ssl" and len(sys.argv) > 2:
            result = update_setting("ssl", sys.argv[2])
            print(f"SSL 模式设置为: {sys.argv[2]}")
        else:
            print("用法: python cloudflare_manager.py [status|purge|ssl full|ssl flexible|ssl strict]")
    else:
        show_status()
