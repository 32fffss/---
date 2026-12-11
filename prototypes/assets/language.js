(() => {
  const translations = {
    'NC-EDU // 01 核心闭环': ['NC-EDU · 01 核心流程', 'NC-EDU · 01 Core Flow'],
    'NC-EDU // CORE LOOP': ['NC-EDU · 核心流程', 'NC-EDU · Core Flow'],
    '01 · Core Flow': ['01 · 核心流程', '01 · Core Flow'],
    '01 · 核心流程': ['01 · 核心流程', '01 · Core Flow'],
    'NC-EDU · 核心流程': ['NC-EDU · 核心流程', 'NC-EDU · Core Flow'],
    '首页 → 答题 → 报告': ['首页 → 答题 → 报告', 'Home → Quiz → Report'],
    '可交互：答题 · 判分 · 分享': ['可交互：答题 · 判分 · 分享', 'Interactive: answer · score · share'],
    '游客可闯关 · 登录后保存记录': ['游客可闯关 · 登录后保存记录', 'Play as guest · Sign in to save'],
    '知识库为后续功能，当前版本暂不开放': ['知识库为后续功能，当前版本暂不开放', 'Knowledge base planned for a future release'],
    '输入主题': ['输入主题', 'Enter a Topic'],
    '个人中心': ['个人中心', 'Profile'],
    '核心流程': ['核心流程', 'Core Flow'],
    '扩展功能': ['扩展功能', 'Extensions'],
    '状态页面': ['状态页面', 'States'],
    '开始闯关': ['开始闯关', 'Start Challenge'],
    'AI 生成内容': ['AI 生成内容', 'AI-Generated Content'],
    'AI 生成解析': ['AI 生成解析', 'AI-Generated Explanation'],
    'AI 生成报告': ['AI 生成报告', 'AI-Generated Report'],
    'HOME → QUIZ → REPORT': ['首页 → 答题 → 报告', 'Home → Quiz → Report'],
    '可交互：选答案 / 判分 / 分享': ['可交互：答题 · 判分 · 分享', 'Interactive: answer · score · share'],
    'HOME / 输入主题': ['输入主题', 'Enter a Topic'],
    'TRAINING SYSTEM // ONLINE': ['学习系统 · 已就绪', 'Learning System · Online'],
    'PROFILE': ['个人中心', 'Profile'],
    'NIGHT SCHOOL': ['夜校', 'Night School'],
    '想到什么，就学什么。一句话生成一套关卡。': ['想到什么，就学什么。一句话生成一套关卡。', 'Learn what you wonder. Turn one idea into a challenge.'],
    'MISSION INPUT': ['输入学习主题', 'Learning Topic'],
    'RAG 是什么': ['什么是 RAG', 'What is RAG?'],
    '小程序生命周期': ['小程序生命周期', 'Mini Program Lifecycle'],
    'HTTP 缓存': ['HTTP 缓存', 'HTTP Caching'],
    '题目数量': ['题目数量', 'Question Count'],
    '联网检索': ['联网检索', 'Web Search'],
    '时效性主题建议开启': ['时效性主题建议开启', 'Enable for current topics'],
    '开始闯关 / INITIATE': ['开始闯关', 'Start Challenge'],
    'AI GENERATED CONTENT': ['AI 生成内容', 'AI-Generated Content'],
    'SYSTEM: TASK CREATED · GENERATING 5 QUESTIONS': ['任务已创建 · 正在生成 5 道题', 'Task created · Generating 5 questions'],
    'QUIZ / 即时判分': ['答题 · 即时判分', 'Quiz · Instant Scoring'],
    '第': ['第', 'Question'],
    '/ 5 题': [' / 5 题', ' / 5'],
    'MULTI': ['多选题', 'Multiple Choice'],
    'RAG 入门': ['RAG 入门', 'RAG Basics'],
    '示例题库': ['示例题目', 'Sample Questions'],
    'RAG 流程': ['RAG 流程', 'RAG Workflow'],
    'MEDIUM': ['中等', 'Medium'],
    '一个典型的 RAG 流程通常包含哪些步骤？': ['一个典型的 RAG 流程通常包含哪些步骤？', 'Which steps are part of a typical RAG workflow?'],
    '文档切片与向量化': ['文档切片与向量化', 'Chunk and vectorize documents'],
    '按问题检索相关片段': ['根据问题检索相关片段', 'Retrieve relevant passages'],
    '把检索结果拼进上下文再生成': ['将检索结果加入上下文后生成回答', 'Add retrieved passages to context, then generate'],
    '每次回答前重新微调模型': ['每次回答前重新微调模型', 'Fine-tune the model before every answer'],
    'RESULT: CORRECT': ['回答正确', 'Correct'],
    'RESULT: INCORRECT': ['回答错误', 'Incorrect'],
    'ANSWER A,B,C': ['正确答案：A、B、C', 'Answer: A, B, C'],
    '标准链路：文档解析 → 切片 → 向量化入库 → 检索 top-k → 拼装上下文 → 生成。微调属于训练阶段，不在在线 RAG 流程内。': ['标准流程：解析文档 → 切片 → 向量化 → 检索 → 组织上下文 → 生成。微调属于训练阶段。', 'Typical flow: parse, chunk, embed, retrieve, assemble context, then generate. Fine-tuning is a separate training step.'],
    'AI GENERATED EXPLANATION': ['AI 生成解析', 'AI-Generated Explanation'],
    '确认答案': ['确认答案', 'Submit Answer'],
    '答对 +20 XP · 答错 +5 XP': ['答对 +20 经验值 · 答错 +5 经验值', '+20 XP correct · +5 XP incorrect'],
    'SYSTEM: REPORT READY · OPENING SCAN': ['答题完成 · 正在生成报告', 'Quiz complete · Preparing report'],
    'REPORT / 复盘与分享': ['复盘与分享', 'Review & Share'],
    'SCAN COMPLETE': ['分析完成', 'Analysis Complete'],
    '本次掌握度 / MASTERY': ['本次掌握度', 'Mastery'],
    '基础不错': ['基础不错', 'Good Progress'],
    '三句话总结': ['三句话总结', 'Key Takeaways'],
    '本关覆盖 5 个知识点，正确率 80%。': ['本关覆盖 5 个知识点，正确率 80%。', 'This challenge covered 5 concepts with 80% accuracy.'],
    '薄弱点集中在「向量检索」，建议回看解析后再自测一次。': ['薄弱点集中在「向量检索」，建议回看解析后再自测一次。', 'Review vector search, then try another practice round.'],
    '下一步：用自己的话复述一次 RAG 流程。': ['下一步：用自己的话复述一次 RAG 流程。', 'Next: explain the RAG workflow in your own words.'],
    '答对 4 / 5': ['答对 4 / 5', '4 / 5 Correct'],
    '知识点分布': ['知识点分布', 'Concepts'],
    '✓ RAG 定义': ['✓ RAG 定义', '✓ RAG Definition'],
    '✓ RAG 边界': ['✓ RAG 边界', '✓ RAG Boundaries'],
    '! 向量检索': ['! 向量检索', '! Vector Search'],
    '! 质量因素': ['! 质量因素', '! Quality Factors'],
    '学习建议': ['学习建议', 'Study Tips'],
    '· 先重读「向量检索」的解析，把错误选项逐一说明为什么不成立。': ['· 重读「向量检索」解析，并试着说明错误选项的问题。', '· Review vector search and explain why the incorrect options are wrong.'],
    '· 隔一天再答一次同类题，检验是记住了还是看懂了。': ['· 隔一天再做一次同类题，看看是否真正理解。', '· Try a similar question tomorrow to check your understanding.'],
    '“错题也是进度条。”': ['“错题也是进度条。”', '“Every mistake moves you forward.”'],
    'CORRECT': ['答对', 'Correct'],
    'ACCURACY': ['正确率', 'Accuracy'],
    '分享给好友 / SHARE': ['分享给好友', 'Share'],
    '再来一关': ['再来一关', 'Try Again'],
    '我的记录': ['我的记录', 'My History'],
    'AI GENERATED REPORT': ['AI 生成报告', 'AI-Generated Report'],
    'SYSTEM: SHARE CARD READY · 1 TAP TO SEND': ['分享卡片已准备好', 'Share card is ready'],
    '例如：我想搞懂 RAG 和传统搜索的区别': ['例如：我想搞懂 RAG 和传统搜索的区别', 'e.g. Explain RAG vs. traditional search'],
    'SYSTEM: TASK CREATED · GENERATING {count} QUESTIONS': ['任务已创建 · 正在生成 {count} 道题', 'Task created · Generating {count} questions'],
    '请至少选择一个选项': ['请至少选择一个选项', 'Select at least one answer'],
    '主题至少需要 5 个字': ['主题至少需要 5 个字', 'Enter at least 5 characters'],
    '下一题': ['下一题', 'Next Question'],
    '报告已生成': ['报告已生成', 'Report Ready'],

    'NC-EDU // 02 账号与学习记录': ['NC-EDU · 02 账号与学习记录', 'NC-EDU · 02 Account & History'],
    'NC-EDU · 账号与学习记录': ['NC-EDU · 账号与学习记录', 'NC-EDU · Account & History'],
    'NC-EDU // IDENTITY & ARCHIVE': ['NC-EDU · 账号与学习记录', 'NC-EDU · Account & History'],
    '02 · Account': ['02 · 账号与记录', '02 · Account & History'],
    '02 · 账号与记录': ['02 · 账号与记录', '02 · Account & History'],
    'PROFILE → HISTORY → AUTH': ['个人中心 → 学习记录 → 登录', 'Profile → History → Sign In'],
    '游客可玩 · 登录保存记录': ['游客可闯关 · 登录后保存记录', 'Play as guest · Sign in to save'],
    '游客可闯关 · 登录后保存记录': ['游客可闯关 · 登录后保存记录', 'Play as guest · Sign in to save'],
    '01 核心闭环': ['01 核心流程', '01 Core Flow'],
    '01 核心流程': ['01 核心流程', '01 Core Flow'],
    '02 账号': ['02 账号', '02 Account'],
    '03 扩展': ['03 扩展功能', '03 Extensions'],
    '03 扩展功能': ['03 扩展功能', '03 Extensions'],
    '04 状态': ['04 状态页面', '04 States'],
    '04 状态页面': ['04 状态页面', '04 States'],
    'PROFILE / 个人中心': ['个人中心', 'Profile'],
    'PLAYER ID': ['用户账号', 'Player ID'],
    'PLAYER DOSSIER': ['个人资料', 'Profile'],
    'SYNCED': ['已同步', 'Synced'],
    '夜行学习者': ['夜行学习者', 'Night Learner'],
    'LV.08 // NIGHT RUNNER': ['等级 8 · 夜行者', 'Level 8 · Night Runner'],
    '编辑': ['编辑', 'Edit'],
    '下一级还需 720 XP': ['下一级还需 720 经验值', '720 XP to next level'],
    'XP / EXPERIENCE': ['经验值', 'Experience'],
    'MISSIONS': ['闯关次数', 'Challenges'],
    'ACCURACY': ['正确率', 'Accuracy'],
    'LEARNING': ['学习时长', 'Study Time'],
    '最近学习': ['最近学习', 'Recent Activity'],
    '全部记录 →': ['全部记录 →', 'All History →'],
    '全部': ['全部', 'All'],
    '本周': ['本周', 'This Week'],
    'RAG 与传统搜索的区别': ['RAG 与传统搜索的区别', 'RAG vs. Traditional Search'],
    'JavaScript 闭包与作用域': ['JavaScript 闭包与作用域', 'JavaScript Closures & Scope'],
    'HTTP 缓存策略': ['HTTP 缓存策略', 'HTTP Caching Strategies'],
    '可用性测试基础': ['可用性测试基础', 'Usability Testing Basics'],
    'CSS Grid 布局': ['CSS Grid 布局', 'CSS Grid Layout'],
    '今天 09:32 · 5 QUESTIONS': ['今天 09:32 · 5 道题', 'Today 09:32 · 5 questions'],
    '昨天 20:14 · 8 QUESTIONS': ['昨天 20:14 · 8 道题', 'Yesterday 20:14 · 8 questions'],
    '12.08 · 5 QUESTIONS': ['12.08 · 5 道题', 'Dec 08 · 5 questions'],
    '设置与隐私': ['设置与隐私', 'Settings & Privacy'],
    '设置': ['设置', 'Settings'],
    '隐私协议': ['隐私协议', 'Privacy Policy'],
    '关于 NIGHT SCHOOL': ['关于夜校', 'About Night School'],
    '退出登录 / SIGN OUT': ['退出登录', 'Sign Out'],
    'HISTORY / 学习记录': ['学习记录', 'History'],
    'ARCHIVE // 24': ['学习记录 · 24 条', 'History · 24 entries'],
    'YOUR RUNS': ['学习记录', 'Your History'],
    '24 TOTAL': ['共 24 条', '24 Total'],
    '高分 ≥80%': ['高分 ≥80%', 'Score ≥80%'],
    '12.10 09:32 · 5 QUESTIONS': ['12.10 09:32 · 5 道题', 'Dec 10 09:32 · 5 questions'],
    'AI GENERATED': ['AI 生成', 'AI-Generated'],
    '12.09 20:14 · 8 QUESTIONS': ['12.09 20:14 · 8 道题', 'Dec 09 20:14 · 8 questions'],
    '12.08 18:07 · 5 QUESTIONS': ['12.08 18:07 · 5 道题', 'Dec 08 18:07 · 5 questions'],
    '11.30 15:50 · 10 QUESTIONS': ['11.30 15:50 · 10 道题', 'Nov 30 15:50 · 10 questions'],
    '11.27 21:03 · 10 QUESTIONS': ['11.27 21:03 · 10 道题', 'Nov 27 21:03 · 10 questions'],
    '仅保存已登录账号的学习记录 · 点击记录可回看报告': ['登录后保存学习记录 · 点击可回看报告', 'History is saved when signed in · Select to review'],
    'DATA CONTROL': ['数据管理', 'Data Controls'],
    'PRIVATE': ['仅自己可见', 'Private'],
    '学习记录仅用于个人复盘，你可以随时删除。删除后无法恢复。': ['学习记录仅用于个人复盘，可随时删除。删除后无法恢复。', 'History is for your personal review. Deletion cannot be undone.'],
    '删除我的学习记录': ['删除我的学习记录', 'Delete My History'],
    '← 返回个人中心': ['← 返回个人中心', '← Back to Profile'],
    'AUTH / 游客与隐私': ['游客与隐私', 'Guest & Privacy'],
    'OPTIONAL IDENTITY': ['可选登录', 'Optional Sign-In'],
    '← 回到首页': ['← 回到首页', '← Back to Home'],
    'GUEST MODE': ['游客模式', 'Guest Mode'],
    '你的进度，值得保存': ['保存你的学习进度', 'Save Your Progress'],
    '游客模式可以正常闯关。登录后同步 XP 与学习记录，换设备也能继续复盘。': ['游客可正常闯关。登录后可同步经验值和学习记录。', 'Play as a guest. Sign in to sync your experience and history.'],
    'OPTIONAL SIGN IN': ['可选登录', 'Optional Sign-In'],
    '微信快捷登录': ['微信快捷登录', 'Sign in with WeChat'],
    '推荐': ['推荐', 'Recommended'],
    '仅用于创建账号与保存学习记录，不索取手机号。': ['仅用于创建账号和保存记录，不收集手机号。', 'Used only for your account and saved history. No phone number required.'],
    '隐私说明': ['隐私说明', 'Privacy'],
    '我们仅收集账号标识、你主动填写的昵称/头像（可选）和学习记录，用于同步与复盘。你可以随时清除记录或注销账号。不会将学习内容用于模型训练。': ['我们仅收集账号标识、可选昵称/头像和学习记录，用于同步与复盘。你可以删除记录或注销账号。学习内容不会用于模型训练。', 'We use your account ID, optional profile details, and learning history only for syncing and review. You can delete your data or account at any time. Your content is not used to train models.'],
    '查看完整隐私协议': ['查看隐私协议', 'Read Privacy Policy'],
    '我已阅读并同意': ['我已阅读并同意', 'I have read and agree to the'],
    '《隐私协议》': ['《隐私协议》', 'Privacy Policy'],
    '登录为可选项。不同意协议时仍可使用游客模式，不保存跨设备历史。': ['登录为可选项。游客模式无需登录，但不会同步历史。', 'Sign-in is optional. Guest mode does not sync history across devices.'],
    '微信快捷登录 / CONTINUE': ['微信快捷登录', 'Continue with WeChat'],
    '暂不登录，继续游客模式': ['暂不登录，继续游客模式', 'Continue as Guest'],
    '设置面板原型': ['打开设置页面', 'Open settings'],
    '隐私协议：仅用于账号识别与学习记录保存': ['隐私说明：用于账号识别和保存学习记录', 'Privacy: used for account identification and saved history'],
    '返回个人中心': ['返回个人中心', 'Back to Profile'],
    '已退出登录 · 学习进度仍保留在账号中': ['已退出登录 · 学习记录仍保留在账号中', 'Signed out · Your saved history remains on your account'],
    '请在正式产品中二次确认后删除': ['演示提示：正式产品删除前会再次确认', 'Demo: deletion requires confirmation in the full product'],
    '请先阅读并同意隐私协议': ['请先阅读并同意隐私协议', 'Please read and accept the Privacy Policy first'],
    'DEMO: 登录成功 · 历史记录已同步': ['演示：登录成功 · 学习记录已同步', 'Demo: Signed in · History synced'],
    'GUEST MODE: 可继续闯关，不保存跨设备历史': ['游客模式：可以继续闯关，但不会同步记录', 'Guest mode: Keep playing, but history will not sync'],
    '隐私协议原型：数据用途、保存期限与删除方式': ['隐私协议：数据用途、保存期限与删除方式', 'Privacy Policy: data use, retention, and deletion'],
    'PROFILE EDITOR: NICKNAME / AVATAR': ['个人资料：昵称与头像', 'Profile: nickname and avatar'],
    'REPORT PREVIEW: ': ['报告预览：', 'Report preview: '],
    'SYSTEM: ': ['提示：', 'Notice: '],

    'NC-EDU // 03 扩展功能': ['NC-EDU · 03 扩展功能', 'NC-EDU · 03 Extensions'],
    'NC-EDU · 扩展功能': ['NC-EDU · 扩展功能', 'NC-EDU · Extensions'],
    'NC-EDU // EXPANSION MODULES': ['NC-EDU · 扩展功能', 'NC-EDU · Extensions'],
    '03 · Extended': ['03 · 扩展功能', '03 · Extensions'],
    '03 · 扩展功能': ['03 · 扩展功能', '03 · Extensions'],
    'KNOWLEDGE → SHARE → SETTINGS': ['知识库 → 分享 → 设置', 'Knowledge → Share → Settings'],
    '知识库为 P1，明确不含于 MVP': ['知识库为后续功能，当前版本暂不开放', 'Knowledge base is planned for a future release'],
    'KNOWLEDGE / 知识库': ['知识库', 'Knowledge Base'],
    'KNOWLEDGE VAULT': ['个人知识库', 'Knowledge Base'],
    '◈ FUTURE MODULE / NOT IN MVP': ['◈ 后续版本开放 · 当前暂不可用', '◈ Planned Feature · Not Yet Available'],
    'YOUR PRIVATE CORPUS': ['我的学习资料', 'My Study Materials'],
    '知识库出题': ['知识库出题', 'Knowledge-Based Quiz'],
    '上传自己的资料，基于原文生成可追溯的练习题。': ['上传资料后，可根据原文生成练习题。', 'Upload materials to generate questions grounded in your sources.'],
    'UPLOAD': ['上传', 'Upload'],
    '导入学习资料': ['导入学习资料', 'Import Materials'],
    'PDF · DOCX · TXT · 单文件 ≤ 20MB': ['支持 PDF、DOCX、TXT · 单个文件 ≤ 20MB', 'PDF, DOCX, TXT · Up to 20 MB per file'],
    '选择文件 / SELECT': ['选择文件', 'Choose File'],
    '解析内容仅用于本人的学习任务': ['资料仅用于你的学习任务', 'Materials are used only for your study tasks'],
    '我的资料': ['我的资料', 'My Materials'],
    '02 FILES': ['2 个文件', '2 Files'],
    '产品设计方法论.pdf': ['产品设计方法论.pdf', 'Product Design Methods.pdf'],
    '2.4 MB · 已解析 28 个片段': ['2.4 MB · 已解析 28 个片段', '2.4 MB · 28 sections processed'],
    '数据库复习提纲.txt': ['数据库复习提纲.txt', 'Database Review Notes.txt'],
    'READY': ['已就绪', 'Ready'],
    '18 KB · 解析中 64%': ['18 KB · 正在解析 64%', '18 KB · Processing 64%'],
    '隐私与存储': ['隐私与存储', 'Privacy & Storage'],
    '资料仅供个人出题检索，不用于模型训练。你可随时删除资料及其索引。': ['资料仅用于个人学习，不用于模型训练。你可随时删除资料。', 'Materials are for personal study, not model training. Delete them at any time.'],
    '基于资料出题 / GENERATE': ['根据资料生成题目', 'Generate Questions'],
    'ANSWERS INCLUDE SOURCE REFERENCES': ['答案附带资料出处', 'Answers Include Sources'],
    'SHARE / 成绩海报': ['成绩海报', 'Score Poster'],
    'SHARE // PUBLIC LINK': ['分享链接', 'Share Link'],
    '今日任务：RAG 与传统搜索的区别': ['今日任务：RAG 与传统搜索的区别', 'Today: RAG vs. Traditional Search'],
    'MISSION COMPLETE': ['挑战完成', 'Challenge Complete'],
    '成绩分享卡': ['成绩分享卡', 'Score Card'],
    'PREVIEW': ['预览', 'Preview'],
    'NIGHT SCHOOL / NC-EDU': ['夜校 · NC-EDU', 'Night School · NC-EDU'],
    'MASTERY RATE': ['掌握度', 'Mastery'],
    '4 / 5 CORRECT': ['答对 4 / 5 题', '4 / 5 Correct'],
    'LEARN': ['学习', 'Learn'],
    'IN THE DARK': ['探索未知', 'In the Dark'],
    'ONE RUN CLOSER TO KNOWING': ['每一关，都更进一步', 'One Step Closer to Knowing'],
    'POSTER 1080 × 1920 · AI 内容标识保留': ['海报尺寸 1080 × 1920 · 保留 AI 标识', 'Poster 1080 × 1920 · AI label included'],
    'PRIVACY': ['隐私保护', 'Privacy'],
    'SAFE TO SHARE': ['可放心分享', 'Safe to Share'],
    '海报仅展示任务主题与成绩，不包含昵称、头像或答题内容。': ['海报仅展示主题和成绩，不包含昵称、头像或答题内容。', 'The poster shows only the topic and score, not your profile or answers.'],
    '保存到相册 / SAVE IMAGE': ['保存到相册', 'Save Image'],
    'SETTINGS / 设置与关于': ['设置与关于', 'Settings & About'],
    'SYSTEM CONFIG': ['系统设置', 'Settings'],
    'PREFERENCES': ['偏好设置', 'Preferences'],
    '默认题量': ['默认题量', 'Default Question Count'],
    '创建任务时可随时调整': ['创建任务时仍可调整', 'Can be changed for each challenge'],
    '时效性内容建议开启': ['时效性内容建议开启', 'Recommended for current topics'],
    '学习设置': ['学习设置', 'Learning'],
    '答题音效': ['答题音效', 'Answer Sounds'],
    '原型演示设置': ['原型演示设置', 'Prototype setting'],
    'ACCOUNT & PRIVACY': ['账号与隐私', 'Account & Privacy'],
    '用户协议': ['用户协议', 'Terms of Use'],
    '意见反馈': ['意见反馈', 'Feedback'],
    '注销账号': ['注销账号', 'Delete Account'],
    'AI EDU': ['AI 学习', 'AI Learning'],
    '一句话生成一套关卡，让每次好奇都有回响。题目、解析与复盘建议可能由 AI 生成，请结合可靠资料判断。': ['一句话生成学习关卡。题目和建议可能由 AI 生成，请结合可靠资料判断。', 'Create a challenge from one idea. AI-generated questions and advice should be checked against reliable sources.'],
    'VERSION 0.1.0 · BUILT FOR CURIOSITY': ['版本 0.1.0 · 为好奇心而做', 'Version 0.1.0 · Built for Curiosity'],
    'AI GENERATED CONTENT IS LABELLED': ['AI 生成内容均有标识', 'AI-Generated Content Is Labelled'],
    '演示提示：文件上传暂未开放': ['演示提示：当前版本暂不支持上传', 'Demo: Upload is not available in this version'],
    'P1 功能：知识库出题不属于当前 MVP': ['后续功能：知识库出题暂未开放', 'Planned feature: Knowledge-based questions are not available yet'],
    'SHARE CARD READY · AI 标识已保留': ['分享卡片已准备好 · 已保留 AI 标识', 'Share card is ready · AI label included'],
    '演示状态：正式版将请求相册权限': ['演示提示：正式版会请求相册权限', 'Demo: The full product will request photo access'],
    '打开隐私协议': ['打开隐私协议', 'Open Privacy Policy'],
    '打开用户协议': ['打开用户协议', 'Open Terms of Use'],
    '已提交反馈入口原型': ['反馈入口演示', 'Feedback entry demo'],
    '账号注销需再次验证身份': ['注销账号前需要再次验证身份', 'Identity verification is required to delete your account'],

    'NC-EDU // 04 状态与异常': ['NC-EDU · 04 状态与异常', 'NC-EDU · 04 States & Errors'],
    'NC-EDU · 系统状态': ['NC-EDU · 系统状态', 'NC-EDU · System Status'],
    'NC-EDU // SYSTEM FEEDBACK': ['NC-EDU · 系统状态', 'NC-EDU · System Status'],
    '04 · States': ['04 · 状态与异常', '04 · States & Errors'],
    '04 · 状态与异常': ['04 · 状态与异常', '04 · States & Errors'],
    'GENERATING → FAILURE → EMPTY': ['生成中 → 失败 → 空状态', 'Generating → Error → Empty'],
    '生成中 → 失败 → 空状态': ['生成中 → 失败 → 空状态', 'Generating → Error → Empty'],
    '明确反馈 · 可恢复 · 不伪造结果': ['状态明确 · 可重试 · 不伪造结果', 'Clear status · Recoverable · No fake results'],
    '状态明确 · 可重试 · 不伪造结果': ['状态明确 · 可重试 · 不伪造结果', 'Clear status · Recoverable · No fake results'],
    'GENERATING / 出题中': ['正在生成', 'Generating'],
    'TASK_01J8Z7': ['任务 01J8Z7', 'Task 01J8Z7'],
    'NEURAL LINK // ACTIVE': ['AI 出题 · 进行中', 'AI Generation · Active'],
    'GENERATING': ['正在生成', 'Generating'],
    'BUILDING YOUR': ['正在生成', 'Building Your'],
    'MISSION': ['学习关卡', 'Challenge'],
    '正在为「RAG 与传统搜索」生成关卡…': ['正在为「RAG 与传统搜索」生成题目…', 'Creating questions for “RAG vs. traditional search”…'],
    '约 15–45 秒': ['约 15–45 秒', 'About 15–45 sec'],
    'AI COMPILE STATUS': ['生成进度', 'Generation Progress'],
    '请勿关闭页面': ['请勿关闭页面', 'Please keep this page open'],
    '主题安全检查': ['主题安全检查', 'Topic Safety Check'],
    'DONE': ['已完成', 'Done'],
    '知识点结构化': ['整理知识点', 'Organizing Concepts'],
    '题目生成与校验': ['生成并检查题目', 'Generating & Checking Questions'],
    'RUNNING': ['进行中', 'In Progress'],
    '复盘报告初始化': ['准备学习报告', 'Preparing Study Report'],
    'WAITING': ['等待中', 'Waiting'],
    '提示：生成完成后自动进入第一题': ['生成完成后将自动进入答题', 'You will continue to the quiz when ready'],
    '模拟生成进度': ['演示生成进度', 'Demo Progress'],
    '超过 90 秒将提示稍后在记录中查看': ['超过 90 秒时可稍后在记录中查看', 'If it takes over 90 seconds, check your history later'],
    'FAILURE / 失败与限流': ['失败与限流', 'Errors & Rate Limits'],
    'REQUEST INTERRUPTED': ['请求中断', 'Request Interrupted'],
    'SYSTEM ALERT': ['系统提醒', 'System Alert'],
    'ERROR 4290': ['错误 4290', 'Error 4290'],
    '请求太频繁': ['请求太频繁', 'Too Many Requests'],
    '为了保证服务稳定，请等待冷却后再试。不会扣除本次未完成任务的次数。': ['请稍后再试。本次未完成任务不会计入次数。', 'Please wait and try again. This incomplete task will not count against your limit.'],
    'RETRY AVAILABLE IN': ['可重试倒计时', 'Retry Available In'],
    'RATE LIMIT': ['请求限流', 'Rate Limited'],
    '你可以这样做': ['你可以这样做', 'What You Can Do'],
    '等待冷却结束后重新生成': ['等待结束后重新生成', 'Retry when the timer ends'],
    'RETRY': ['重试', 'Retry'],
    '缩短主题描述，再试一次': ['缩短主题描述后重试', 'Shorten the topic and try again'],
    'TIP': ['建议', 'Tip'],
    '检查网络连接后重试': ['检查网络后重试', 'Check your connection and retry'],
    'NETWORK': ['网络', 'Network'],
    '没有生成成功的内容，不会显示虚构题目或报告。': ['生成失败时不会显示虚构题目或报告。', 'Failed generations never show fabricated questions or reports.'],
    '冷却后重试 / RETRY': ['冷却后重试', 'Retry After Cooldown'],
    '返回首页修改主题': ['返回首页修改主题', 'Back to Home to Edit Topic'],
    'EMPTY / 无记录与失效': ['空状态与失效链接', 'Empty State & Invalid Link'],
    'ARCHIVE // OFFLINE': ['学习记录 · 未登录', 'History · Guest'],
    'YOUR LEARNING LOG': ['学习记录', 'Learning History'],
    '0 RECORDS': ['暂无记录', 'No Records'],
    '这里暂时空空的': ['这里暂时空空的', 'Nothing Here Yet'],
    '完成第一关后，登录账号即可在这里回看学习记录与复盘报告。': ['完成第一关并登录后，可在这里查看学习记录和报告。', 'Complete a challenge and sign in to see your history and reports here.'],
    'FIRST MISSION': ['开始第一关', 'First Challenge'],
    '从一个你一直好奇的问题开始。': ['从一个你一直好奇的问题开始。', 'Start with something you have always wondered about.'],
    '开始第一关 / START': ['开始第一关', 'Start First Challenge'],
    'SHARED MISSION NOT FOUND': ['未找到分享的关卡', 'Shared Challenge Not Found'],
    'QUIZ_ID: QZ_7F2A': ['关卡编号：QZ_7F2A', 'Challenge ID: QZ_7F2A'],
    '关卡不存在或已删除': ['关卡不存在或已删除', 'Challenge Not Found or Deleted'],
    '分享链接可能已失效。你仍可从自己的主题重新创建一关。': ['分享链接可能已失效，你可以重新创建一关。', 'This link may have expired. You can create a new challenge.'],
    '重新加载关卡': ['重新加载关卡', 'Reload Challenge'],
    '你以游客身份完成的闯关不会自动同步到其他设备。登录并保存记录后，可随时回来复盘。': ['游客记录不会同步到其他设备。登录后可保存并随时复盘。', 'Guest progress does not sync across devices. Sign in to save and review it later.'],
    '登录以保存后续记录': ['登录并保存记录', 'Sign In to Save History'],
    'SYSTEM: 题目已就绪 · 即将进入第一题': ['题目已准备好 · 即将开始', 'Questions are ready · Starting now'],
    '重新模拟进度': ['重新演示', 'Replay Demo'],
    '当前仍在冷却中，请稍后重试': ['请等待冷却结束后再试', 'Please wait for the cooldown to end'],
    'SYSTEM: 重试任务已提交 · 正在重新生成': ['已提交重试 · 正在重新生成', 'Retry submitted · Generating again'],
    '返回首页后可编辑主题': ['返回首页即可修改主题', 'Return home to edit the topic'],
    'ERROR 4040: 关卡不存在或已删除': ['错误 4040：关卡不存在或已删除', 'Error 4040: Challenge not found or deleted'],
    '登录页面原型请查看 02-account.html': ['请在 02 账号页查看登录原型', 'See the sign-in prototype on page 02'],
    '重新生成 / RETRY': ['重新生成', 'Try Again']
  };

  const reverse = new Map();
  Object.entries(translations).forEach(([source, pair]) => {
    if (typeof pair === 'string') {
      reverse.set(pair, translations[source]);
      return;
    }
    reverse.set(pair[0], pair);
    reverse.set(pair[1], pair);
  });

  const normalize = (value) => value.trim().replace(/\s+/g, ' ');
  let language = localStorage.getItem('nc-edu-language') || 'zh';
  const originalText = new WeakMap();
  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (textWalker.nextNode()) {
    const node = textWalker.currentNode;
    if (node.nodeValue.trim()) originalText.set(node, normalize(node.nodeValue));
  }
  const originalAttributes = [];
  document.querySelectorAll('[placeholder], [aria-label], [data-toast], [data-notice], [data-text]').forEach((element) => {
    ['placeholder', 'aria-label', 'data-toast', 'data-notice', 'data-text'].forEach((attribute) => {
      if (element.hasAttribute(attribute)) originalAttributes.push({ element, attribute, value: element.getAttribute(attribute) });
    });
  });
  const originalTitle = normalize(document.title);
  function translate(source, target) {
    const pair = translations[source] || reverse.get(source);
    if (!pair) return source;
    return typeof pair === 'string' ? pair : pair[target === 'zh' ? 0 : 1];
  }

  function register(chinese, english) {
    const pair = [chinese, english];
    translations[chinese] = pair;
    reverse.set(chinese, pair);
    reverse.set(english, pair);
  }

  function applyLanguage(next) {
    const previousLanguage = language;
    language = next;
    localStorage.setItem('nc-edu-language', language);
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const current = node.nodeValue;
      if (!current.trim()) continue;
      const original = originalText.get(node);
      const expected = original ? translate(original, previousLanguage) : current;
      const source = original && normalize(current) === expected ? original : normalize(current);
      const translated = translate(source, language);
      node.nodeValue = current.replace(current.trim(), translated);
    }
    originalAttributes.forEach(({ element, attribute, value }) => {
      element.setAttribute(attribute, translate(value, language));
    });
    document.title = translate(originalTitle, language);
    const button = document.getElementById('langSwitch');
    if (button) {
      button.textContent = language === 'zh' ? 'EN' : '中文';
      button.setAttribute('aria-label', language === 'zh' ? '切换到英文' : 'Switch to Chinese');
      button.title = language === 'zh' ? '切换到英文' : 'Switch to Chinese';
    }
  }

  window.uiLanguage = () => language;
  window.uiText = (chinese, english) => {
    register(chinese, english);
    return language === 'zh' ? chinese : english;
  };
  window.uiTranslate = (text, target) => translate(text, target);
  document.getElementById('langSwitch').addEventListener('click', () => applyLanguage(language === 'zh' ? 'en' : 'zh'));
  applyLanguage(language);
})();
