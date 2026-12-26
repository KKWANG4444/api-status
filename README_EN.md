---
layout: default
title: AIFast API Status, Model Checks and OpenAI-compatible API
description: AIFast API status, model checks and OpenAI-compatible integration guidance for developers using Claude, GPT, Gemini, DeepSeek, Qwen, GLM, Kimi and Doubao.
permalink: /README_EN.html
lang: en
keywords: AIFast API status, OpenAI-compatible API, AI API gateway check, Claude API, GPT API, Gemini API, DeepSeek API, Qwen API, GLM API, Kimi API, Doubao API
---

<div align="center">
  <img src="assets/img/logo.png" width="88" height="88" alt="AIFast logo">
  <h1>AIFast | One API for global and Chinese AI models</h1>
  <p><strong>99% model availability (operator claim) · 500+ models · fast and stable · direct mainland China access · business invoices</strong></p>

<p>The 99% figure is an operator claim, not a measured result from this repository or an independent SLA. Check availability for the selected model, group, network and observation window. Source and scope: https://docs.aifast.hk/en/reference/platform-facts/</p>
  <p>
    <a href="https://www.aifast.hk/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-hero-website-en"><img src="https://img.shields.io/badge/AIFast-Website-0A7B83?style=for-the-badge" alt="AIFast website"></a>
    <a href="https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-hero-pricing-en"><img src="https://img.shields.io/badge/Models-Pricing-D66A3A?style=for-the-badge" alt="Models and pricing"></a>
    <a href="https://docs.aifast.hk/en/payment/?utm_source=github&utm_medium=repository&utm_campaign=international-payment&utm_content=api-status-hero-payment-en"><img src="https://img.shields.io/badge/Payment-Account_Setup-2563EB?style=for-the-badge" alt="Review payment and create an AIFast account"></a>
  </p>
  <p><a href="README.md">中文</a> · <a href="https://api.aifast.hk/">API docs</a> · <a href="https://docs.aifast.hk/en/start/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=api-status-hero-start-en">Start by task</a> · <a href="https://docs.aifast.hk/en/model-check/">Online model check</a> · <a href="https://docs.aifast.hk/en/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-hero-codex-en">Codex API setup</a></p>
</div>

The Gitee content mirror is not a live status feed. See the [dated status page](https://kkwang4444.github.io/api-status/status/) or the [independent observation JSON](https://aifast-hk-edge-status.luwengwo.workers.dev/status.json). A record expires after 60 minutes; an expired record does not establish an outage.

> **Site note:** `www.aifast.hk` is the current official site and the only primary promotion entry. The former domain is not used as a current documentation, canonical or promotion entry; historical third-party reports identify their original test domain and date.

---

## 2026-12-27 HK flagship catalog recheck (GPT-6.3 Astra, Claude 5.6, Gemini 4 Neon)

Rechecked against the HK [public catalog](https://www.aifast.hk/api/pricing) on 2026-12-27: `gpt-6.3-astra` (`openai`/`openai-response` across 9 Azure, Codex, and OpenAI Direct groups), `claude-opus-5-6` and `claude-sonnet-5-6` (both in two CCMAX groups, `anthropic`/`openai`), `gemini-4-neon` / `gemini-4-hydrogen` / `gemini-4-carbon` (`gemini`/`openai`), and Chinese flagships `deepseek-v4.1-flash`, `glm-5.4`, `kimi-k2.7-code`, `hy4.1-flash`, and `qwen3.5-plus` are listed. This is a catalog observation, not a test of key access, uptime or tool use. [GPT-6.3 Astra setup](https://docs.aifast.hk/en/providers/openai-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-gpt63-en) · [Claude 5.6 setup](https://docs.aifast.hk/en/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-claude56-flagship-en#claude-5-6)

## Claude Opus 5.6 and Sonnet 5.6 API · 2026-12-27

Rechecked on 2026-12-27: the HK catalog marks both Claude Opus 5.6 (`claude-opus-5-6`) and Claude Sonnet 5.6 (`claude-sonnet-5-6`) available in both CCMAX groups, with `anthropic` and `openai` endpoints; groups update dynamically, so verify against live `/api/pricing` and your key's `/v1/models`. This is a catalog observation, not a test of key access, uptime or tool use. [Claude 5.6 group and endpoint checks](https://docs.aifast.hk/en/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=claude56-status-en#claude-5-6)

## GPT-6.2 Astra / Sol launch (2026-11-18)

![Model catalog update: 2026-11-18](https://img.shields.io/badge/model_catalog-2026--11--18-blue)

AIFast has added `gpt-6.2-astra` and `gpt-6.2-sol`. The [launch announcement](https://www.aifast.hk/api/announcements) and [public catalog](https://www.aifast.hk/api/pricing) agree: both are marked `available=true` with `openai` and `openai-response` endpoint types. Base URL: `https://www.aifast.hk/v1`.

[OpenAI describes](https://openai.com/index/introducing-gpt-6-2-astra-sol/) Astra as a model for demanding reasoning, coding and professional work, and Sol for everyday coding and agent workflows. Provider capabilities still need separate gateway checks. This update records the launch and catalog; it does not report paid inference or reliability tests.

[Check current models and groups](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gpt-6-2-launch&utm_content=api-status) · [Setup guide](https://kkwang4444.github.io/api-status/guide/) · [Catalog evidence](https://kkwang4444.github.io/api-status/data/gpt-6-2.json)

## One API for multi-model applications

[AIFast](https://www.aifast.hk/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-intro-en) provides an OpenAI-compatible AI API gateway for developers, studios and enterprise teams. Existing OpenAI SDK applications can usually migrate by replacing the Base URL, API key and model ID.

| Service highlight | What it provides |
|:---|:---|
| **99% model availability (operator claim)** | Stable calls for development, production applications and automation |
| **500+ models** | Language, image, video, embedding and retrieval models in one account |
| **Fast and stable** | Less provider-specific integration and maintenance |
| **Direct mainland China access** | Access international models without configuring a separate proxy |
| **Business invoices** | Invoice support for enterprise procurement in China |

## Supported models and tools

- OpenAI, Claude, Gemini, Grok, DeepSeek, Qwen, GLM, Kimi and Doubao;
- language, image generation, video generation, embedding, reranking and retrieval;
- Cursor, Claude Code, Codex, OpenClaw, Hermes, Dify, Cherry Studio, Chatbox, OpenWebUI and n8n.
- Codex custom-provider setup: [configuration](https://docs.aifast.hk/en/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-codex-setup-en) and [Responses, tool-call, compaction and thread-resume validation](https://docs.aifast.hk/en/troubleshooting/codex-gateway-checklist/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-codex-troubleshooting-en).

Check the current [models and pricing](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-models-en) page for exact model IDs and account pricing.

## Gemini 4 Hydrogen / Carbon setup update (2026-11-17)

HK [announcements](https://www.aifast.hk/api/announcements) list `gemini-4-hydrogen` (November 13) and `gemini-4-carbon` (November 11). The [public catalog](https://www.aifast.hk/api/pricing), checked on 2026-11-17, marks both as `available=true` with `gemini` and `openai` endpoint types. OpenAI-compatible Base URL: `https://www.aifast.hk/v1`.

This is a catalog and announcement record, not an uptime sample; unauthenticated edge probes do not test generation. No paid inference was run; catalog records do not prove generation, SSE, tool-call support or underlying model identity.

[Hydrogen / Carbon groups and setup](https://docs.aifast.hk/en/providers/gemini-api/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-gemini-en) · [Current catalog and pricing](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-gemini-pricing-en)

## Gemini 4 Carbon is listed (2026-11-11)

AIFast announced `gemini-4-carbon` on November 11. The public catalog marks it `available: true` with `gemini` and `openai` endpoint types. Groups recorded on 2026-11-11: `Aistudio-Gemini-2`, `Aistudio-Gemini-3`, `Aistudio-Gemini-4`, `Vertex-Gemini-2`, `Vertex-Gemini-3`. Check your key's group permissions before calling.

[Google's developer announcement](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-4-carbon-developers/) describes complex software engineering, scientific research and sustained agent workflows. This release note records the listing, not paid generation, long-output, tool-call or uptime tests.

Use model ID `gemini-4-carbon` and Base URL `https://www.aifast.hk/v1`. [Catalog and groups](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=gemini-4-carbon&utm_content=api-status-launch-en) · [Dated evidence](https://kkwang4444.github.io/api-status/data/gemini-4-carbon.json) · [Online model check](https://docs.aifast.hk/model-check/). Real requests may incur charges; use a temporary limited key.

Sources: https://www.aifast.hk/api/announcements and https://www.aifast.hk/api/pricing.

## Claude Fable 5.2 catalog evidence (2026-11-10)

HK lists `claude-fable-5-2` with `anthropic`/`openai` endpoints and `Claude-Code-1/2/3` groups. This is a public catalog observation, not paid generation or a stability test.

[English setup and account access](https://docs.aifast.hk/en/providers/claude-api/?utm_source=github&utm_medium=repository&utm_campaign=fable-5-2&utm_content=status-readme-en) · [Dated catalog evidence](https://kkwang4444.github.io/api-status/data/claude-fable-5-2.json)

## Gemini 4 Argon catalog evidence (reviewed 2026-10-15)

AIFast announced `gemini-4-argon` on 2026-10-14 (announcement archived on 2026-10-15: https://kkwang4444.github.io/api-status/data/gemini-4-argon.json). Its public catalog at https://www.aifast.hk/api/pricing returned `available: true` and endpoint types `gemini` and `openai` on 2026-10-15. This is catalog evidence, not an authenticated inference test or an uptime measurement. Streaming, tools, long context and long decoding were not tested in this review.

Use the exact ID `gemini-4-argon` with the OpenAI-compatible Base URL https://www.aifast.hk/v1 for an initial short-text test. Check current pricing and account groups at https://www.aifast.hk/pricing. For protocol checks, use https://docs.aifast.hk/en/model-check/ with a temporary limited key; requests may incur charges.

Source excerpt: https://kkwang4444.github.io/api-status/data/gemini-4-argon.json

## Start in three steps

1. Review [payment and account setup](https://docs.aifast.hk/en/payment/?utm_source=github&utm_medium=repository&utm_campaign=international-payment&utm_content=api-status-steps-payment-en).
2. Create an API key in the console and copy a model ID.
3. Change the Base URL in your application to `https://www.aifast.hk/v1`.

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://www.aifast.hk/v1",
    api_key=os.environ["AIFAST_API_KEY"],
)

response = client.chat.completions.create(
    model="your-model-id",
    messages=[{"role": "user", "content": "Hello"}],
)

print(response.choices[0].message.content)
```

See the [API documentation](https://api.aifast.hk/) and [developer documentation](https://docs.aifast.hk/en/) for streaming, tool calling and troubleshooting examples.

## Check an existing model gateway

The free [online model check](https://docs.aifast.hk/en/model-check/?utm_source=github&utm_medium=repository&utm_campaign=model-check&utm_content=api-status-check-en) inspects OpenAI-compatible HTTPS endpoints and reports protocol metadata, token fields, randomized prompts, SSE streaming and tool calling behavior. It also supports third-party gateways; use a temporary low-limit API key when testing.
## Payment and account settlement

The new site funds accounts in USD and credits balances 1:1: **⭐️ 1 AIFast Credit = US$1**. Supported methods, discounts, network instructions and final charges are shown in the console and checkout page. ⭐️ is a platform usage-unit label, not a separate currency or cryptocurrency token.

## Main links

| Next step | Link |
|:---|:---|
| View models and pricing | [Models and pricing](https://www.aifast.hk/pricing?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-bottom-pricing-en) |
| Payment and account setup | [Review options](https://docs.aifast.hk/en/payment/?utm_source=github&utm_medium=repository&utm_campaign=international-payment&utm_content=api-status-bottom-payment-en) |
| Read API parameters | [API docs](https://api.aifast.hk/) |
| Choose a first-call, migration or enterprise workflow | [Start by task](https://docs.aifast.hk/en/start/?utm_source=github&utm_medium=repository&utm_campaign=developer_acquisition&utm_content=api-status-bottom-start-en) |
| Read integration guides | [Developer center](https://docs.aifast.hk/en/) |
| Configure and validate a Codex custom provider | [Codex API guide](https://docs.aifast.hk/en/tools/codex/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-bottom-codex-en) |
| Test an existing endpoint | [Online model check](https://docs.aifast.hk/en/model-check/) |

---

<div align="center">
  <strong>AIFast: 99% model availability (operator claim) · 500+ models · fast and stable · direct mainland China access · business invoices</strong><br><br>
  <a href="https://www.aifast.hk/?utm_source=github&utm_medium=repository&utm_campaign=integration-guide&utm_content=api-status-footer-en">www.aifast.hk</a>
</div>
