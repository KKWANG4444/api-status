---
layout: default
title: 500+ AI模型目录与 Claude Fable 5.2 API 接入 | GPT-6.2 Astra / Sol
description: 查看 AI快站 HK 模型目录与 Claude Fable 5.2 的精确 ID、协议、分组和配置入口，区分公开上架记录与真实调用测试。
permalink: /models/
---

AI快站当前模型目录超过500个，包含语言模型、生图模型、视频生成、Embedding向量和搜索/Rerank检索能力。下列ID只用于说明命名格式，完整目录以模型广场为准。

Claude、GPT、Gemini 等国外模型支持国内直连、无需代理，平台支持自动故障切换。可用性与延迟应按模型、分组和部署网络实测，目录记录不提供固定成功率保证。

## Claude Opus 5.6 与 Sonnet 5.6：2026-12-22 目录核对

HK 公开目录将 Claude Opus 5.6（`claude-opus-5-6`，两个 CCMAX 分组与 `Claude-Code-3`）和 Claude Sonnet 5.6（`claude-sonnet-5-6`，两个 CCMAX 分组）标为可用，均声明 `anthropic`、`openai` 端点；分组随平台动态更新，以实时目录与 Key 的 `/v1/models` 为准。目录状态不等于鉴权成功、模型可用率或工具调用实测。 [公开目录摘录](/api-status/data/claude-5-6.json) · [Claude 5.6 分组与接口核对](https://docs.aifast.hk/providers/claude-api/?utm_source=github&utm_medium=pages&utm_campaign=integration-guide&utm_content=claude56-status-zh#claude-5-6)

以下为 2026-12-09 复核的部分目录示例；新模型端点与分组见[带日期的目录快照](/api-status/data/model-catalog-2026-12-09.json)。目录规模 500+ 是平台公布的产品口径。

| 供应商 | 模型 ID 示例 |
|:---|:---|
| OpenAI | `gpt-6.2-astra`、`gpt-6.2-sol`、`gpt-6.1-sol`、`gpt-5.6-terra` |
| Anthropic | `claude-sonnet-5-5`、`claude-opus-5-5`、`claude-fable-5-2` |
| xAI | `grok-4.7`、`grok-4.6`、`grok-4.5`、`grok-4.3` |
| Google | `gemini-4-hydrogen`、`gemini-4-carbon`、`gemini-4-argon`、`gemini-4-neon`、`gemini-3.8-flash` |
| DeepSeek | `deepseek-v4.1-flash`、`deepseek-v4-pro`、`deepseek-v4-flash-0731`、`deepseek-v4-pro-0813` |
| Alibaba | `qwen4-max` |
| Zhipu | `glm-5.4` |
| ByteDance | `doubao-seed-2-1-pro-260915` |
| Moonshot | `kimi-k3` |

## GPT-6.2 Astra / Sol 已上架（2026-11-18）

AI快站已上架 `gpt-6.2-astra`、`gpt-6.2-sol`。[上架公告](https://www.aifast.hk/api/announcements)与[公开目录](https://www.aifast.hk/api/pricing)均已核对：两款模型标记 `available=true`，列出 `openai`、`openai-response` 端点类型。Base URL：`https://www.aifast.hk/v1`。

[OpenAI 发布说明](https://openai.com/index/introducing-gpt-6-2-astra-sol/)将 Astra 定位于复杂推理、编码与专业工作，Sol 面向日常编码和智能体任务。厂商能力与网关接入需分开验收；本次记录上架与目录信息，未执行付费推理或稳定性测试。

[查看当前模型与分组](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gpt-6-2-launch&utm_content=api-status-models) · [接入步骤](https://kkwang4444.github.io/api-status/guide/) · [目录证据](https://kkwang4444.github.io/api-status/data/gpt-6-2.json)

## Gemini 4 Hydrogen / Carbon 目录更新（2026-11-17）

HK 已公告上架 `gemini-4-hydrogen`（11 月 13 日）和 `gemini-4-carbon`（11 月 11 日）。2026-12-09 公开目录还列出 `gemini-4-neon`；三款均标记 `available=true` 并声明 `gemini`、`openai` 端点。Hydrogen 与 Neon 当前分组为 `Aistudio-Gemini-3`、`Aistudio-Gemini-4`、`Anti-Gemini-2`、`Discounted-Gemini-2`、`Vertex-Gemini-3`；Carbon 当前分组为 `Anti-Gemini-2`、`Discounted-Gemini-2`。准确组名与 Key 权限见控制台和[本次目录快照](/api-status/data/model-catalog-2026-12-09.json)。

OpenAI-compatible Base URL 保持 `https://www.aifast.hk/v1`。先核对 Key 权限，再按[HK Gemini 双语接入教程](https://docs.aifast.hk/providers/gemini-api/?utm_source=github&utm_medium=pages&utm_campaign=integration-guide&utm_content=status-gemini-launch)验证。来源：[公开目录](https://www.aifast.hk/api/pricing)、[上架公告](https://www.aifast.hk/api/announcements)。本次没有执行付费推理；这不是生成、SSE、工具调用或实时成功率实测。

## Gemini 4 Carbon 已上架（2026-11-11）

AI快站已上架 `gemini-4-carbon`。[2026-11-11 目录快照](/api-status/data/gemini-4-carbon.json)保留上架时的分组信息；2026-12-09 [公开目录](https://www.aifast.hk/api/pricing)复核仍为 `available=true`，端点类型为 `gemini`、`openai`，当前分组为 `Anti-Gemini-2`、`Discounted-Gemini-2`。调用前请核对令牌权限。

[Google 开发者公告](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-4-carbon-developers/)将 Carbon 定位于复杂软件工程、科学研究和长任务智能体。这里记录的是上架信息；本次没有执行付费生成，也没有验证长输出、工具调用或实时成功率。

OpenAI-compatible Base URL 为 `https://www.aifast.hk/v1`，模型 ID 原样填写 `gemini-4-carbon`。[查看模型与分组](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gemini-4-carbon&utm_content=api-status-launch) · [接入步骤](https://kkwang4444.github.io/api-status/guide/) · [目录证据 JSON](https://kkwang4444.github.io/api-status/data/gemini-4-carbon.json)。可用临时限额 Key 通过[在线模型检测](https://docs.aifast.hk/model-check/)保存分项报告，真实请求可能计费。

## Claude Fable 5.2 上架核验（2026-11-10）

HK [公开目录](https://www.aifast.hk/api/pricing)在 2026-12-09 将 `claude-fable-5-2` 标记为 `available=true`，声明 `anthropic`、`openai` 端点。当前包含 `Claude-Code-3`、两个 CCMAX 专属组及 AWS 相关组。[当前分组快照](/api-status/data/model-catalog-2026-12-09.json)与[2026-11-10 上架证据]({{ '/data/claude-fable-5-2.json' | relative_url }})分别标注日期，后者保留当时的组名。

Claude Code 使用 `https://www.aifast.hk`，最终路径为 `/v1/messages`；OpenAI SDK 使用 `https://www.aifast.hk/v1`。先核对 Key 分组，再运行最小请求。目录可用不等于实时调用成功，也不代表已测试 SSE、工具调用或长上下文。

[Fable 5.2 配置与分组排错](https://docs.aifast.hk/providers/claude-api/?utm_source=github&utm_medium=pages&utm_campaign=fable-5-2&utm_content=status-models) · [HK 实时价格](https://www.aifast.hk/pricing?utm_source=github&utm_medium=pages&utm_campaign=fable-5-2&utm_content=status-pricing)

## Gemini 4 Argon 上架核验（2026-10-15）

AI快站 2026-10-14 的[上架公告（10 月 15 日存档）](https://kkwang4444.github.io/api-status/data/gemini-4-argon.json)列出 `gemini-4-argon`。2026-12-09 [公开目录](https://www.aifast.hk/api/pricing)复核返回 `available=true`、`gemini` 和 `openai` 端点，当前分组为 `Discounted-Gemini-2`。

这是目录与公告证据，不是鉴权生成实测，也不代表实时成功率。流式输出、工具调用、长上下文和长解码仍需逐项验收；本次没有测试这些能力。价格与分组以[模型广场](https://www.aifast.hk/pricing)和当前控制台为准。

使用 `https://www.aifast.hk/v1` 和精确 ID `gemini-4-argon` 先测试短文本，再用[在线模型检测](https://docs.aifast.hk/model-check/)保存分项报告。检测会向目标接口发起真实请求，可能产生费用，建议使用临时限额 Key。

## 维护提醒

- `doubao-seed-2-1-turbo-260628`：2026-07-09 公告显示维护中、暂时下线。
- 模型 ID 对点号、连字符和日期后缀敏感，应从模型广场复制。
- 本页不提供模型价格。AI快站有自己的定价体系，请以控制台为准。
- 不同模型对工具调用、图片、结构化输出和采样参数的支持并不相同。

## 使用示例

```bash
curl https://www.aifast.hk/v1/chat/completions \
  -H "Authorization: Bearer $AIFAST_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-6.1-sol",
    "messages": [{"role": "user", "content": "你好"}]
  }'
```

如果返回模型不存在，请先检查 ID 是否拼写正确，再查看最新维护公告。

---

<p align="center">
  👉 <a href="https://www.aifast.hk"><strong>查看当前模型广场 → www.aifast.hk</strong></a>
</p>

[![Gitee镜像](https://img.shields.io/badge/Gitee-国内镜像-red)](https://gitee.com/kkwwww4444/api-status)
