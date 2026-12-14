# AI免费额度每日更新｜免费AI工具与试用

我每天整理 AI 工具、免费额度与试用信息，更新在 [每日更新](docs/daily-updates.md)。

面向中文用户的 AI 免费额度、免费 API、AI 工具试用与学生优惠清单：每条写清免费什么、有什么条件、要不要绑卡、什么时候到期，并标注核查日期。链接均为官方页面，无推广链接。

> 优惠随时会改。领取或绑卡前，请再打开官方页面确认当前条款；本清单的数字是 2026-12-14 核查时的官方口径。

## 目录

- [怎么用这份清单](#怎么用这份清单)
- [LLM API](#llm-api)
- [AI 编程](#ai-编程)
- [学生优惠](#学生优惠)
- [免费算力](#免费算力)
- [已失效或已变化](#已失效或已变化)
- [防扣费提醒](#防扣费提醒)
- [参与维护](#参与维护)
- [免责声明](#免责声明)

## 怎么用这份清单

1. 先看「条件」列：地区、实名、学生验证、付款方式，缺一项就领不了。
2. 再看「到期/重置」列：一次性额度、每日重置、试用后自动续订，是三种完全不同的东西。
3. 仓库根目录的 `index.html` 是可搜索筛选的静态页，`data.json` 是结构化数据，可直接拿去做自己的工具。

当前共 20 条，核查日期 2026-12-14。

🔎 **在线筛选页**：https://hwjlyy.github.io/ai-free-daily/ （可按分类搜索、只看无需绑卡/学生优惠）

## LLM API

| 名称 | 免费内容 | 条件 | 绑卡 | 到期/重置 | 核查 |
|---|---|---|---|---|---|
| [Google Gemini API / AI Studio](https://ai.google.dev/gemini-api/docs/pricing) | 部分模型有免费层，输入与输出 token 不收费；具体模型与限额以 AI Studio 控制台显示为准 | 仅限官方支持的国家/地区；限额按项目计算；免费层提交内容可能被用于改进产品，敏感数据不要放进去 | 以官方页面为准 | 无固定到期日，政策可调整 | 2026-12-14 |
| [GroqCloud](https://console.groq.com/docs/rate-limits) | Free 计划：主要文本模型 30 次/分钟、1000 次/日、8000 token/分钟、200000 token/日 | 注册账号即可；限额按组织计算；升级 Developer 计划才需要付款方式 | 否 | 无固定到期日，限额可调整 | 2026-12-14 |
| [OpenRouter :free 模型](https://openrouter.ai/docs) | 模型 ID 以 :free 结尾的模型 token 价格为 0；20 次/分钟、50 次/日 | 历史累计购买满 10 美元 credits 后，免费模型日限额升为 1000 次；免费模型名单经常变化 | 否 | 无固定到期日，名单与限额可调整 | 2026-12-14 |
| [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/) | 每个账号每日 10000 Neurons 免费额度，UTC 00:00 重置 | Workers Free 计划超额后请求直接失败，不会继续扣费；部分新模型只对付费计划开放 | 以官方页面为准 | 每日重置 | 2026-12-14 |
| [NVIDIA NIM API Catalog](https://build.nvidia.com/) | 开发者计划成员可免费调用托管 NIM 接口做原型、研究与测试 | 官方未公布统一限额，以账号页面为准；可能需要手机号验证；生产环境使用需要 NVIDIA AI Enterprise 授权 | 否 | 计划存续期间，模型会轮换下线 | 2026-12-14 |
| [智谱 GLM Flash](https://open.bigmodel.cn/pricing) | GLM-4.7-Flash 当前输入与输出标价为 0 元，有速率与并发限制 | 国内平台，需注册并完成实名认证；免费模型 ID 会更新，旧教程里的模型名可能已下线 | 以官方页面为准 | 以官方定价页当前标注为准 | 2026-12-14 |
| [硅基流动 SiliconFlow](https://www.siliconflow.cn/pricing) | 定价页标为免费的指定模型调用不收费，含部分对话、向量、重排、生图与语音模型 | 国内平台，需实名认证后使用免费模型；注意带 Pro/ 前缀的同名模型是付费版；免费名单会变化 | 以官方页面为准 | 以定价页当前标注为准 | 2026-12-14 |
| [魔搭 ModelScope API-Inference](https://modelscope.cn/) | 每日登录得 200 魔粒，绑定阿里云账号再得 50 魔粒；按模型档位每次扣 0.5 / 1 / 2 魔粒 | 国内平台，需绑定已实名认证的阿里云账号；短期魔粒 24 小时有效；官方说明不适合高并发与需要 SLA 的线上任务 | 否 | 短期魔粒 24 小时，长期魔粒 90 天 | 2026-12-14 |
| [阿里云百炼](https://www.aliyun.com/product/bailian) | 新用户开通后多款模型各有 100 万 token 免费额度 | 国内平台，需实名认证；免费额度主要在华北 2（北京）地域、仅抵扣实时推理；到期或耗尽后继续调用会转按量计费，开通后先核对控制台与消费提醒 | 以官方页面为准 | 开通后 90 天 | 2026-12-14 |
| [火山方舟（豆包等模型）](https://www.volcengine.com/product/ark) | 安心体验模式下每个模型有 50 万 token 免费推理额度 | 国内平台，需注册并实名认证；免费额度只抵扣在线推理；开启安心体验可避免额度用尽后自动转付费，具体开关以控制台为准 | 以官方页面为准 | 以控制台显示为准 | 2026-12-14 |
| [腾讯云 TokenHub / 混元](https://cloud.tencent.com/document/product/1729/97731) | 新用户语言与多模态理解模型各有 100 万 token 免费体验额度 | 国内平台，需实名认证；每个主账号每个模型限领一次；本期活动领取截止 2026-12-31，后续安排以官方为准 | 以官方页面为准 | 额度有效期 1 年；领取截止 2026-12-31 | 2026-12-14 |
| [百度智能云千帆](https://cloud.baidu.com/doc/qianfan/s/Imi2rpirg) | 首次开通后指定模型各有 100 万 token 新用户免费额度 | 国内平台，需注册百度智能云并实名认证；仅抵扣预置模型在线推理，不抵扣批量推理 | 以官方页面为准 | 开通后 3 个月 | 2026-12-14 |

## AI 编程

| 名称 | 免费内容 | 条件 | 绑卡 | 到期/重置 | 核查 |
|---|---|---|---|---|---|
| [GitHub Copilot Free](https://github.com/features/copilot/plans) | 每月 2000 次代码补全，另有有限的 Chat / Agent 用量额度 | 个人账号使用，无需绑卡；模型由系统自动选择；Chat 额度官方未公布具体数字 | 否 | 每月 1 日 UTC 重置，不结转 | 2026-12-14 |
| [Qoder CN（原通义灵码）](https://www.aliyun.com/product/qodercn) | 个人体验版含 2 周专业版试用与 300 Credits，另有有限次数补全 | 国内平台，需阿里云主账号登录；专业版限时免费活动已结束，旧教程价格已过期；每日领取 Credits 为活动规则，结束时间以官方公告为准 | 以官方页面为准 | 试用 2 周；Credits 有效期以账号页为准 | 2026-12-14 |

## 学生优惠

| 名称 | 免费内容 | 条件 | 绑卡 | 到期/重置 | 核查 |
|---|---|---|---|---|---|
| [GitHub Student Developer Pack](https://education.github.com/pack) | 学生验证通过后可领取 GitHub Pro、Copilot Student 与多家合作方权益 | 需在读证明：学校邮箱或带日期的学生证件、课表、成绩单等；年满 13 岁；合作方权益各自领取、条款各异，部分合作方可能要求绑卡 | 以官方页面为准 | 验证有效期 2 年，到期需重新验证 | 2026-12-14 |
| [JetBrains Student Pack](https://www.jetbrains.com/academy/student-pack/) | 在读学生可免费使用 JetBrains 桌面 IDE 产品包 | 需一年以上全日制教育项目；用学校邮箱、ISIC/ITIC 卡或 GitHub Student Developer Pack 验证；仅限非商业教育用途 | 否 | 每次 1 年，在读期间可续 | 2026-12-14 |
| [Azure for Students](https://azure.microsoft.com/en-gb/free/students) | 100 美元 Azure 额度加部分免费服务 | 年满 18 岁、全日制在读、用学校邮箱验证；注册无需绑卡；额度用完订阅会被停用，升级付费需主动操作 | 否 | 额度 12 个月内使用，在读期间可按年续领 | 2026-12-14 |
| [Google AI 学生优惠](https://one.google.com/ai-student) | 美国高校学生可领 1 年 Google AI Pro；其他支持地区高校学生可领 1 年 Google AI Plus | 需 SheerID 学生验证并添加付款方式；中国大陆不在支持地区，香港、澳门被明确排除；领取截止 2026-12-31 | 是 | 免费期 1 年，之后按当地价格自动续订，可提前取消；领取截止 2026-12-31 | 2026-12-14 |

## 免费算力

| 名称 | 免费内容 | 条件 | 绑卡 | 到期/重置 | 核查 |
|---|---|---|---|---|---|
| [Kaggle Notebooks](https://www.kaggle.com/code) | 免费 Notebook，GPU 配额约每周 30 小时（T4 x2），TPU 约每周 20 小时 | 注册账号；使用 GPU/TPU 需手机号或身份验证；单次会话时长有上限，配额以账号页为准 | 否 | 配额每周重置 | 2026-12-14 |
| [Google Colab](https://research.google.com/colaboratory/faq.html?hl=en) | 免费 Jupyter 环境，可申请 GPU / TPU 运行时 | 官方说明免费资源不保证可用、限额不公开且会波动；免费版单次运行上限 12 小时 | 否 | 无固定到期日，限额动态调整 | 2026-12-14 |

## 已失效或已变化

旧教程里常见、但当前已不成立的条目，单独列出来避免白跑：

- **GitHub Models**：已于 2026-07-30 停服，Playground、模型目录与推理 API 均已下线。官方说明：<https://docs.github.com/en/github-models>
- **Hugging Face Inference Providers 免费额度**：免费账号当前无每月推理 credits，需购买 credits 或订阅 PRO。官方说明：<https://huggingface.co/docs/inference-providers/pricing>
- **Mistral 免费 API**：2026 年 11 月起免费计划不再包含 API 访问，旧 Experiment 教程已过期，以官方定价页为准：<https://mistral.ai/pricing>

## 防扣费提醒

- 试用类优惠（尤其学生优惠）通常要先绑付款方式，到期自动续订。领取当天就设好取消提醒。
- 国内云平台的新用户额度到期或耗尽后，继续调用多半转按量计费。开通后先看控制台的额度余量与消费提醒，能开「安心体验」类开关的先打开。
- 免费层的请求内容可能被服务方用于改进产品，合同、证件、未公开代码不要发进去。
- 不要用多个账号绕限额，也不要买来路不明的共享账号：封号后额度与数据一起没。

## 参与维护

欢迎补充与纠错，规则见 [CONTRIBUTING.md](CONTRIBUTING.md)。核心要求：附官方链接、写明核查日期、条件写全（地区/验证/绑卡/到期）。

## 免责声明

本清单为信息整理，不构成购买或订阅建议。各服务的免费政策、限额与地区支持由服务方决定，可能随时调整或终止；因未核对官方条款产生的费用，由使用者自行承担。

## License

代码与清单内容以 MIT License 发布，见 [LICENSE](LICENSE)。


## 每日更新

我每天整理 AI 工具、免费额度与试用信息，发布在
[docs/daily-updates.md](docs/daily-updates.md)。
