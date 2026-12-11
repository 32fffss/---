import type { Difficulty, Question, QuestionType, Quiz } from '../../types/quiz'

type RawQuestion = {
  type: QuestionType
  stem: string
  options: Array<{ key: string; text: string }>
  answer: string[]
  explanation: string
  knowledge_point: string
  difficulty: Difficulty
}

const OPT = (a: string, b: string, c: string, d?: string) => {
  const options = [
    { key: 'A', text: a },
    { key: 'B', text: b },
    { key: 'C', text: c },
  ]
  if (d) options.push({ key: 'D', text: d })
  return options
}

const RAG_QUESTIONS: RawQuestion[] = [
  {
    type: 'single',
    stem: 'RAG 的核心思路是什么？',
    options: OPT(
      '换一个参数更大的模型直接回答',
      '先检索外部资料，再把资料交给模型生成答案',
      '用规则模板把答案拼接出来',
      '把用户问题翻译成 SQL 查询',
    ),
    answer: ['B'],
    explanation:
      'RAG（Retrieval-Augmented Generation，检索增强生成）先根据问题去知识库检索相关片段，再把片段作为上下文交给模型生成答案。它的价值在于让模型“看着资料回答”，而不是只依赖训练时记住的内容。',
    knowledge_point: 'RAG 的定义',
    difficulty: 'easy',
  },
  {
    type: 'multiple',
    stem: '一个典型的 RAG 流程通常包含哪些步骤？',
    options: OPT(
      '文档切片与向量化',
      '按问题检索相关片段',
      '把检索结果拼进上下文再生成',
      '每次回答前重新微调模型',
    ),
    answer: ['A', 'B', 'C'],
    explanation:
      '标准链路是：文档解析 → 切片 → 向量化入库 → 检索 top-k → 拼装上下文 → 生成。微调是训练阶段的事，不属于在线 RAG 流程。',
    knowledge_point: 'RAG 流程',
    difficulty: 'medium',
  },
  {
    type: 'judge',
    stem: '接入 RAG 之后，大模型就不会再产生幻觉了。',
    options: [
      { key: 'A', text: '正确' },
      { key: 'B', text: '错误' },
    ],
    answer: ['B'],
    explanation:
      'RAG 能显著降低幻觉，但无法消除：检索可能召回无关内容，模型也可能误读或超范围发挥。所以还需要答案校验、引用来源和内容安全检测。',
    knowledge_point: 'RAG 的边界',
    difficulty: 'easy',
  },
  {
    type: 'single',
    stem: '向量检索在 RAG 中的主要作用是什么？',
    options: OPT(
      '压缩模型参数量',
      '按语义相似度召回相关文本片段',
      '替代数据库事务',
      '直接生成配图',
    ),
    answer: ['B'],
    explanation:
      '向量检索把问题和文档片段映射到同一语义空间，用相似度找出“意思最接近”的片段。它解决的是“找对资料”，生成仍由大模型完成。',
    knowledge_point: '向量检索',
    difficulty: 'medium',
  },
  {
    type: 'multiple',
    stem: '下列哪些因素会明显影响 RAG 的回答质量？',
    options: OPT(
      '切片粒度是否合理',
      '召回片段的数量与相关性',
      '提示词如何组织资料',
      '服务器机房的物理位置',
    ),
    answer: ['A', 'B', 'C'],
    explanation:
      '切片太碎会丢上下文，太大又会引入噪声；召回太少答不全，太多会干扰模型；提示词决定模型如何使用资料。机房位置与语义质量无关。',
    knowledge_point: 'RAG 质量因素',
    difficulty: 'medium',
  },
  {
    type: 'judge',
    stem: 'RAG 与模型微调只能二选一，不能同时使用。',
    options: [
      { key: 'A', text: '正确' },
      { key: 'B', text: '错误' },
    ],
    answer: ['B'],
    explanation:
      '两者解决不同问题：微调改变模型的表达与能力倾向，RAG 提供实时、私有的外部知识。实际项目里常见“微调 + RAG”组合。',
    knowledge_point: 'RAG 与微调',
    difficulty: 'hard',
  },
]

const MINIAPP_QUESTIONS: RawQuestion[] = [
  {
    type: 'single',
    stem: '小程序页面的 onLoad 生命周期最适合做什么？',
    options: OPT(
      '监听页面滚动位置',
      '接收页面参数并发起初始数据请求',
      '页面卸载时清理定时器',
      '每次页面显示时都执行一次',
    ),
    answer: ['B'],
    explanation:
      'onLoad 在页面加载时只触发一次，适合读取 router 参数、发起首屏请求。监听滚动应放在 onPageScroll，清理定时器放在 onUnload，重复执行的逻辑放到 onShow。',
    knowledge_point: '页面生命周期',
    difficulty: 'easy',
  },
  {
    type: 'multiple',
    stem: '使用分包可以带来哪些好处？',
    options: OPT(
      '降低主包体积',
      '按需加载，改善首屏速度',
      '让所有页面都必须放进主包',
      '便于按业务拆分代码',
    ),
    answer: ['A', 'B', 'D'],
    explanation:
      '分包把非首屏页面拆出去，主包更小、启动更快，也方便团队按业务划分。注意主包与单个分包仍有体积上限，不能靠分包无限扩张。',
    knowledge_point: '分包加载',
    difficulty: 'medium',
  },
  {
    type: 'judge',
    stem: '直接修改 this.data 里的值，页面就会自动更新。',
    options: [
      { key: 'A', text: '正确' },
      { key: 'B', text: '错误' },
    ],
    answer: ['B'],
    explanation:
      'this.data 只是数据副本，必须通过 setData 通知视图层才会更新。直接赋值不会触发渲染，这也是新手最常见的“数据变了但页面没变”的原因。',
    knowledge_point: 'setData',
    difficulty: 'easy',
  },
  {
    type: 'single',
    stem: '微信小程序 wx.request 的默认超时时间大约是多久？',
    options: OPT('5 秒', '10 秒', '60 秒', '5 分钟'),
    answer: ['C'],
    explanation:
      '默认超时为 60 秒，可以在调用时通过 timeout 调整。但真正耗时的 AI 出题不应该依赖单次请求，而应改成异步任务 + 轮询。',
    knowledge_point: '网络请求',
    difficulty: 'hard',
  },
  {
    type: 'multiple',
    stem: '下列哪些做法有助于提升小程序渲染性能？',
    options: OPT(
      '减少单次 setData 的数据量',
      '长列表使用分页或虚拟列表',
      '把大图直接打进主包',
      '避免短时间内频繁触发重渲染',
    ),
    answer: ['A', 'B', 'D'],
    explanation:
      'setData 是跨线程通信，数据越大越慢；长列表全量渲染会卡顿；大图会拖慢下载与包体积。优化方向是“少传、分页、别乱刷”。',
    knowledge_point: '渲染性能',
    difficulty: 'medium',
  },
  {
    type: 'judge',
    stem: '既然分包能减小主包，主包体积就没有上限了。',
    options: [
      { key: 'A', text: '正确' },
      { key: 'B', text: '错误' },
    ],
    answer: ['B'],
    explanation:
      '主包与单个分包都有体积上限（约 2MB），总包也有上限。分包只是把压力分散，不能突破平台规则。',
    knowledge_point: '包体积限制',
    difficulty: 'hard',
  },
]

const HTTP_QUESTIONS: RawQuestion[] = [
  {
    type: 'single',
    stem: 'HTTP 缓存中，Cache-Control: max-age=3600 表示什么？',
    options: OPT(
      '资源必须每次向服务器确认',
      '资源在 3600 秒内可直接使用本地副本',
      '资源体积不能超过 3600 字节',
      '请求必须在 3600 毫秒内完成',
    ),
    answer: ['B'],
    explanation:
      'max-age 指定新鲜期，单位是秒。新鲜期内浏览器可直接用本地缓存，不再发请求；过期后才会走协商缓存。',
    knowledge_point: '强缓存',
    difficulty: 'medium',
  },
  {
    type: 'judge',
    stem: 'ETag 属于协商缓存，命中时服务器通常返回 304。',
    options: [
      { key: 'A', text: '正确' },
      { key: 'B', text: '错误' },
    ],
    answer: ['A'],
    explanation:
      '浏览器带上 If-None-Match，服务器比对 ETag，一致则返回 304 Not Modified，响应体为空，节省带宽。',
    knowledge_point: '协商缓存',
    difficulty: 'medium',
  },
  {
    type: 'multiple',
    stem: '下列哪些属于 HTTP 缓存相关的响应头？',
    options: OPT('Cache-Control', 'ETag', 'Last-Modified', 'Content-Encoding'),
    answer: ['A', 'B', 'C'],
    explanation:
      '前三个都参与缓存决策；Content-Encoding 描述压缩方式（如 gzip），与缓存新鲜度无关。',
    knowledge_point: '缓存头',
    difficulty: 'easy',
  },
]

const JS_QUESTIONS: RawQuestion[] = [
  {
    type: 'single',
    stem: 'JavaScript 中，const 声明的对象还能修改属性吗？',
    options: OPT(
      '不能，对象会被完全冻结',
      '可以，const 只约束绑定不约束内容',
      '只能修改数字类型属性',
      '取决于是否开启严格模式',
    ),
    answer: ['B'],
    explanation:
      'const 保证的是“不能重新赋值这个绑定”，对象内部属性仍然可改。要冻结对象需要用 Object.freeze。',
    knowledge_point: 'const 语义',
    difficulty: 'easy',
  },
  {
    type: 'judge',
    stem: 'Promise.then 的回调一定会在当前同步代码执行完之后才执行。',
    options: [
      { key: 'A', text: '正确' },
      { key: 'B', text: '错误' },
    ],
    answer: ['A'],
    explanation:
      'then 回调进入微任务队列，当前宏任务的同步代码执行完后才会依次执行微任务。',
    knowledge_point: '事件循环',
    difficulty: 'medium',
  },
]

function genericQuestions(topic: string): RawQuestion[] {
  const safeTopic = topic.length > 24 ? `${topic.slice(0, 24)}…` : topic
  return [
    {
      type: 'single',
      stem: `学习「${safeTopic}」时，用“主动回忆”（合上资料自测）代替反复阅读，主要好处是什么？`,
      options: OPT(
        '阅读速度会明显变快',
        '强化记忆提取路径，记得更牢',
        '可以跳过理解概念的环节',
        '以后完全不需要练习',
      ),
      answer: ['B'],
      explanation:
        '主动回忆强迫大脑主动检索信息，比被动重读更能加固记忆痕迹。学习效率的提升来自“提取练习”，不是阅读速度。',
      knowledge_point: '学习方法',
      difficulty: 'easy',
    },
    {
      type: 'multiple',
      stem: `判断自己是否真的掌握了「${safeTopic}」，哪些信号比较可靠？`,
      options: OPT(
        '能用自己的话解释核心概念',
        '能举出反例或边界情况',
        '能把它用在一个新场景里',
        '只是把相关视频看完了',
      ),
      answer: ['A', 'B', 'C'],
      explanation:
        '“能解释、能举例、能迁移”是掌握的三个可靠信号；“看完了”只是输入，不等于会。',
      knowledge_point: '掌握度判断',
      difficulty: 'medium',
    },
    {
      type: 'judge',
      stem: `学「${safeTopic}」应该先搭整体框架，再逐步补充细节。`,
      options: [
        { key: 'A', text: '正确' },
        { key: 'B', text: '错误' },
      ],
      answer: ['A'],
      explanation:
        '先有框架能帮助定位新知识的位置，减少“学了就忘”。细节可以在框架上逐步挂载。',
      knowledge_point: '学习路径',
      difficulty: 'easy',
    },
    {
      type: 'single',
      stem: `遇到「${safeTopic}」里看不懂的概念，最有效的下一步是什么？`,
      options: OPT(
        '先跳过，继续往后看',
        '找一个最小示例动手验证',
        '换一个更长的视频继续看',
        '把定义原样背下来',
      ),
      answer: ['B'],
      explanation:
        '最小可运行示例能把抽象概念变成可观察的结果，比继续堆输入更有效。看懂不是目的，能验证才是。',
      knowledge_point: '问题拆解',
      difficulty: 'medium',
    },
    {
      type: 'judge',
      stem: '做错的题只需要看正确答案，不必复述错误原因。',
      options: [
        { key: 'A', text: '正确' },
        { key: 'B', text: '错误' },
      ],
      answer: ['B'],
      explanation:
        '复述“为什么错”能把错误路径暴露出来，避免下次踩同一个坑。只看正确答案容易产生“我懂了”的错觉。',
      knowledge_point: '错题复盘',
      difficulty: 'easy',
    },
    {
      type: 'single',
      stem: `想把「${safeTopic}」学得更牢，下列哪种复习节奏更符合遗忘规律？`,
      options: OPT(
        '一次性连学 3 小时，之后不再复习',
        '当天学完，隔天、隔周各复习一次',
        '只在考试前一晚突击',
        '每天从头重学一遍',
      ),
      answer: ['B'],
      explanation:
        '间隔重复能在遗忘临界点重新激活记忆，效率远高于集中突击或机械重复。',
      knowledge_point: '间隔复习',
      difficulty: 'medium',
    },
  ]
}

function toQuestion(raw: RawQuestion, index: number, quizId: string): Question {
  return {
    id: `${quizId}_q${index + 1}`,
    seq: index + 1,
    type: raw.type,
    stem: raw.stem,
    options: raw.options,
    answer: raw.answer,
    explanation: raw.explanation,
    knowledge_point: raw.knowledge_point,
    difficulty: raw.difficulty,
  }
}

function pickBank(topic: string): { title: string; summary: string; pool: RawQuestion[]; curated: boolean } {
  const text = topic.toLowerCase()
  if (/rag|检索增强|向量|知识库/.test(text)) {
    return {
      title: 'RAG 入门',
      summary: '覆盖定义、流程、检索与常见误区',
      pool: RAG_QUESTIONS.concat(genericQuestions(topic)),
      curated: true,
    }
  }
  if (/小程序|微信|taro|wxml/.test(text)) {
    return {
      title: '小程序开发基础',
      summary: '生命周期、分包、setData 与性能',
      pool: MINIAPP_QUESTIONS.concat(genericQuestions(topic)),
      curated: true,
    }
  }
  if (/http|缓存|网络|cdn/.test(text)) {
    return {
      title: 'HTTP 缓存',
      summary: '强缓存、协商缓存与常见响应头',
      pool: HTTP_QUESTIONS.concat(genericQuestions(topic)),
      curated: true,
    }
  }
  if (/javascript|js|前端|闭包|事件循环/.test(text)) {
    return {
      title: 'JavaScript 基础',
      summary: 'const、事件循环与常见陷阱',
      pool: JS_QUESTIONS.concat(genericQuestions(topic)),
      curated: true,
    }
  }
  return {
    title: `${topic.slice(0, 12)} · 示例关卡`,
    summary: '示例题库：后端接入后替换为 AI 实时出题',
    pool: genericQuestions(topic),
    curated: false,
  }
}

export function buildMockQuiz(topic: string, count: number): Quiz {
  const quizId = `mock_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
  const bank = pickBank(topic)
  const questions = bank.pool.slice(0, Math.max(3, Math.min(count, bank.pool.length))).map((raw, index) =>
    toQuestion(raw, index, quizId),
  )
  return {
    id: quizId,
    title: bank.title,
    summary: bank.summary,
    question_count: questions.length,
    questions,
    ai_generated: true,
    mock: true,
    created_at: Date.now(),
  }
}
