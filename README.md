# AI 闯关学习小程序 · 前端

Taro 4.3 + React 18 + TypeScript 实现的微信小程序前端。当前为 **M2 阶段：核心闭环在前端跑通**，出题/报告使用本地 Mock 数据，接入后端只需改一个开关。

> 方案与接口契约见 [docs/方案设计文档.md](./docs/方案设计文档.md)。

## 当前进度

| 能力 | 状态 |
| --- | --- |
| 首页输入主题、题量 5/8/10、联网检索开关 | ✅ |
| 异步出题 + 进度轮询 + 失败重试（Mock 模拟 2.6s） | ✅ |
| 单选 / 多选 / 判断三种题型 | ✅ |
| 即时判分、正确答案高亮、解析折叠、XP 结算 | ✅ |
| 答题进度持久化与退出恢复 | ✅ |
| 复盘报告（正确率、掌握/薄弱点、三句话总结、建议） | ✅ |
| 历史记录与报告回看 | ✅ |
| 分享卡片（`openType="share"`） | ✅ 基础版 |
| 分享海报、微信登录、真实后端 | ⏳ 待做（M3/M4） |

## 技术栈

- Taro 4.3.3 / React 18 / TypeScript 5.7 / Sass
- 构建：Webpack5（`@tarojs/webpack5-runner`）
- 设计稿基准 750，样式用 `px` 书写，由 Taro 自动转 `rpx`

## 目录结构

```text
src/
├── app.ts / app.config.ts / app.scss
├── pages/
│   ├── index/      # 输入主题、发起任务、轮询进度
│   ├── quiz/       # 逐题作答、即时判分、解析
│   ├── report/     # 复盘报告、分享
│   └── profile/    # XP、历史记录
├── components/     # AiBadge / OptionItem / ProgressBar / EmptyState
├── services/
│   ├── quiz.ts     # 出题任务（Mock / 真实接口二选一）
│   ├── report.ts   # 报告生成与查询
│   ├── user.ts     # 用户资料与历史
│   ├── http.ts     # 统一请求层（token / 错误码 / 401）
│   └── mock/       # 本地题库与任务模拟
├── store/session.ts
├── types/          # 与后端契约一致的 snake_case 类型
└── utils/          # judge / storage / format / keys
```

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 微信小程序：编译并监听
npm run dev:weapp

# 3. H5 预览（可选，用于快速看 UI）
npm run build:h5   # 产物在 dist-h5/
```

微信开发者工具：导入项目 → 目录选择 **`dist`**（不是仓库根目录）→ AppID 可用测试号。
`dist/project.config.json` 由开发者工具首次导入时自动生成。

> 若安装后构建报 `@tarojs/binding` 找不到原生模块，说明 npm 的 install 脚本被安全策略拦截，执行
> `npm rebuild @tarojs/binding` 后重试。

## Mock 与真实后端切换

`config/index.ts`：

```ts
defineConstants: {
  USE_MOCK: 'true',                                  // 改成 'false' 即走真实接口
  API_BASE_URL: JSON.stringify('http://127.0.0.1:8000'),
}
```

- `USE_MOCK=true`：题库、任务推进、报告统计全部在本地完成，数据存 `Taro.setStorageSync`。
- `USE_MOCK=false`：调用方案设计文档第 9 章的接口，页面代码无需改动。
- 接口统一为 `{ code, message, data }`，`code=0` 为成功，`4010` 触发重新登录。

Mock 题库覆盖：RAG、微信小程序、HTTP 缓存、JavaScript；其他主题会生成"示例关卡"（学习方法类通用题），并在闯关页标注 `示例题库`。

## 关键实现说明

1. **判分在前端，统计以后端为准**：题库随答案一起下发，答题零延迟反馈；接后端后由 `/report/generate` 重新计算，忽略前端传来的对错。
2. **页面只传 `quizId`**：题库存 storage，避免路由参数过大；误退可恢复进度。
3. **报告数值不交给模型**：Mock 阶段已按此实现（正确率、知识点聚合、XP 都由代码计算），接后端后保持一致。
4. **AI 标识常驻**：首页、解析区、报告页均展示 `AiBadge`。

## 已知限制

- 分享海报（Canvas 2D）未实现，当前仅支持聊天卡片分享。
- 未接入微信登录，个人中心为本地数据；换设备不同步。
- 生成配图开关未在 UI 暴露（后端能力未接）。
- 报告页"分享给好友"在 H5 下不可用（小程序原生能力）。

## 下一步（对齐方案文档）

| 里程碑 | 内容 |
| --- | --- |
| M1 | FastAPI 出题接口（异步任务 + 轮询），把 `USE_MOCK` 切为 false |
| M3 | 报告接口联调、异常态与降级 |
| M4 | 静默登录、历史云端化、分享海报 |
