const ENTRIES = [
  {
    "id": "gemini-api",
    "name": "Google Gemini API / AI Studio",
    "category": "LLM API",
    "free": "部分模型有免费层，输入与输出 token 不收费；具体模型与限额以 AI Studio 控制台显示为准",
    "conditions": "仅限官方支持的国家/地区；限额按项目计算；免费层提交内容可能被用于改进产品，敏感数据不要放进去",
    "card_required": "unknown",
    "expiry": "无固定到期日，政策可调整",
    "url": "https://ai.google.dev/gemini-api/docs/pricing",
    "checked": "2026-12-14",
    "tags": [
      "Gemini",
      "多模态"
    ]
  },
  {
    "id": "groq",
    "name": "GroqCloud",
    "category": "LLM API",
    "free": "Free 计划：主要文本模型 30 次/分钟、1000 次/日、8000 token/分钟、200000 token/日",
    "conditions": "注册账号即可；限额按组织计算；升级 Developer 计划才需要付款方式",
    "card_required": "no",
    "expiry": "无固定到期日，限额可调整",
    "url": "https://console.groq.com/docs/rate-limits",
    "checked": "2026-12-14",
    "tags": [
      "推理",
      "Whisper"
    ]
  },
  {
    "id": "openrouter",
    "name": "OpenRouter :free 模型",
    "category": "LLM API",
    "free": "模型 ID 以 :free 结尾的模型 token 价格为 0；20 次/分钟、50 次/日",
    "conditions": "历史累计购买满 10 美元 credits 后，免费模型日限额升为 1000 次；免费模型名单经常变化",
    "card_required": "no",
    "expiry": "无固定到期日，名单与限额可调整",
    "url": "https://openrouter.ai/docs",
    "checked": "2026-12-14",
    "tags": [
      "聚合",
      "多模型"
    ]
  },
  {
    "id": "cloudflare-workers-ai",
    "name": "Cloudflare Workers AI",
    "category": "LLM API",
    "free": "每个账号每日 10000 Neurons 免费额度，UTC 00:00 重置",
    "conditions": "Workers Free 计划超额后请求直接失败，不会继续扣费；部分新模型只对付费计划开放",
    "card_required": "unknown",
    "expiry": "每日重置",
    "url": "https://developers.cloudflare.com/workers-ai/platform/pricing/",
    "checked": "2026-12-14",
    "tags": [
      "边缘推理",
      "开源模型"
    ]
  },
  {
    "id": "nvidia-nim",
    "name": "NVIDIA NIM API Catalog",
    "category": "LLM API",
    "free": "开发者计划成员可免费调用托管 NIM 接口做原型、研究与测试",
    "conditions": "官方未公布统一限额，以账号页面为准；可能需要手机号验证；生产环境使用需要 NVIDIA AI Enterprise 授权",
    "card_required": "no",
    "expiry": "计划存续期间，模型会轮换下线",
    "url": "https://build.nvidia.com/",
    "checked": "2026-12-14",
    "tags": [
      "原型",
      "多模型"
    ]
  },
  {
    "id": "zhipu-glm",
    "name": "智谱 GLM Flash",
    "category": "LLM API",
    "free": "GLM-4.7-Flash 当前输入与输出标价为 0 元，有速率与并发限制",
    "conditions": "国内平台，需注册并完成实名认证；免费模型 ID 会更新，旧教程里的模型名可能已下线",
    "card_required": "unknown",
    "expiry": "以官方定价页当前标注为准",
    "url": "https://open.bigmodel.cn/pricing",
    "checked": "2026-12-14",
    "tags": [
      "国内",
      "中文"
    ]
  },
  {
    "id": "siliconflow",
    "name": "硅基流动 SiliconFlow",
    "category": "LLM API",
    "free": "定价页标为免费的指定模型调用不收费，含部分对话、向量、重排、生图与语音模型",
    "conditions": "国内平台，需实名认证后使用免费模型；注意带 Pro/ 前缀的同名模型是付费版；免费名单会变化",
    "card_required": "unknown",
    "expiry": "以定价页当前标注为准",
    "url": "https://www.siliconflow.cn/pricing",
    "checked": "2026-12-14",
    "tags": [
      "国内",
      "向量",
      "生图"
    ]
  },
  {
    "id": "modelscope",
    "name": "魔搭 ModelScope API-Inference",
    "category": "LLM API",
    "free": "每日登录得 200 魔粒，绑定阿里云账号再得 50 魔粒；按模型档位每次扣 0.5 / 1 / 2 魔粒",
    "conditions": "国内平台，需绑定已实名认证的阿里云账号；短期魔粒 24 小时有效；官方说明不适合高并发与需要 SLA 的线上任务",
    "card_required": "no",
    "expiry": "短期魔粒 24 小时，长期魔粒 90 天",
    "url": "https://modelscope.cn/",
    "checked": "2026-12-14",
    "tags": [
      "国内",
      "开源模型"
    ]
  },
  {
    "id": "aliyun-bailian",
    "name": "阿里云百炼",
    "category": "LLM API",
    "free": "新用户开通后多款模型各有 100 万 token 免费额度",
    "conditions": "国内平台，需实名认证；免费额度主要在华北 2（北京）地域、仅抵扣实时推理；到期或耗尽后继续调用会转按量计费，开通后先核对控制台与消费提醒",
    "card_required": "unknown",
    "expiry": "开通后 90 天",
    "url": "https://www.aliyun.com/product/bailian",
    "checked": "2026-12-14",
    "tags": [
      "国内",
      "Qwen",
      "新用户"
    ]
  },
  {
    "id": "volcengine-ark",
    "name": "火山方舟（豆包等模型）",
    "category": "LLM API",
    "free": "安心体验模式下每个模型有 50 万 token 免费推理额度",
    "conditions": "国内平台，需注册并实名认证；免费额度只抵扣在线推理；开启安心体验可避免额度用尽后自动转付费，具体开关以控制台为准",
    "card_required": "unknown",
    "expiry": "以控制台显示为准",
    "url": "https://www.volcengine.com/product/ark",
    "checked": "2026-12-14",
    "tags": [
      "国内",
      "豆包",
      "新用户"
    ]
  },
  {
    "id": "tencent-tokenhub",
    "name": "腾讯云 TokenHub / 混元",
    "category": "LLM API",
    "free": "新用户语言与多模态理解模型各有 100 万 token 免费体验额度",
    "conditions": "国内平台，需实名认证；每个主账号每个模型限领一次；本期活动领取截止 2026-12-31，后续安排以官方为准",
    "card_required": "unknown",
    "expiry": "额度有效期 1 年；领取截止 2026-12-31",
    "url": "https://cloud.tencent.com/document/product/1729/97731",
    "checked": "2026-12-14",
    "tags": [
      "国内",
      "混元",
      "新用户"
    ]
  },
  {
    "id": "baidu-qianfan",
    "name": "百度智能云千帆",
    "category": "LLM API",
    "free": "首次开通后指定模型各有 100 万 token 新用户免费额度",
    "conditions": "国内平台，需注册百度智能云并实名认证；仅抵扣预置模型在线推理，不抵扣批量推理",
    "card_required": "unknown",
    "expiry": "开通后 3 个月",
    "url": "https://cloud.baidu.com/doc/qianfan/s/Imi2rpirg",
    "checked": "2026-12-14",
    "tags": [
      "国内",
      "ERNIE",
      "新用户"
    ]
  },
  {
    "id": "copilot-free",
    "name": "GitHub Copilot Free",
    "category": "AI 编程",
    "free": "每月 2000 次代码补全，另有有限的 Chat / Agent 用量额度",
    "conditions": "个人账号使用，无需绑卡；模型由系统自动选择；Chat 额度官方未公布具体数字",
    "card_required": "no",
    "expiry": "每月 1 日 UTC 重置，不结转",
    "url": "https://github.com/features/copilot/plans",
    "checked": "2026-12-14",
    "tags": [
      "编程",
      "补全"
    ]
  },
  {
    "id": "qoder-cn",
    "name": "Qoder CN（原通义灵码）",
    "category": "AI 编程",
    "free": "个人体验版含 2 周专业版试用与 300 Credits，另有有限次数补全",
    "conditions": "国内平台，需阿里云主账号登录；专业版限时免费活动已结束，旧教程价格已过期；每日领取 Credits 为活动规则，结束时间以官方公告为准",
    "card_required": "unknown",
    "expiry": "试用 2 周；Credits 有效期以账号页为准",
    "url": "https://www.aliyun.com/product/qodercn",
    "checked": "2026-12-14",
    "tags": [
      "国内",
      "编程"
    ]
  },
  {
    "id": "github-student-pack",
    "name": "GitHub Student Developer Pack",
    "category": "学生优惠",
    "free": "学生验证通过后可领取 GitHub Pro、Copilot Student 与多家合作方权益",
    "conditions": "需在读证明：学校邮箱或带日期的学生证件、课表、成绩单等；年满 13 岁；合作方权益各自领取、条款各异，部分合作方可能要求绑卡",
    "card_required": "unknown",
    "expiry": "验证有效期 2 年，到期需重新验证",
    "url": "https://education.github.com/pack",
    "checked": "2026-12-14",
    "tags": [
      "学生",
      "开发工具"
    ]
  },
  {
    "id": "jetbrains-student",
    "name": "JetBrains Student Pack",
    "category": "学生优惠",
    "free": "在读学生可免费使用 JetBrains 桌面 IDE 产品包",
    "conditions": "需一年以上全日制教育项目；用学校邮箱、ISIC/ITIC 卡或 GitHub Student Developer Pack 验证；仅限非商业教育用途",
    "card_required": "no",
    "expiry": "每次 1 年，在读期间可续",
    "url": "https://www.jetbrains.com/academy/student-pack/",
    "checked": "2026-12-14",
    "tags": [
      "学生",
      "IDE"
    ]
  },
  {
    "id": "azure-students",
    "name": "Azure for Students",
    "category": "学生优惠",
    "free": "100 美元 Azure 额度加部分免费服务",
    "conditions": "年满 18 岁、全日制在读、用学校邮箱验证；注册无需绑卡；额度用完订阅会被停用，升级付费需主动操作",
    "card_required": "no",
    "expiry": "额度 12 个月内使用，在读期间可按年续领",
    "url": "https://azure.microsoft.com/en-gb/free/students",
    "checked": "2026-12-14",
    "tags": [
      "学生",
      "云服务"
    ]
  },
  {
    "id": "google-ai-student",
    "name": "Google AI 学生优惠",
    "category": "学生优惠",
    "free": "美国高校学生可领 1 年 Google AI Pro；其他支持地区高校学生可领 1 年 Google AI Plus",
    "conditions": "需 SheerID 学生验证并添加付款方式；中国大陆不在支持地区，香港、澳门被明确排除；领取截止 2026-12-31",
    "card_required": "yes",
    "expiry": "免费期 1 年，之后按当地价格自动续订，可提前取消；领取截止 2026-12-31",
    "url": "https://one.google.com/ai-student",
    "checked": "2026-12-14",
    "tags": [
      "学生",
      "Gemini"
    ]
  },
  {
    "id": "kaggle",
    "name": "Kaggle Notebooks",
    "category": "免费算力",
    "free": "免费 Notebook，GPU 配额约每周 30 小时（T4 x2），TPU 约每周 20 小时",
    "conditions": "注册账号；使用 GPU/TPU 需手机号或身份验证；单次会话时长有上限，配额以账号页为准",
    "card_required": "no",
    "expiry": "配额每周重置",
    "url": "https://www.kaggle.com/code",
    "checked": "2026-12-14",
    "tags": [
      "GPU",
      "Notebook"
    ]
  },
  {
    "id": "colab",
    "name": "Google Colab",
    "category": "免费算力",
    "free": "免费 Jupyter 环境，可申请 GPU / TPU 运行时",
    "conditions": "官方说明免费资源不保证可用、限额不公开且会波动；免费版单次运行上限 12 小时",
    "card_required": "no",
    "expiry": "无固定到期日，限额动态调整",
    "url": "https://research.google.com/colaboratory/faq.html?hl=en",
    "checked": "2026-12-14",
    "tags": [
      "GPU",
      "Notebook"
    ]
  }
];

const CARD = { no: "否", yes: "是", unknown: "以官方页面为准" };
const listEl = document.getElementById("list");
const qEl = document.getElementById("q");
const catEl = document.getElementById("cat");
const noCardEl = document.getElementById("nocard");
const studentEl = document.getElementById("student");
const countEl = document.getElementById("count");
document.getElementById("checked").textContent = ENTRIES[0] ? ENTRIES[0].checked : "";
[...new Set(ENTRIES.map(e => e.category))].forEach(c => {
  const o = document.createElement("option");
  o.value = c; o.textContent = c; catEl.appendChild(o);
});
function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}
function render() {
  const q = qEl.value.trim().toLowerCase();
  const rows = ENTRIES.filter(e => {
    if (catEl.value && e.category !== catEl.value) return false;
    if (noCardEl.checked && e.card_required !== "no") return false;
    if (studentEl.checked && e.category !== "学生优惠") return false;
    if (!q) return true;
    const hay = [e.name, e.category, e.free, e.conditions, e.expiry, ...e.tags].join(" ").toLowerCase();
    return hay.includes(q);
  });
  countEl.textContent = rows.length + " / " + ENTRIES.length + " 条";
  listEl.innerHTML = rows.map(e => `
    <article class="card">
      <h2><a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">${esc(e.name)}</a></h2>
      <div class="meta">${esc(e.category)} · 核查 ${esc(e.checked)} ${e.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <p><span class="k">免费内容：</span>${esc(e.free)}</p>
      <p><span class="k">条件：</span>${esc(e.conditions)}</p>
      <p><span class="k">绑卡：</span>${esc(CARD[e.card_required] || e.card_required)}　<span class="k">到期/重置：</span>${esc(e.expiry)}</p>
    </article>`).join("") || "<p>没有符合条件的条目。</p>";
}
[qEl, catEl, noCardEl, studentEl].forEach(el => el.addEventListener("input", render));
render();
