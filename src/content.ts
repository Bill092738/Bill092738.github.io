// Everything the page says. To add a project or a paper, add an entry here;
// nothing else needs to change.
//
// The text is not under the MIT License that covers the code: see README.md.

export type Language = "en" | "zh";
export type Text = Record<Language, string>;

export interface Link {
  label: Text;
  href: string;
}

export interface Study {
  title: Text;
  subtitle?: Text;
  status: Text;
  summary: Text;
  findings: Text[];
  scope?: Text;
  figure: "quantization" | "loop";
  links: Link[];
}

export interface Project {
  name: string;
  role: Text;
  summary: Text;
  tech: string[];
  links: Link[];
}

export interface Position {
  place: Text;
  title: Text;
  time?: Text;
  details?: Text;
}

const github = "https://github.com/Bill092738";
const code: Text = { en: "Code", zh: "代码" };

export const profile = {
  name: { en: "Haoran (Bill) Zhao", zh: "赵浩然" },
  shortName: { en: "Haoran Zhao", zh: "赵浩然" },
  email: "zhao.4887@osu.edu",
  github,
  // Put the file in public/ and its path here (such as "/cv.pdf"): a CV
  // button appears next to the email button.
  cv: undefined as string | undefined,
  place: { en: "The Ohio State University · Columbus, Ohio", zh: "俄亥俄州立大学 · 美国俄亥俄州哥伦布" },
  lead: {
    en: "I'm an undergraduate interested in how AI models work, and in making them efficient and reliable enough to depend on. I do research on these questions and build software along the way.",
    zh: "我是一名本科生，关心人工智能模型是怎样工作的，以及怎样让它们足够高效、可靠，能真正用起来。我围绕这些问题做研究，也动手做软件。",
  },
  facts: [
    {
      term: { en: "Studying", zh: "在读" },
      text: {
        en: "BS in Computer and Information Science, AI specialization, expected spring 2028",
        zh: "计算机与信息科学理学学士，人工智能方向，预计 2028 年春季毕业",
      },
    },
    {
      term: { en: "Looking for", zh: "正在寻找" },
      text: {
        en: "An AI internship for summer 2027, and PhD or master's programs in AI starting in fall 2028",
        zh: "2027 年暑期的人工智能相关实习，以及 2028 年秋季入学的人工智能方向博士或硕士项目",
      },
    },
    {
      term: { en: "Interests", zh: "研究兴趣" },
      text: {
        en: "Interpretability, reliable and efficient AI, language models, machine learning for video, AI-powered software",
        zh: "可解释性、可靠与高效的人工智能、语言模型、面向视频的机器学习、人工智能应用",
      },
    },
  ] satisfies { term: Text; text: Text }[],
};

export const studies: Study[] = [
  {
    title: { en: "Does the Explanation Survive the Rounding?", zh: "量化之后，解释还成立吗？" },
    subtitle: {
      en: "Causal-abstraction faithfulness of mixture-of-experts models under quantization",
      zh: "混合专家模型在量化下的因果抽象忠实度",
    },
    status: { en: "Single-author report, December 2026", zh: "独立完成的研究报告，2026 年 12 月" },
    summary: {
      en: "Interpretability results are usually obtained on full-precision models, but the models people deploy are quantized. I fitted a causal explanation to OLMoE-1B-7B at full precision, then tested it on quantized versions of the same model.",
      zh: "可解释性的结论通常来自全精度模型，而实际部署的模型大多经过量化。我在全精度的 OLMoE-1B-7B 上拟合了一个因果解释，再拿它去检验同一个模型的各个量化版本。",
    },
    findings: [
      {
        en: "At 4 bits the explanation loses 9 to 12 points of faithfulness, while task accuracy falls by 0.08 points.",
        zh: "量化到 4 比特时，解释的忠实度下降 9 到 12 个百分点，任务准确率只下降 0.08 个百分点。",
      },
      {
        en: "Changed expert routing is not the cause. Restoring the original routes recovers at most a tenth of the loss; the damage is in the expert weights.",
        zh: "原因不在专家路由的变化：恢复原来的路由最多只能挽回十分之一的损失，问题出在专家权重上。",
      },
      {
        en: "Output divergence grows smoothly and gives no warning of the break between 5 and 4 bits.",
        zh: "输出分布的差异是平滑增长的，看不出 5 比特到 4 比特之间的这次断裂。",
      },
    ],
    scope: {
      en: "Scope: one task (indirect object identification), one main model, simulated quantization.",
      zh: "适用范围：一个任务（间接宾语识别）、一个主要模型、模拟量化。",
    },
    figure: "quantization",
    links: [
      {
        label: { en: "Read the report", zh: "阅读报告" },
        href: `${github}/moe-quant-faithfulness/blob/main/report/Report.pdf`,
      },
      { label: code, href: `${github}/moe-quant-faithfulness` },
    ],
  },
  {
    title: { en: "Preparing video for platform compression", zh: "为平台压缩预先调整视频" },
    subtitle: {
      en: "Closed-loop pre-compensation against a black-box encoder",
      zh: "面向黑盒编码器的闭环预补偿",
    },
    status: { en: "Ongoing, tested on simulated platforms so far", zh: "进行中，目前只在模拟平台上测试过" },
    summary: {
      en: "Video platforms re-encode every upload with settings the uploader cannot see. I treat the platform as a black box and search for changes to make before uploading, so that what viewers get is closer to the original.",
      zh: "视频平台会重新编码每个上传的视频，而上传者看不到它的设置。我把平台当作黑盒，搜索上传前该做哪些调整，让观众看到的画面更接近原片。",
    },
    findings: [
      {
        en: "With 40 trials per run and five seeds, Bayesian optimization found better settings than TPE, CMA-ES and random search.",
        zh: "每次 40 轮试验、五个随机种子下，贝叶斯优化找到的设置优于 TPE、CMA-ES 和随机搜索。",
      },
      {
        en: "A learned pre-processing network did not beat simple sharpening in a pre-registered test.",
        zh: "在预先登记的测试中，学习得到的预处理网络没有胜过简单的锐化。",
      },
      {
        en: "Upload bitrate mattered more than any filter I tested.",
        zh: "上传码率的影响比我测试过的任何滤镜都大。",
      },
    ],
    figure: "loop",
    links: [
      { label: { en: "Results so far", zh: "目前的结果" }, href: `${github}/video-regression/blob/main/PROGRESS.md` },
      { label: code, href: `${github}/video-regression` },
    ],
  },
];

export const projects: Project[] = [
  {
    name: "Driftwords",
    role: { en: "HackOHI/O 2026, lead of a team of three", zh: "HackOHI/O 2026，三人团队队长" },
    summary: {
      en: "A workbench for exploring an idea by picking words instead of chatting. The picks grow into a tree with cited notes, and end as a draft.",
      zh: "一个靠选词而不是聊天来探索想法的工作台。选择会长成一棵树，配上带引用的笔记，最后整理成草稿。",
    },
    tech: ["Haskell", "TypeScript", "WebGPU"],
    links: [{ label: code, href: `${github}/Drift_words` }],
  },
  {
    name: "CourseGuide",
    role: { en: "With Jasmine Wang", zh: "与 Jasmine Wang 合作" },
    summary: {
      en: "Plans your next semester from your university's published degree requirements. A language model extracts the rules, and a prerequisite graph decides which courses fit.",
      zh: "根据学校公布的学位要求规划下学期的课程。语言模型负责提取规则，先修课关系图决定哪些课合适。",
    },
    tech: ["Java", "Spring Boot", "React"],
    links: [{ label: code, href: `${github}/AICourseGuide` }],
  },
  {
    name: "MinePractice",
    role: { en: "Solo project", zh: "个人项目" },
    summary: {
      en: "A Minecraft launcher for Linux and Windows that you can just open and play. It brings its own Java and fetches the right one for older versions.",
      zh: "打开就能玩的 Minecraft 启动器，支持 Linux 和 Windows。自带 Java，也会为老版本下载合适的 Java。",
    },
    tech: ["C#", "Ruby", "D"],
    links: [
      { label: { en: "Website", zh: "网站" }, href: "https://bill092738.github.io/MinePractice/" },
      { label: code, href: `${github}/MinePractice` },
    ],
  },
];

export const background: { heading: Text; positions: Position[] }[] = [
  {
    heading: { en: "Education", zh: "教育" },
    positions: [
      {
        place: { en: "The Ohio State University", zh: "俄亥俄州立大学" },
        title: {
          en: "BS in Computer and Information Science, College of Arts and Sciences",
          zh: "计算机与信息科学理学学士，文理学院",
        },
        time: { en: "Expected spring 2028", zh: "预计 2028 年春季毕业" },
        details: { en: "Artificial intelligence specialization, minor in economics", zh: "人工智能方向，辅修经济学" },
      },
      {
        place: { en: "University of Nottingham Ningbo China", zh: "宁波诺丁汉大学" },
        title: { en: "Computer Science with Artificial Intelligence", zh: "计算机科学与人工智能" },
        time: { en: "First two years, then transferred to Ohio State", zh: "就读大一、大二，之后转学至俄亥俄州立大学" },
      },
    ],
  },
  {
    heading: { en: "Experience", zh: "经历" },
    positions: [
      {
        place: { en: "Agricultural Bank of China", zh: "中国农业银行" },
        title: { en: "Intern, personal finance and IT operations", zh: "实习生，个人金融部与运维" },
      },
    ],
  },
  {
    heading: { en: "Awards", zh: "奖项" },
    positions: [
      {
        place: {
          en: "National Olympiad in Informatics in Provinces (NOIP)",
          zh: "全国青少年信息学奥林匹克联赛（NOIP）",
        },
        title: { en: "Second prize", zh: "二等奖" },
        details: {
          en: "Algorithmic programming contest organized by the China Computer Federation",
          zh: "中国计算机学会主办的算法编程竞赛",
        },
        time: { en: "2021", zh: "2021 年" },
      },
    ],
  },
];

export const ui = {
  description: {
    en: "Haoran (Bill) Zhao, The Ohio State University. Research on interpretable, reliable and efficient AI, and software projects.",
    zh: "赵浩然（Haoran Zhao），俄亥俄州立大学。可解释、可靠、高效的人工智能方面的研究，以及软件项目。",
  },
  skip: { en: "Skip to main content", zh: "跳到正文" },
  research: { en: "Research", zh: "研究" },
  projects: { en: "Projects", zh: "项目" },
  background: { en: "Background", zh: "背景" },
  contact: { en: "Contact", zh: "联系" },
  emailMe: { en: "Email me", zh: "给我发邮件" },
  email: { en: "Email", zh: "邮箱" },
  cv: { en: "CV", zh: "简历" },
  allRepositories: { en: "All repositories on GitHub", zh: "GitHub 上的全部仓库" },
  contactLead: {
    en: "If you work on related questions, or have an opening in your group, I would be glad to hear from you.",
    zh: "如果你在研究相关的问题，或者课题组正在招人，欢迎联系我。",
  },
  licenses: { en: "Third-party licenses", zh: "第三方许可" },
  credit: { en: "Built with the Carbon Design System.", zh: "使用 Carbon Design System 构建。" },
} satisfies Record<string, Text>;
