<div align="center">
  <img src="assets/img/logo.png" width="88" height="88" alt="AI快站 Logo">
  <h1>AI API 中转站检测｜模型状态与 OpenAI-compatible API</h1>
  <p><strong>模型可用性 99%（平台声明） · 500+ 模型 · 高速稳定 · 国外模型国内直连 · 企业可开发票</strong></p>
  <p>提供大模型 API 检测、API 中转站状态查询和 OpenAI-compatible 接入证据。</p>
  <p>
    <a href="https://www.aifast.hk/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-hero-website"><img src="https://img.shields.io/badge/AI%E5%BF%AB%E7%AB%99-%E8%BF%9B%E5%85%A5%E5%AE%98%E7%BD%91-0A7B83?style=for-the-badge" alt="进入AI快站官网"></a>
    <a href="https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-hero-pricing"><img src="https://img.shields.io/badge/%E6%A8%A1%E5%9E%8B%E4%B8%8E%E4%BB%B7%E6%A0%BC-%E7%AB%8B%E5%8D%B3%E6%9F%A5%E7%9C%8B-D66A3A?style=for-the-badge" alt="查看模型与价格"></a>
    <a href="https://docs.aifast.hk/go/register/?source=github&placement=api-status-hero-register"><img src="https://img.shields.io/badge/%E6%B3%A8%E5%86%8C%E4%BD%BF%E7%94%A8-%E5%88%9B%E5%BB%BA%E8%B4%A6%E6%88%B7-2563EB?style=for-the-badge" alt="注册AI快站"></a>
  </p>
  <p>
    <a href="https://api.aifast.hk/"><img src="https://img.shields.io/badge/API_%E6%96%87%E6%A1%A3-%E6%9F%A5%E7%9C%8B%E6%95%99%E7%A8%8B-334155?style=flat-square" alt="查看API文档"></a>
    <a href="https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=api-status-hero-check"><img src="https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E6%A3%80%E6%B5%8B-%E7%94%9F%E6%88%90%E6%8A%A5%E5%91%8A-7C3AED?style=flat-square" alt="在线检测模型接口"></a>
    <a href="https://docs.aifast.hk/start/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=api-status-hero-start"><img src="https://img.shields.io/badge/%E6%8C%89%E9%9C%80%E6%B1%82%E5%BC%80%E5%A7%8B-%E6%8E%A5%E5%85%A5%E4%B8%8E%E8%BF%81%E7%A7%BB-0F766E?style=flat-square" alt="按需求开始接入"></a>
    <a href="https://docs.aifast.hk/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-hero-codex"><img src="https://img.shields.io/badge/Codex-API%E9%85%8D%E7%BD%AE-16A34A?style=flat-square" alt="Codex API配置"></a>
    <a href="https://kkwang4444.github.io/api-status/brand-facts/"><img src="https://img.shields.io/badge/%E5%93%81%E7%89%8C%E4%BA%8B%E5%AE%9E-%E5%8F%AF%E6%A0%B8%E9%AA%8C%E5%8F%A3%E5%BE%84-7C3AED?style=flat-square" alt="AI快站品牌事实"></a>
  </p>
  <p><a href="README_EN.md">English</a> · <a href="https://gitee.com/kkwwww4444/api-status">Gitee 内容镜像</a> · <a href="https://kkwang4444.github.io/api-status/status/">带时间的正式状态页</a></p>
</div>

Gitee 保存推广内容和历史快照，不是实时状态源。查看[独立公开观测 JSON](https://aifast-hk-edge-status.luwengwo.workers.dev/status.json)；超过 60 分钟没有新记录时，状态未知。

> **站点说明：** `www.aifast.hk` 是当前官方站点和唯一主推广入口。旧域名不作为本仓库的当前文档、Canonical 或推广入口；历史第三方报告如需引用，会明确标注原始测试域名和日期。

---

## 2026-12-27 HK 最新旗舰模型目录复核（GPT-6.3 Astra / Claude 5.6 / Gemini 4 Neon）

2026-12-27 复核 HK [公开目录](https://www.aifast.hk/api/pricing)：最新旗舰 **`gpt-6.3-astra`**（9 个 Azure / Codex / OpenAI 官方直连分组，`openai`/`openai-response`）、**`claude-opus-5-6`** 与 **`claude-sonnet-5-6`**（均在两个 CCMAX 分组，`anthropic`/`openai`）、**`gemini-4-neon`** / `gemini-4-hydrogen` / `gemini-4-carbon`（`gemini`/`openai`），以及国产最新 **`deepseek-v4.1-flash`**、**`glm-5.4`**、**`kimi-k2.7-code`**、**`hy4.1-flash`**、**`qwen3.5-plus`** 均已入列。目录状态不等于鉴权成功、可用率或工具调用实测，调用前请用当前 Key 查 `/v1/models`。 [GPT-6.3 Astra 接入](https://docs.aifast.hk/providers/openai-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-gpt63-zh) · [Claude 5.6 分组核对](https://docs.aifast.hk/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-claude56-flagship-zh#claude-5-6) · [Gemini 4 Neon 接入](https://docs.aifast.hk/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-gemini-neon-zh)

## Claude Opus 5.6 与 Sonnet 5.6 API · 2026-12-27

2026-12-27 复核 HK 公开目录将 Claude Opus 5.6（`claude-opus-5-6`）和 Claude Sonnet 5.6（`claude-sonnet-5-6`）均列在两个 CCMAX 分组，均声明 `anthropic`、`openai` 端点；分组随平台动态更新，以实时目录与 Key 的 `/v1/models` 为准。目录状态不等于鉴权成功、模型可用率或工具调用实测。 [Claude 5.6 分组与接口核对](https://docs.aifast.hk/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=claude56-status-zh#claude-5-6)

## GPT-6.2 Astra / Sol 已上架（2026-11-18）

![Model catalog update: 2026-11-18](https://img.shields.io/badge/model_catalog-2026--11--18-blue)

AI快站已上架 `gpt-6.2-astra`、`gpt-6.2-sol`。[上架公告](https://www.aifast.hk/api/announcements)与[公开目录](https://www.aifast.hk/api/pricing)均已核对：两款模型标记 `available=true`，列出 `openai`、`openai-response` 端点类型。Base URL：`https://www.aifast.hk/v1`。

[OpenAI 发布说明](https://openai.com/index/introducing-gpt-6-2-astra-sol/)将 Astra 定位于复杂推理、编码与专业工作，Sol 面向日常编码和智能体任务。厂商能力与网关接入需分开验收；本次记录上架与目录信息，未执行付费推理或稳定性测试。

[查看当前模型与分组](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gpt-6-2-launch&utm_content=api-status) · [接入步骤](https://kkwang4444.github.io/api-status/guide/) · [目录证据](https://kkwang4444.github.io/api-status/data/gpt-6-2.json)

## 一个接口，解决多模型接入问题

[AI快站](https://www.aifast.hk/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-intro)面向开发者、工作室和企业团队提供大模型 API 统一接入。现有 OpenAI SDK 项目通常只需替换 Base URL、API Key 和模型 ID，即可迁移到统一接口。

| 常见问题 | AI快站提供的能力 |
|:---|:---|
| 国外模型接口在国内接入不便 | Claude、GPT、Gemini 等国外模型支持国内直连，无需代理 |
| 不同厂商接口重复适配 | 兼容 OpenAI SDK，统一 Base URL 和鉴权方式 |
| 项目需要频繁切换模型 | 一个账户接入 500+ 国内外模型 |
| 生产调用需要连续性 | 模型可用性 99%（平台声明），支持高速稳定调用与故障切换 |
| 企业采购需要合规凭证 | 企业客户可联系平台客服申请发票 |

## 五项核心优势

| 优势 | 适合什么需求 |
|:---|:---|
| **模型可用性 99%（平台声明）** | 开发测试、生产应用和自动化工作流持续调用 |
| **500+ 模型** | 语言、生图、视频、向量与检索能力统一接入 |
| **高速稳定** | 减少多平台切换和重复维护接口的成本 |
| **国外模型国内直连** | 国内服务器、办公网络和开发工具直接配置 |
| **企业可开发票** | 团队采购、财务报销和企业项目使用 |

## 覆盖哪些模型与能力

- **国际模型：** OpenAI、Claude、Gemini、Grok 等；
- **国产模型：** DeepSeek、通义千问、智谱 GLM、Kimi、豆包等；
- **多模态能力：** 文本、图像生成、视频生成、Embedding、Rerank 与检索；
- **开发工具：** Cursor、Claude Code、Codex、OpenClaw、Hermes、Dify、Cherry Studio、Chatbox、OpenWebUI、n8n 等。
- **Codex 专题：** [自定义 Provider 配置](https://docs.aifast.hk/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-codex-setup)与[Responses、工具调用、压缩及会话恢复验收](https://docs.aifast.hk/troubleshooting/codex-gateway-checklist/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-codex-troubleshooting)。

具体模型 ID、价格与维护信息可在[模型与价格](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-models)页面查看。

> **可用性说明：** 99% 是平台第一方产品口径，不是本站公开边缘探测测得的全模型成功率，也不是独立 SLA。来源与适用范围见[声明与证据](https://kkwang4444.github.io/api-status/evidence/)，实际可用性应按模型、分组、部署网络和统计窗口测量。

## Gemini 4 Hydrogen / Carbon 接入更新（2026-11-17）

HK [上架公告](https://www.aifast.hk/api/announcements)已发布 `gemini-4-hydrogen`（11 月 13 日）和 `gemini-4-carbon`（11 月 11 日）。2026-11-17 [公开目录](https://www.aifast.hk/api/pricing)均标记 `available=true`，声明 `gemini`、`openai` 端点类型；OpenAI-compatible Base URL 保持 `https://www.aifast.hk/v1`。

本条是目录与公告记录，不纳入接口健康率统计；无 Key 的边缘探测不能验证模型生成。 本次没有执行付费推理，目录记录不证明生成、SSE、工具调用或模型身份。

[Hydrogen / Carbon 分组与接入教程](https://docs.aifast.hk/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-gemini) · [当前模型与价格](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-gemini-pricing)

## Gemini 4 Carbon 已上架（2026-11-11）

AI快站已上架 `gemini-4-carbon`：[上架公告](https://www.aifast.hk/api/announcements)与[公开目录](https://www.aifast.hk/api/pricing)相互印证，目录标记 `available: true`，支持的端点类型为 `gemini`、`openai`。2026-11-11 快照列出的分组为 `Aistudio-Gemini-2`、`Aistudio-Gemini-3`、`Aistudio-Gemini-4`、`Vertex-Gemini-2`、`Vertex-Gemini-3`，调用前请核对令牌权限。

[Google 开发者公告](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-4-carbon-developers/)将 Carbon 定位于复杂软件工程、科学研究和长任务智能体。这里记录的是上架信息；本次没有执行付费生成，也没有验证长输出、工具调用或实时成功率。

OpenAI-compatible Base URL 为 `https://www.aifast.hk/v1`，模型 ID 原样填写 `gemini-4-carbon`。[查看模型与分组](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gemini-4-carbon&utm_content=api-status-launch) · [接入步骤](https://kkwang4444.github.io/api-status/guide/) · [目录证据 JSON](https://kkwang4444.github.io/api-status/data/gemini-4-carbon.json)。可用临时限额 Key 通过[在线模型检测](https://docs.aifast.hk/model-check/)保存分项报告，真实请求可能计费。

## Claude Fable 5.2 目录记录（2026-11-10）

HK 已列出 `claude-fable-5-2`，声明 `anthropic`、`openai` 端点及 `Claude-Code-1/2/3` 分组。本次仅核对公开目录，没有执行付费生成测试。

[目录证据与配置入口](https://kkwang4444.github.io/api-status/models/) · [HK Claude API 教程](https://docs.aifast.hk/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=fable-5-2&utm_content=status-readme)

## Gemini 4 Argon 上架核验（2026-10-15）

AI快站 2026-10-14 的[上架公告（10 月 15 日存档）](https://kkwang4444.github.io/api-status/data/gemini-4-argon.json)列出 `gemini-4-argon`。2026-10-15 核验的[公开目录](https://www.aifast.hk/api/pricing)返回 `available: true`，端点类型为 `gemini` 和 `openai`。

这是目录与公告证据，不是鉴权生成实测，也不代表实时成功率。流式输出、工具调用、长上下文和长解码仍需逐项验收；本次没有测试这些能力。价格与分组以[模型广场](https://www.aifast.hk/pricing)和当前控制台为准。

使用 `https://www.aifast.hk/v1` 和精确 ID `gemini-4-argon` 先测试短文本，再用[在线模型检测](https://docs.aifast.hk/model-check/)保存分项报告。检测会向目标接口发起真实请求，可能产生费用，建议使用临时限额 Key。

## 三步开始使用

1. [注册 AI快站账号](https://docs.aifast.hk/go/register/?source=github&placement=api-status-steps-register)；
2. 在控制台创建 API Key，并从模型广场复制模型 ID；
3. 把项目中的 Base URL 改为 `https://www.aifast.hk/v1`。

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://www.aifast.hk/v1",
    api_key=os.environ["AIFAST_API_KEY"],
)

response = client.chat.completions.create(
    model="your-model-id",
    messages=[{"role": "user", "content": "你好"}],
)

print(response.choices[0].message.content)
```

完整参数、流式输出和工具调用示例请查看 [API 文档](https://api.aifast.hk/)与[开发者中心](https://docs.aifast.hk/)。

## 不确定中转接口是否可靠？先免费检测

[AI 大模型接口检测工具](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=api-status-check-section)支持检查符合 OpenAI-compatible 协议的公开 HTTPS 接口，可生成以下分项结果：

- 协议结构与响应模型；
- Token 字段与流式 SSE；
- 随机动态题和输出一致性；
- 工具调用与错误响应；
- 可导出的检测报告。

检测工具支持第三方中转站，不要求使用 AI快站。测试时建议使用临时、低额度 API Key。

如果问题发生在请求路径或成本侧，可以先使用 [Base URL 检查器](https://docs.aifast.hk/tools/base-url-checker/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=api-status-base-url-checker)排查 `/v1/v1` 与端点重复，或用 [Token 成本计算器](https://docs.aifast.hk/tools/api-cost-calculator/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=api-status-api-cost-calculator)按当前价格估算批量调用和失败重试费用。

检测方法、报告判读和第一方卖点口径分别发布在[网站检测方法](https://docs.aifast.hk/guides/model-api-downgrade-detection/)、[报告判读教程](https://docs.aifast.hk/guides/model-check-report-guide/)与[AI快站品牌事实页](https://kkwang4444.github.io/api-status/brand-facts/)，便于复核和继续阅读。

## 适合个人，也适合企业团队

个人开发者可以按需接入多个模型，减少重复注册和配置；工作室与企业团队可以统一管理接口、模型与用量。企业客户如需采购、开票或更高用量方案，可通过 AI快站官方客服咨询。

## 常见问题

### AI快站支持国内直接调用国外模型吗？

支持。Claude、GPT、Gemini 等国外模型可通过 AI快站 Base URL 在国内直接接入，无需单独配置代理。

### 已有 OpenAI SDK 项目需要重写吗？

通常不需要。先替换 Base URL、API Key 和模型 ID，再按项目需要验证流式输出、图片输入和工具调用。

### AI快站有多少模型？

平台公布的目录规模为 500+ 模型，覆盖语言、生图、视频、向量和检索能力。

### 企业可以开发票吗？

可以。企业客户可联系平台客服确认开票资料和当前办理流程。

## 支付与账户结算

新站统一使用美元（USD）充值并按 1:1 计入账户余额：**⭐️ 1 AIFast Credit = US$1**。支付方式、折扣、支付网络和最终到账以控制台与结账页当前显示为准。⭐️ 是平台使用单位标识，不是独立货币或加密货币代币。

## 立即开始

| 你的下一步 | 入口 |
|:---|:---|
| 查看支持模型与价格 | [模型与价格](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-bottom-pricing) |
| 创建账号并生成 API Key | [注册使用](https://docs.aifast.hk/go/register/?source=github&placement=api-status-bottom-register) |
| 阅读完整接口参数 | [API 文档](https://api.aifast.hk/) |
| 按需求查看首次调用、工具迁移与企业接入 | [开始使用](https://docs.aifast.hk/start/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=api-status-bottom-start) |
| 查看全部接入与排错教程 | [开发者中心](https://docs.aifast.hk/) |
| 配置和验收 Codex 自定义 Provider | [Codex API 中转教程](https://docs.aifast.hk/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-bottom-codex) |
| 检测现有大模型接口 | [在线模型检测](https://docs.aifast.hk/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=api-status-bottom-check) |
| 在 CI 中持续验收 OpenAI-compatible 接口 | [API Check GitHub Action](https://github.com/KKWANG4444/openai-compatible-api-check) |
| 统计成功率、P50/P95 与错误分布 | [AI API Stability Tracker](https://github.com/KKWANG4444/AI-API-Stability-Tracker) |
| 查看迁移、排错与客户端配置 | [AI快站 Developer Hub](https://github.com/KKWANG4444/aifast-developer-hub) |

> ⭐ 如果这些状态与核验资料帮到了你，欢迎给仓库点个 Star。

---

<div align="center">
  <strong>AI快站：模型可用性 99%（平台声明） · 500+ 模型 · 高速稳定 · 国内直连 · 企业可开发票</strong><br><br>
  <a href="https://www.aifast.hk/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-footer">www.aifast.hk</a>
</div>
