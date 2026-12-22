---
layout: default
title: AI API 中转站检测、模型状态与 OpenAI-compatible API | Gemini 4 Carbon | GPT-6.2 Astra / Sol
description: 查询 AI快站 API 边缘探测时间与结果，区分 GPT、Claude、DeepSeek 模型调用故障和网关可达性；提供 OpenAI-compatible 接口检测、401/429/502 排错及 HK 接入教程。
permalink: /
hero_title: AI API 中转站检测与模型状态：OpenAI-compatible API 核验
keywords: AI API中转站,API中转站检测,大模型API检测,AI API状态,AI模型状态,OpenAI Compatible API检测,API接口检测,模型可用性,模型维护状态,API证据,Claude API检测,GPT API检测,Gemini API检测,DeepSeek API检测,Gemini 4 Carbon,gemini-4-carbon,GPT-6.2 Astra,GPT-6.2 Sol,gpt-6.2-astra,gpt-6.2-sol
---

本站由 AI快站维护，聚焦 **AI API 中转站检测、大模型 API 检测、模型状态查询与 OpenAI-compatible API 核验**。查询 GPT、Claude 或 DeepSeek API 状态时，先区分网关能否响应、具体模型能否完成请求，以及流式和工具调用是否兼容；三者不能互相替代。

## Claude Opus 5.6 与 Sonnet 5.6：2026-12-22 目录核对

HK 公开目录将 Claude Opus 5.6（`claude-opus-5-6`，两个 CCMAX 分组与 `Claude-Code-3`）和 Claude Sonnet 5.6（`claude-sonnet-5-6`，两个 CCMAX 分组）标为可用，均声明 `anthropic`、`openai` 端点；分组随平台动态更新，以实时目录与 Key 的 `/v1/models` 为准。目录状态不等于鉴权成功、模型可用率或工具调用实测。 [公开目录摘录](/api-status/data/claude-5-6.json) · [Claude 5.6 分组与接口核对](https://docs.aifast.hk/providers/claude-api/?utm_source=github&utm_medium=pages&utm_campaign=integration-guide&utm_content=claude56-status-zh#claude-5-6)

## GPT-6.2 Astra / Sol 已上架（2026-11-18）

AI快站已上架 `gpt-6.2-astra`、`gpt-6.2-sol`。[上架公告](https://www.aifast.hk/api/announcements)与[公开目录](https://www.aifast.hk/api/pricing)均已核对：两款模型标记 `available=true`，列出 `openai`、`openai-response` 端点类型。Base URL：`https://www.aifast.hk/v1`。

[OpenAI 发布说明](https://openai.com/index/introducing-gpt-6-2-astra-sol/)将 Astra 定位于复杂推理、编码与专业工作，Sol 面向日常编码和智能体任务。厂商能力与网关接入需分开验收；本次记录上架与目录信息，未执行付费推理或稳定性测试。

[查看当前模型与分组](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gpt-6-2-launch&utm_content=api-status-index) · [接入步骤](https://kkwang4444.github.io/api-status/guide/) · [目录证据](https://kkwang4444.github.io/api-status/data/gpt-6-2.json)

## 最近一次公开探测

{% include edge-observation.html %}

**GitHub 独立存档：**

{% if site.data.status.checked_at %}
**记录时间（UTC）：{{ site.data.status.checked_at }}**。当次公开边缘探测结果：**{% if site.data.status.overall %}预期响应通过{% else %}存在异常，需查看分项{% endif %}**。
{% else %}
当前尚无公开探测记录，不能判断接口状态。
{% endif %}

此记录只检查 HK 官网、API 文档和无 Key 的模型列表入口；不是 GPT、Claude、DeepSeek 的逐模型实时状态，也不证明模型生成成功。请先核对时间，再查看[探测明细与方法](/api-status/status/)或[原始 JSON](/api-status/data/status.json)。记录未更新时，不能把旧结果当成当前状态。

<p data-status-checked-at="{{ site.data.status.checked_at | escape }}" data-freshness="unknown" role="status">时效未核验；记录超过 60 分钟后应视为过期，不能据此判断当前状态。</p>
<script type="module" src="{{ '/assets/js/status-freshness.mjs' | relative_url }}"></script>

| 你要确认的问题 | 推荐检查 |
|:---|:---|
| GPT / DeepSeek API 是否故障 | [按网络、401、429、5xx 分层排错](/api-status/openai-api-status-check/)，再用自己的模型 ID 验证真实请求 |
| 中转站是否降智或存在协议差异 | [查看模型检测方法](/api-status/model-check/)，核对分项证据与误判边界 |
| Cursor 自定义 API 无法使用 | [HK Cursor 配置与排错](https://docs.aifast.hk/tools/cursor/?utm_source=github&utm_medium=pages&utm_campaign=integration-guide&utm_content=status-home-cursor) |
| Base URL 是否多拼了 /v1 | [本地地址检查器](https://kkwang4444.github.io/aifast-developer-hub/tools/base-url-checker/)，只检查路径，不发送 Key |

## AI快站接入入口

<div class="decision-band">
  <div><strong>查看模型目录，验证自己的接入场景</strong><p>平台公布 500+ 模型目录及 99% 模型可用性口径；这些是第一方服务说明，不是本站公开探测测出的全模型成功率。具体模型、费用与服务条款以当前控制台为准。</p></div>
  <div class="decision-actions"><a class="button button-primary" href="https://docs.aifast.hk/start/?utm_source=github&amp;utm_medium=pages&amp;utm_campaign=developer_acquisition&amp;utm_content=home-band-start">按需求开始</a><a class="button button-secondary" href="https://www.aifast.hk/pricing?utm_source=github&amp;utm_medium=pages&amp;utm_campaign=integration-guide&amp;utm_content=home-band-pricing">模型与价格</a><a class="button button-secondary" href="https://www.aifast.hk/register?channel=c_zfxp7cp4&amp;utm_source=github&amp;utm_medium=pages&amp;utm_campaign=developer_acquisition&amp;utm_content=api-status-home-band-register">注册使用</a></div>
</div>

## 按问题进入开发者矩阵

<div class="matrix-grid">
  <a class="matrix-card" href="/api-status/model-check/"><small>检测</small><strong>中转站模型与协议检测</strong><span>核对响应模型、Token、随机动态题、SSE和工具调用，辅助排查降智、套壳或兼容层问题。</span><em>查看检测方法 →</em></a>
  <a class="matrix-card" href="https://docs.aifast.hk/model-check/?utm_source=github&amp;utm_medium=pages&amp;utm_campaign=model-check&amp;utm_content=home-matrix-online"><small>在线工具</small><strong>浏览器生成分项检测结果</strong><span>无需下载程序，直接检查模型声明、Token、随机nonce、SSE与工具调用。</span><em>立即在线检测 →</em></a>
  <a class="matrix-card" href="/api-status/openai-compatible/"><small>排错</small><strong>OpenAI-compatible 迁移</strong><span>逐项处理401、model not found、429、5xx、流式输出和工具调用差异。</span><em>查看迁移指南 →</em></a>
  <a class="matrix-card" href="/api-status/openai-api-status-check/"><small>状态检查</small><strong>5分钟定位API故障</strong><span>用可复制的curl命令区分DNS/TLS、401、404、429、5xx和客户端超时。</span><em>开始状态检查 →</em></a>
  <a class="matrix-card" href="/api-status/status/"><small>公开状态</small><strong>官网与接口边缘状态</strong><span>查看官网、API文档和模型入口的公开可达性探测，带检查时间和方法边界。</span><em>查看当前状态 →</em></a>
  <a class="matrix-card" href="/api-status/guide/"><small>配置</small><strong>Cursor、Dify 与 Claude Code</strong><span>按工具填写Base URL、API Key和模型ID，再从最小文本请求逐步增加能力。</span><em>查看工具教程 →</em></a>
</div>

> **国内怎么直连 Claude、GPT、Gemini API？** 使用 OpenAI-compatible 客户端时，把 Base URL 改为 `https://www.aifast.hk/v1`，再从控制台复制当前模型 ID。先跑一条短文本请求，确认鉴权和响应结构后，再测试流式输出、工具调用与图片能力。

本页记录模型广场的上架与维护信息。具体模型 ID、维护状态和费用以最新公告与控制台为准。

---

## Gemini 4 Hydrogen / Carbon 目录更新（2026-11-17）

HK 已公告上架 `gemini-4-hydrogen`（11 月 13 日）和 `gemini-4-carbon`（11 月 11 日）。[2026-12-09 分组快照](/api-status/data/model-catalog-2026-12-09.json)将两者标记 `available=true`，并列出 `gemini` 和 `openai` 端点。Carbon 列出 `Anti-Gemini-2` 和 `Discounted-Gemini-2`；Hydrogen 另列 Aistudio 和 Vertex 分组。

OpenAI-compatible Base URL 保持 `https://www.aifast.hk/v1`。先核对 Key 权限，再按[HK Gemini 双语接入教程](https://docs.aifast.hk/providers/gemini-api/?utm_source=github&utm_medium=pages&utm_campaign=integration-guide&utm_content=status-gemini-launch)验证。来源：[公开目录](https://www.aifast.hk/api/pricing)、[上架公告](https://www.aifast.hk/api/announcements)。本次没有执行付费推理；这不是生成、SSE、工具调用或实时成功率实测。

## Gemini 4 Carbon 已上架（2026-11-11）

AI快站已上架 `gemini-4-carbon`：[上架公告](https://www.aifast.hk/api/announcements)与[公开目录](https://www.aifast.hk/api/pricing)相互印证，目录标记 `available: true`，支持的端点类型为 `gemini`、`openai`。2026-11-11 快照列出的分组为 `Aistudio-Gemini-2`、`Aistudio-Gemini-3`、`Aistudio-Gemini-4`、`Vertex-Gemini-2`、`Vertex-Gemini-3`，调用前请核对令牌权限。

[Google 开发者公告](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-4-carbon-developers/)将 Carbon 定位于复杂软件工程、科学研究和长任务智能体。这里记录的是上架信息；本次没有执行付费生成，也没有验证长输出、工具调用或实时成功率。

OpenAI-compatible Base URL 为 `https://www.aifast.hk/v1`，模型 ID 原样填写 `gemini-4-carbon`。[查看模型与分组](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gemini-4-carbon&utm_content=api-status-launch) · [接入步骤](https://kkwang4444.github.io/api-status/guide/) · [目录证据 JSON](https://kkwang4444.github.io/api-status/data/gemini-4-carbon.json)。可用临时限额 Key 通过[在线模型检测](https://docs.aifast.hk/model-check/)保存分项报告，真实请求可能计费。

## Claude Fable 5.2 接入与目录记录（2026-11-10）

2026-12-09 HK [公开目录](https://www.aifast.hk/api/pricing)列出 `claude-fable-5-2`，声明 `anthropic` 和 `openai` 端点。分组包括 `Claude-Code-3`、两个 CCMAX 组和 AWS 相关组；详见[分组全名快照](/api-status/data/model-catalog-2026-12-09.json)。Claude Code 使用 `https://www.aifast.hk`，OpenAI SDK 使用 `https://www.aifast.hk/v1`。

查看[模型目录与核验范围](/api-status/models/)、[最小请求与分组排错](https://github.com/KKWANG4444/ai-api-proxy-china-guide/blob/main/claude-fable-5-2-guide.md)及[带时间的目录证据](/api-status/data/claude-fable-5-2.json)。本次仅核对公开目录，未执行付费生成、SSE 或工具调用测试，不代表实时成功率或每个账号都可调用。

## Gemini 4 Argon 上架核验（2026-10-15）

AI快站 2026-10-14 的[上架公告（10 月 15 日存档）](https://kkwang4444.github.io/api-status/data/gemini-4-argon.json)列出 `gemini-4-argon`。2026-10-15 核验的[公开目录](https://www.aifast.hk/api/pricing)返回 `available: true`，端点类型为 `gemini` 和 `openai`。

这是目录与公告证据，不是鉴权生成实测，也不代表实时成功率。流式输出、工具调用、长上下文和长解码仍需逐项验收；本次没有测试这些能力。价格与分组以[模型广场](https://www.aifast.hk/pricing)和当前控制台为准。

使用 `https://www.aifast.hk/v1` 和精确 ID `gemini-4-argon` 先测试短文本，再用[在线模型检测](https://docs.aifast.hk/model-check/)保存分项报告。检测会向目标接口发起真实请求，可能产生费用，建议使用临时限额 Key。

## 模型目录与维护提示（其他示例核验于 2026-09-30）

| 模型 | 模型广场状态 | 说明 |
|:---|:---:|:---|
| OpenAI | ✅ 公开配置可见 | 示例：`gpt-6.2-astra`、`gpt-6.2-sol`（2026-11-18 核验）、`gpt-6.1-sol`、`gpt-6-sol`、`gpt-6-luna`、`gpt-6-astra`、`gpt-5.6-sol` |
| Anthropic | ✅ 公开配置可见 | 示例：`claude-sonnet-5-5`、`claude-opus-5-5`、`claude-sonnet-5`、`claude-opus-4-8` |
| xAI | ✅ 公开配置可见 | 示例：`grok-4.6`、`grok-4.5`、`grok-4.3` |
| Google | ✅ 公开配置可见 | 示例：`gemini-4-carbon`（2026-11-11 已上架）、`gemini-4-argon`（2026-10-15 目录已列出）、`gemini-3.7-flash`、`gemini-3.5-flash` |
| DeepSeek | ✅ 公开配置可见 | 示例：`deepseek-v4-pro`、`deepseek-v4-flash` |
| 阿里通义 / 智谱 | ✅ 公开配置可见 | 示例：`qwen3.8-flash`、`glm-5.3`、`glm-5.3-flash` |
| Kimi / 豆包 | ✅ 公开配置可见 | 示例：`kimi-k3`、`doubao-seed-2-1-pro-260628` |

2026-09-29 与 2026-09-30 的最新公告显示，`claude-sonnet-5-5` 和 `gpt-6.1-sol` 已上架。模型目录、维护状态和可用分组会变化，正式接入前请以模型广场、最新公告和真实鉴权请求为准。AI快站平台模型可用性为 99%，并通过自动故障切换提升调用稳定性；该数值属于平台公开口径，不等同于独立监测结果或 SLA。

---

## OpenAI 兼容接入

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://www.aifast.hk/v1",
    api_key=os.environ["AIFAST_API_KEY"]
)

response = client.chat.completions.create(
    model="gpt-6.1-sol",
    messages=[{"role": "user", "content": "你好"}],
    timeout=60,
)
print(response.choices[0].message.content)
```

模型能力、工具调用、图片输入和响应格式可能不同。先验证单个文本请求，再逐步加入流式输出、工具和回退路由。

---

## 快速导航

| 页面 | 说明 |
|:---|:---|
| [AI快站服务说明](/api-status/aifast) | 平台能力、适用场景、接入步骤、核验边界和官方入口 |
| [模型目录](/api-status/models) | 供应商与模型 ID 参考；状态以模型广场和公告为准 |
| [国内直连接入](/api-status/china-access) | Claude、GPT、Gemini API 国内调用步骤与边界 |
| [OpenAI-compatible迁移](/api-status/openai-compatible) | Python、Node.js、cURL迁移和401/429/5xx排错 |
| [OpenAI API状态检查](/api-status/openai-api-status-check) | 用curl区分网络、鉴权、路径、限流、上游故障和客户端超时 |
| [公开API状态](/api-status/status) | 官网、API文档和模型入口的公共边缘可达性与检查方法 |
| [模型中转站检测](/api-status/model-check) | 模型声明、Token、动态题、SSE与工具调用报告判读 |
| [声明与证据索引](/api-status/evidence) | 500+、五类能力、维护状态与核验入口 |
| [开发者接入指南](/api-status/guide) | Cursor、Dify、OpenWebUI 等工具配置 |
| [常见问题](/api-status/faq) | 401、429、模型不存在等问题排查 |
| [方案对比](/api-status/compare) | 使用可验证维度选择接入方案 |
| [GitHub 技术中心](https://github.com/KKWANG4444/aifast-developer-hub) | 检测、迁移、排错与客户端配置的仓库级总入口 |

---

<p align="center">
  <em>由 <a href="https://www.aifast.hk">www.aifast.hk</a> 维护。模型、账户与当前公告请以官网页面为准。</em>
</p>

[![Gitee镜像](https://img.shields.io/badge/Gitee-国内镜像-red)](https://gitee.com/kkwwww4444/api-status)
