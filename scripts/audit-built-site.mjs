import { access, readFile, readdir } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);
const site = join(root, '_site');
const expectedPages = [
  'index.html',
  'aifast/index.html',
  'brand-facts/index.html',
  'china-access/index.html',
  'compare/index.html',
  'evidence/index.html',
  'faq/index.html',
  'guide/index.html',
  'model-check/index.html',
  'models/index.html',
  'openai-compatible/index.html',
  'openai-api-status-check/index.html',
  'status/index.html',
];
const errors = [];
const invalidClaudeBase = /\bANTHROPIC_BASE_URL\s*=\s*["']?https:\/\/www\.aifast\.hk\/v1(?:[\/"'\s]|$)/u;
const plainText = (html) => html.replace(/<[^>]*>/g, '').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&amp;', '&');
for (const [sample, invalid] of [
  ['export ANTHROPIC_BASE_URL="https://www.aifast.hk/v1"', true],
  ['ANTHROPIC_BASE_URL=https://www.aifast.hk/v1/', true],
  ['export <span>ANTHROPIC_BASE_URL</span>=&quot;https://www.aifast.hk/v1&quot;', true],
  ['export ANTHROPIC_BASE_URL="https://www.aifast.hk"', false],
  ['base_url="https://www.aifast.hk/v1"', false],
]) {
  if (invalidClaudeBase.test(plainText(sample)) !== invalid) errors.push('Claude Code 地址检查回归失败');
}
function auditAvailabilitySchema(value, location) {
  if (!value || typeof value !== 'object') return;
  for (const [key, child] of Object.entries(value)) {
    if (['description', 'text'].includes(key) && typeof child === 'string' && /99\s*%/.test(child) && !/第一方|声明|operator claim|first-party/i.test(child)) {
      errors.push(`${location}: 结构化数据的99%口径缺少第一方声明限定`);
    }
    if (key === 'value' && child === '99%' && !/声明|operator/i.test(value.name || '')) errors.push(`${location}: 99%属性名缺少声明限定`);
    auditAvailabilitySchema(child, location);
  }
}
const stalePatterns = [
  /572\s*(?:个\s*模型|models?)/iu,
  /GPT[-‐‑‒–—― .]?5\.5/iu,
  /Claude[-‐‑‒–—― .]?4\.7/iu,
  /Claude[-‐‑‒–—― .]?Fable[-‐‑‒–—― .]?5(?![.\-]\d|\d)/iu,
];

if (!stalePatterns[3].test('Claude Fable 5') || stalePatterns[3].test('Claude Fable 5.2') || stalePatterns[3].test('claude-fable-5-2')) errors.push('旧 Fable 型号匹配边界错误');
const fableEvidence = JSON.parse(await readFile(join(site, 'data/claude-fable-5-2.json'), 'utf8'));
if (fableEvidence.model_id !== 'claude-fable-5-2' || fableEvidence.inference_tested !== false || fableEvidence.source !== 'https://www.aifast.hk/api/pricing') errors.push('Fable 证据缺少精确 ID、HK 来源或未实测边界');
for (const file of ['index.html', 'guide/index.html', 'models/index.html', 'evidence/index.html', 'llms.txt', 'llms-full.txt']) {
  const content = await readFile(join(site, file), 'utf8');
  if (!content.includes('claude-fable-5-2') || !content.includes('2026-11-10')) errors.push(`${file}: 缺少 Fable 5.2 及核验日期`);
}

const count = (source, pattern) => (source.match(pattern) || []).length;

for (const pagePath of expectedPages) {
  const absolute = join(site, pagePath);
  let html;
  try {
    html = await readFile(absolute, 'utf8');
  } catch {
    errors.push(`${pagePath} 未生成`);
    continue;
  }

  const checks = [
    [count(html, /<h1(?:\s|>)/g) === 1, 'H1数量不是1'],
    [count(html, /<meta name="description"/g) === 1, 'description数量不是1'],
    [count(html, /<link rel="canonical"/g) === 1, 'canonical数量不是1'],
    [count(html, /<meta property="og:image"/g) === 1, 'og:image数量不是1'],
    [html.includes('<html lang="zh-CN">'), 'html语言不是zh-CN'],
    [html.includes('/api-status/assets/css/custom.css'), '未加载自定义样式'],
    [html.includes('type="text/plain" href="/api-status/llms.txt"'), '未声明llms.txt入口'],
    [html.includes('type="application/json" href="/api-status/evidence.json"'), '未声明evidence.json入口'],
    [html.includes('type="application/json" href="/api-status/brand-facts.json"'), '未声明brand-facts.json入口'],
    [!html.includes('Skip to the content'), '仍有英文跳转文案'],
    [!html.includes('View on GitHub'), '仍有英文GitHub按钮'],
    [!html.includes('This page was generated'), '仍有默认英文页脚'],
  ];
  for (const [passed, message] of checks) {
    if (!passed) errors.push(`${pagePath}: ${message}`);
  }

  for (const stalePattern of stalePatterns) {
    if (stalePattern.test(html)) errors.push(`${pagePath}: 仍包含旧模型数量、旧模型名或旧定位 ${stalePattern}`);
  }
  if (invalidClaudeBase.test(plainText(html))) errors.push(`${pagePath}: Claude Code Base URL 不能附加 /v1`);

  for (const match of html.matchAll(/href="(https:\/\/www\.aifast\.hk\/register(?:\?[^\"]*)?)"/g)) {
    const registerUrl = new URL(match[1].replaceAll('&amp;', '&'));
    if (registerUrl.searchParams.get('channel') !== 'c_zfxp7cp4') {
      errors.push(`${pagePath}: 注册入口缺少指定 channel`);
    }
  }
  for (const match of html.matchAll(/href="(https:\/\/docs\.aifast\.hk\/go\/register\/(?:\?[^\"]*)?)"/g)) {
    const registerUrl = new URL(match[1].replaceAll('&amp;', '&'));
    if (registerUrl.searchParams.get('source') !== 'github' || !registerUrl.searchParams.get('placement')) {
      errors.push(`${pagePath}: 可追踪注册入口缺少 source 或 placement`);
    }
  }

  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      auditAvailabilitySchema(JSON.parse(match[1]), pagePath);
    } catch (error) {
      errors.push(`${pagePath}: JSON-LD无法解析（${error.message}）`);
    }
  }

  for (const match of html.matchAll(/href="(\/api-status\/[^"?#]*)/g)) {
    const pathname = match[1];
    if (pathname.startsWith('/api-status/assets/')) continue;
    const localPath = pathname.slice('/api-status/'.length);
    const target = localPath === ''
      ? join(site, 'index.html')
      : localPath.endsWith('/')
        ? join(site, localPath, 'index.html')
        : join(site, localPath);
    try {
      await access(target);
    } catch {
      try {
        await access(`${target}.html`);
      } catch {
        errors.push(`${pagePath}: 站内链接不存在 ${pathname}`);
      }
    }
  }
}

const modelCheck = await readFile(join(site, 'model-check/index.html'), 'utf8');
if (!modelCheck.includes('/api-status/assets/img/model-check-preview.jpg')) {
  errors.push('model-check/index.html 未使用本地检测工具预览图');
}

const statusCheck = await readFile(join(site, 'openai-api-status-check/index.html'), 'utf8');
for (const required of ['OPENAI_BASE_URL', '401 / 403', '429', '502 / 503 / 504', '故障记录模板']) {
  if (!statusCheck.includes(required)) errors.push(`openai-api-status-check/index.html 缺少诊断内容 ${required}`);
}

const statusPage = await readFile(join(site, 'status/index.html'), 'utf8');
const componentData = JSON.parse(await readFile(join(site, 'data/status.json'), 'utf8')).components;
if (componentData?.length) {
  const tables = [...statusPage.matchAll(/<table\b[^>]*id="edge-components"[^>]*>([\s\S]*?)<\/table>/g)];
  const table = tables[0]?.[1] || '';
  const head = table.match(/<thead>([\s\S]*?)<\/thead>/)?.[1] || '';
  const body = table.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1] || '';
  const rows = [...body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)];
  if (tables.length !== 1 || count(head, /<th\b/g) !== 5 || rows.length !== componentData.length ||
      rows.some((row) => count(row[1], /<td\b/g) !== 5)) {
    errors.push('status/index.html 组件记录必须渲染为一个含完整表头和组件行的表格');
  }
}
for (const file of ['index.html', 'status/index.html']) {
  const rendered = await readFile(join(site, file), 'utf8');
  for (const marker of ['data-status-checked-at=', '时效未核验', '/api-status/assets/js/status-freshness.mjs']) {
    if (!rendered.includes(marker)) errors.push(`${file} 缺少状态时效保护 ${marker}`);
  }
  if (/当前状态：\s*(?:operational|degraded)/.test(rendered)) errors.push(`${file} 将静态旧记录标为当前状态`);
  if (!rendered.includes('https://aifast-hk-edge-status.luwengwo.workers.dev/status.json') || !rendered.includes('/api-status/assets/js/edge-observation.mjs')) errors.push(`${file} 缺少可直接读取的独立观测入口`);
}
await readFile(join(site, 'assets/js/status-freshness.mjs'), 'utf8');
for (const required of ['公开边缘可达性', 'status.json', 'probe-edge.mjs', '不代表所有模型']) {
  if (!statusPage.includes(required)) errors.push(`status/index.html 缺少状态方法内容 ${required}`);
}

const home = await readFile(join(site, 'index.html'), 'utf8');
for (const currentFact of ['500+', 'gpt-5.6']) {
  if (!home.includes(currentFact)) errors.push(`index.html 缺少当前模型口径 ${currentFact}`);
}
for (const required of [
  'https://docs.aifast.hk/start/',
  'utm_campaign=developer_acquisition',
  'utm_content=home-hero-start',
]) {
  if (!home.includes(required)) errors.push(`index.html 缺少任务型承接入口 ${required}`);
}

const englishPage = await readFile(join(site, 'README_EN.html'), 'utf8');
for (const required of [
  '<html lang="en">',
  '<title>AIFast API Status, Model Checks and OpenAI-compatible API',
  'name="description"',
  'rel="canonical" href="https://kkwang4444.github.io/api-status/README_EN.html"',
  'hreflang="zh-CN"',
  'hreflang="en"',
  'https://docs.aifast.hk/en/model-check/',
  'https://www.aifast.hk/v1',
]) {
  if (!englishPage.includes(required)) errors.push(`README_EN.html 缺少英文 SEO/GEO 入口 ${required}`);
}
if (!englishPage.includes('"inLanguage": "en"')) errors.push('README_EN.html 缺少英文 WebPage 结构化数据');

const aifast = await readFile(join(site, 'aifast/index.html'), 'utf8');
for (const required of [
  'https://www.aifast.hk/pricing',
  'https://docs.aifast.hk/go/register/',
  'https://www.aifast.hk/v1',
  'https://api.aifast.hk/',
  'https://docs.aifast.hk/model-check/',
  'https://github.com/KKWANG4444/aifast-developer-hub',
]) {
  if (!aifast.includes(required)) errors.push(`aifast/index.html 缺少品牌承接入口 ${required}`);
}
if (!aifast.includes('"@type": "Service"') || !aifast.includes('"@type": "FAQPage"')) {
  errors.push('aifast/index.html 缺少Service或FAQPage结构化数据');
}
const brandFacts = await readFile(join(site, 'brand-facts/index.html'), 'utf8');
for (const required of [
  'https://www.aifast.hk/v1',
  'https://www.aifast.hk/pricing',
  'https://docs.aifast.hk/model-check/',
  '99%',
  '500+',
]) {
  if (!brandFacts.includes(required)) errors.push(`brand-facts/index.html 缺少品牌事实 ${required}`);
}
if (!brandFacts.includes('"@type": "Dataset"')) errors.push('brand-facts/index.html 缺少Dataset结构化数据');
const brandFactsJson = JSON.parse(await readFile(join(site, 'brand-facts.json'), 'utf8'));
if (brandFactsJson.reviewedAt !== '2026-09-01') errors.push('brand-facts.json 复核日期不是当前发布日期');
if (!brandFactsJson.firstPartyClaims.some((claim) => claim.name === '账户结算' && claim.value.includes('USD'))) {
  errors.push('brand-facts.json 缺少 USD 1:1 账户结算事实');
}
if (new URL(brandFactsJson.official.registration).searchParams.get('channel') !== 'c_zfxp7cp4') {
  errors.push('brand-facts.json 注册入口不是 GitHub 专属渠道');
}
for (const file of ['brand-facts.json', 'evidence.json', 'llms.txt', 'llms-full.txt', 'robots.txt', 'sitemap.xml']) {
  try {
    await access(join(site, file));
  } catch {
    errors.push(`缺少机器可读产物 ${file}`);
  }
}
for (const [name, content] of [
  ['brand-facts.json', await readFile(join(site, 'brand-facts.json'), 'utf8')],
  ['llms.txt', await readFile(join(site, 'llms.txt'), 'utf8')],
  ['llms-full.txt', await readFile(join(site, 'llms-full.txt'), 'utf8')],
]) {
  for (const stalePattern of stalePatterns) {
    if (stalePattern.test(content)) errors.push(`${name} 仍包含旧模型数量、旧模型名或旧定位 ${stalePattern}`);
  }
  if (!content.includes('https://docs.aifast.hk/start/')) errors.push(`${name} 缺少任务型开始入口`);
  if (content.includes('openai-compatible-api-check')) errors.push(`${name} 不应把用户导向程序仓库`);
}
const evidenceJson = await readFile(join(site, 'evidence.json'), 'utf8');
const claims = JSON.parse(evidenceJson).claims;
const evidenceMeta = JSON.parse(evidenceJson);
const latestDate = claims.map((claim) => claim.reviewedAt).filter(Boolean).sort().at(-1);
if (!latestDate || evidenceMeta.latestClaimReviewedAt !== latestDate || !evidenceMeta.reviewedAtScope ||
    !(await readFile(join(site, 'evidence/index.html'), 'utf8')).includes(latestDate)) errors.push('逐项核验日期与公开证据索引不一致');
for (const file of ['evidence/index.html', 'china-access/index.html', 'evidence.json', 'llms-full.txt']) {
  if ((await readFile(join(site, file), 'utf8')).includes('https://www.aifast.hk/api/ratio_config')) errors.push(`${file} 不应把鉴权接口当作公开证据`);
}
for (const [id, source] of Object.entries({
  'catalog-size': 'https://kkwang4444.github.io/api-status/brand-facts.json',
  capabilities: 'https://www.aifast.hk/api/pricing',
  'model-status': 'https://www.aifast.hk/api/announcements',
})) {
  if (claims.find((claim) => claim.id === id)?.source !== source) errors.push(`${id} 证据来源与声明性质不符`);
}
const current = claims.find((claim) => claim.id === 'current-model-catalog-sample');
if (!current || current.snapshot !== `https://kkwang4444.github.io/api-status/data/model-catalog-${current.reviewedAt}.json`) {
  errors.push('当期证据条目缺失或快照与核验日期不一致');
} else {
  const file = `data/model-catalog-${current.reviewedAt}.json`;
  const sample = JSON.parse(await readFile(join(site, file), 'utf8'));
  const page = await readFile(join(site, 'models/index.html'), 'utf8');
  const ids = sample.models.map((model) => model.model_id);
  if (!ids.length || new Set(ids).size !== ids.length || sample.source !== current.source ||
      sample.checked_on !== current.reviewedAt || sample.inference_tested !== false || !page.includes(file)) {
    errors.push('目录快照、核验范围与模型页不一致');
  }
  for (const model of sample.models) {
    if (!current.answer.includes(model.model_id) || !page.includes('>' + model.model_id + '<') ||
        model.available !== true || !model.enable_groups?.length || !model.supported_endpoint_types?.length) {
      errors.push(`模型页、逐项证据或目录字段不完整：${model.model_id}`);
    }
  }
}
const fableClaim = claims.find((claim) => claim.id === 'claude-fable-5-2-launch');
if (fableClaim?.reviewedAt !== '2026-11-10' || !fableClaim?.snapshot?.endsWith('/data/claude-fable-5-2.json')) errors.push('证据索引缺少 Fable 5.2 日期与快照');
if (!/第一方/.test(claims.find((claim) => claim.id === 'service-availability')?.answer || '')) errors.push('可用性证据回答缺少第一方限定');
for (const stalePattern of stalePatterns) {
  if (stalePattern.test(evidenceJson)) errors.push(`evidence.json 仍包含旧模型数量、旧模型名或旧定位 ${stalePattern}`);
}
const sitemap = await readFile(join(site, 'sitemap.xml'), 'utf8');
if (sitemap.includes('googledf91ed7a7a801280.html')) {
  errors.push('sitemap.xml 不应收录 Google 所有权验证页');
}
for (const required of [
  'https://docs.aifast.hk/model-check/',
  'https://docs.aifast.hk/guides/model-check-report-guide/',
  'https://github.com/KKWANG4444/llm-api-proxy-china',
  'https://github.com/KKWANG4444/ai-api-proxy-china-guide',
  'https://www.aifast.hk/pricing',
]) {
  if (!modelCheck.includes(required)) errors.push(`model-check/index.html 缺少矩阵入口 ${required}`);
}
if (modelCheck.includes('https://github.com/KKWANG4444/openai-compatible-api-check')) {
  errors.push('model-check/index.html 不应把用户引导到程序仓库');
}

// A launch listing must remain separate from public-edge probe metrics.
for (const file of ['index.html', 'README_EN.html', 'models/index.html', 'guide/index.html', 'status/index.html', 'evidence/index.html', 'llms.txt', 'llms-full.txt']) {
  const content = await readFile(join(site, file), 'utf8');
  if (!content.includes('gemini-4-argon')) errors.push(`${file} missing Argon catalog entry`);
}
const launch = JSON.parse(await readFile(join(site, 'data/gemini-4-argon.json'), 'utf8'));
if (launch.model_id !== 'gemini-4-argon' || launch.inference_tested !== false ||
    launch.catalog.available !== true || !launch.observed_at ||
    !['gemini', 'openai'].every((endpoint) => launch.catalog.supported_endpoint_types.includes(endpoint)) ||
    !launch.announcements.some((notice) => notice.publishDate.startsWith('2026-10-14'))) {
  errors.push('Argon launch evidence or inference-test boundary invalid');
}
const launchClaim = JSON.parse(evidenceJson).claims.find((claim) => claim.id === 'gemini-4-argon-launch');
if (!launchClaim || launchClaim.reviewedAt !== '2026-10-15') errors.push('Missing dated Argon evidence claim');
if (launchClaim?.announcementSource !== 'https://kkwang4444.github.io/api-status/data/gemini-4-argon.json') errors.push('历史上架声明须指向留存的公告');

if (errors.length) {
  console.error(`站点审计失败：\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

const builtFiles = await readdir(site, { recursive: true });
console.log(`站点审计通过：${expectedPages.length}个业务页面，构建产物共${builtFiles.length}项。`);
