export const chatMessages = [
  {
    id: 1,
    role: 'user',
    content: '老师，勾股定理 a²+b²=c² 到底怎么用？',
    subject: '数学',
  },
  {
    id: 2,
    role: 'ai',
    content: '这个公式讲的是直角三角形三条边的关系。你先想想，a、b、c 分别对应哪条边？',
    followUp: '在你看来，这个问题的核心难点是什么？',
  },
  {
    id: 3,
    role: 'user',
    content: 'a 和 b 是直角边，c 是斜边。可我还是不太会用。',
  },
  {
    id: 4,
    role: 'ai',
    content: '那若两条直角边都等于 1，斜边 c 会是多少？试着列出等式。',
    followUp: '在你看来，这个问题的核心难点是什么？',
  },
  {
    id: 5,
    role: 'user',
    content: '我算到 c²=2，可 c 到底等于几？',
  },
  {
    id: 6,
    role: 'ai',
    content: '你已走到关键一步。c²=2 时，c 会是一个新数。你想到了哪个符号吗？',
  },
];

export const subjects = [
  { key: 'chinese', label: '语文', icon: 'BookOpen' },
  { key: 'math', label: '数学', icon: 'Sigma' },
  { key: 'english', label: '英语', icon: 'Languages' },
  { key: 'physics', label: '物理', icon: 'Atom' },
];

export const mistakes = [
  {
    id: 1,
    subject: '数学',
    type: '计算错误',
    typeColor: 'warning',
    date: '07-24',
    content: '已知直角三角形两直角边长 3 和 4，求斜边长度，并计算其外接圆半径…',
    source: '勾股定理 · 单元测试三',
  },
  {
    id: 2,
    subject: '语文',
    type: '概念混淆',
    typeColor: 'info',
    date: '07-22',
    content: '下列句子中成语使用正确的一项是哪一项？请说明判断依据并改正错误用法…',
    source: '成语运用 · 期中复习',
  },
  {
    id: 3,
    subject: '英语',
    type: '语法错误',
    typeColor: 'warning',
    date: '07-21',
    content: 'Choose the correct tense to complete: By the time he arrived, the train ____ for ten minutes.',
    source: '现在完成时 · 周练',
  },
  {
    id: 4,
    subject: '物理',
    type: '公式记错',
    typeColor: 'info',
    date: '07-19',
    content: '一物体从高 20m 自由下落，求落地时的速度（g 取 10m/s²），写出推导过程…',
    source: '运动学 · 随堂练习',
  },
];

export const knowledgePoints = [
  { id: 1, title: '一元二次方程', chapter: '八年级下', progress: 85, description: '掌握标准形式与求根公式' },
  { id: 2, title: '勾股定理', chapter: '八年级上', progress: 60, description: '理解直角三角形边长关系' },
  { id: 3, title: '二次函数图像', chapter: '九年级上', progress: 40, description: '分析开口方向与顶点坐标' },
  { id: 4, title: '相似三角形', chapter: '九年级下', progress: 92, description: '掌握判定定理与比例性质' },
];

export const featuredLessons = [
  { id: 1, title: '函数图像变换的三大规律', duration: '12 分钟', teacher: '李老师', teacherInitial: '李' },
  { id: 2, title: '几何证明的辅助线技巧', duration: '15 分钟', teacher: '王老师', teacherInitial: '王' },
];

export const todayTasks = [
  { id: 1, title: '数学：一元二次方程练习', subject: '数学', duration: '30 分钟', completed: true },
  { id: 2, title: '英语：背诵 Unit 5 单词', subject: '英语', duration: '20 分钟', completed: true },
  { id: 3, title: '语文：阅读《骆驼祥子》', subject: '语文', duration: '40 分钟', completed: true },
  { id: 4, title: '物理：完成力学作业', subject: '物理', duration: '35 分钟', completed: false },
  { id: 5, title: '复习：整理本周错题', subject: '复习', duration: '25 分钟', completed: false },
];

export const reciteRecords = [
  { id: 1, title: '《春》全文背诵', subject: '语文', date: '07-24', score: 95 },
  { id: 2, title: '英语单词 Unit 5', subject: '英语', date: '07-23', score: 72 },
  { id: 3, title: '《论语》十二章', subject: '语文', date: '07-22', score: 88 },
];

export const examHistory = [
  { id: 1, title: '数学期末模拟卷一', status: 'completed', questions: '20 题', duration: '45 分钟', date: '7.24' },
  { id: 2, title: '英语单元测试卷', status: 'incomplete', questions: '20 题', duration: '45 分钟', date: '7.22' },
  { id: 3, title: '物理力学专项卷', status: 'completed', questions: '20 题', duration: '45 分钟', date: '7.18' },
];

export const examConfigs = {
  subjects: ['数学', '语文', '英语', '物理'],
  grades: ['七年级', '八年级', '九年级'],
  questionCounts: ['10 题', '15 题', '20 题', '25 题', '30 题'],
  difficulties: ['基础', '中等', '提高'],
  knowledgePoints: ['一元二次方程', '勾股定理', '二次函数', '相似三角形'],
};
