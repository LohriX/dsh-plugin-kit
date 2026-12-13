# dsh-plugin-kit

三个 DSH 插件（dsh-memo、dsh-frugal、dsh-token-ledger）宿主半边重复的那部分。

## 内容

- `sendJson(res, code, data)` —— 统一 JSON 响应
- `readJsonBody(req, limit)` —— 读请求体，超限/非法 JSON 报错
- `urlOf(req)` —— 从请求取 URL
- `jsonStore({ file, empty, normalize })` —— 原子写 JSON 状态文件，写入串行化
- `jsonRoute(ctx, label, { path, auth, handler })` —— 注册 prefix 路由，异常转 500

## 用法

本仓库是**源**，不直接安装：

```
node sync.mjs
```

会把 `kit.js` 复制到 `../dsh-memo/lib/kit.js`、`../dsh-frugal/lib/kit.js`、`../dsh-token-ledger/lib/kit.js`。插件里的副本带生成头，不要手改；改这里再 sync，各自仓库照样能单独安装。
