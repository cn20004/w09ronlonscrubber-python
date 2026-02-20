# Cloudflare 配置状态

## 域名信息
- **域名**: ronlonscrubber.com
- **Zone ID**: a23a40afe7dd8e151780d99a5ebe3b68

## API 配置
- **API Token**: oBndPGnDkbCpSRRODNrtlVIfJUZXhSQacE4-enbU
- **Account ID**: 1d0ffcf050ee5df3adcc3c3c9c2e4554

## 当前配置状态

| 功能 | 状态 | 说明 |
|------|------|------|
| SSL/TLS | Full | 完整SSL加密 |
| Always Use HTTPS | ✓ 已开启 | 自动跳转HTTPS |
| Automatic HTTPS Rewrites | ✓ 已开启 | 自动重写HTTP链接 |
| Brotli 压缩 | ✓ 已开启 | 高效压缩传输 |
| Rocket Loader | ✓ 已开启 | JS加速加载 |
| Always Online | ✓ 已开启 | 离线缓存可用 |
| CDN加速 | ✓ 已开启 | 全球节点加速 |
| DDoS防护 | ✓ 已开启 | Cloudflare自动防护 |
| 隐藏源站IP | ✓ 已开启 | 代理模式已开启 |
| 免费SSL | ✓ 已开启 | Let's Encrypt |

## DNS 记录

| 名称 | 类型 | 指向 | 代理状态 |
|------|------|------|----------|
| ronlonscrubber.com | A | 107.173.171.189 | ✓ 已代理 |
| www.ronlonscrubber.com | A | 107.173.171.189 | ✓ 已代理 |
| *.ronlonscrubber.com | A | 107.173.171.189 | ✓ 已代理 |

## 管理命令

```bash
# 查看配置状态
python cloudflare_manager.py status

# 清除缓存
python cloudflare_manager.py purge

# 设置SSL模式
python cloudflare_manager.py ssl full
```
