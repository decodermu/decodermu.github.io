/* ============================================================
   i18n — English / Chinese  (multi-page site)
   Default: English. Stored in localStorage.
   ============================================================ */

const I18N = {
  en: {
    /* ---- nav ---- */
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.research": "Research",
    "nav.software": "Projects",
    "nav.cooking": "Cooking",
    "nav.lang": "中文",

    /* ---- about / portal page ---- */
    "about.tag": "Computational biology · Protein design",
    "about.name": "Junxi Mu",
    "about.namecn": "穆俊羲",
    "about.hello": "Hi, I'm Junxi.",
    "about.intro": "I'm a Ph.D. candidate at Peking University, studying intrinsically disordered proteins and protein design. Outside research, I build small tools for my own work and enjoy cooking. This site brings together my papers, software, and kitchen notes.",
    "about.loc": "Based in",
    "about.locv": "Beijing, China",
    "about.role": "Now",
    "about.rolev": "Ph.D. candidate @ Peking University",
    "about.email": "Email",
    "about.emailv": "junximu@stu.pku.edu.cn",
    "about.scholar": "Google Scholar",
    "about.scholarv": "400+ citations · h-index 9",
    "about.explore": "Elsewhere on this site",
    "about.portal.exp.t": "Experience",
    "portal.exp.d": "Where I've studied, the research I've done, and the tools I use.",
    "about.portal.res.t": "Research",
    "portal.res.d": "My research interests and published papers.",
    "about.portal.sw.t": "Projects",
    "portal.sw.d": "MarkFlow, Emelia, and other tools for writing and research.",
    "about.portal.ck.t": "Cooking",
    "portal.ck.d": "Recipes and notes from my kitchen, still being written.",

    /* ---- page heroes ---- */
    "page.exp.kicker": "Career",
    "page.exp.title": "Experience",
    "page.exp.desc": "The places, people, and questions that have shaped my work.",
    "page.res.kicker": "Academic",
    "page.res.title": "Research",
    "page.res.desc": "I use molecular simulations and machine learning to study proteins, especially those without a fixed structure.",
    "page.sw.kicker": "Building",
    "page.sw.title": "Projects",
    "page.sw.desc": "Tools I made for writing and research, and use in my own work.",
    "page.ck.kicker": "Kitchen",
    "page.ck.title": "Cooking",
    "page.ck.desc": "I also like to cook. This page is set aside for recipes and notes from my kitchen.",

    /* ---- experience page ---- */
    "exp.edu.title": "Education",
    "exp.edu1.deg": "Ph.D. in Computational Biology",
    "exp.edu1.school": "Peking University — Academy for Advanced Interdisciplinary Studies, CLS",
    "exp.edu1.date": "2022.9 – present (expected 2027)",
    "exp.edu1.detail": "Advised by Prof. Luhua Lai. Modeling & design of phase-separating intrinsically disordered proteins.",
    "exp.edu2.deg": "B.S. in Bioinformatics & Biostatistics",
    "exp.edu2.school": "Shanghai Jiao Tong University — School of Life Sciences & Biotechnology",
    "exp.edu2.date": "2018.9 – 2022.6",
    "exp.edu2.detail": "Research on molecular force fields and AI protein sequence design (Chen lab).",

    "exp.timeline.title": "Research Timeline",
    "exp.t5.t": "ByteDance — Seed Protenix Team",
    "exp.t5.s": "AI Protein–Ligand Conformational Ensemble Prediction",
    "exp.t5.d": "Built a high-throughput MD platform; generated, collected, and cleaned training data for structure-prediction models.",
    "exp.t4.t": "Peking University — Lai Group",
    "exp.t4.s": "Ph.D. Candidate · Advised by Prof. Luhua Lai",
    "exp.t4.d": "Accurately modeling and parameterizing coarse-grained IDP models to simulate phase-separation systems; computationally designing IDPs with target functions and properties.",
    "exp.t3.t": "Shanghai Jiao Tong University — Chen Lab",
    "exp.t3.s": "Force Field Development & AI Protein Sequence Design",
    "exp.t3.d": "Developed the TIP4P-B and OPC3-B solvent models, the BSFF1 RNA force field, and GPD, a Graphormer-based de novo protein sequence-design model. Redesigned CALB esterase with <50% sequence identity — 37.5% of sequences active, top activity 2× wild-type, with altered substrate selectivity. Published in JCIM, JCTC, and IJBM.",
    "exp.t1.t": "Shanghai Jiao Tong University — Xu & Gong Lab",
    "exp.t1.s": "Allosteric Regulation of SIK1 Kinase",
    "exp.t1.d": "Analyzed the allosteric pathway of Arabidopsis SIK1 kinase and validated key residues through wet-lab experiments. Published as first author in CSBJ.",

    "exp.skills.title": "Technical Skills",
    "exp.skills.s1.t": "Molecular Modeling",
    "exp.skills.s2.t": "Molecular Docking",
    "exp.skills.s3.t": "Molecular Dynamics",
    "exp.skills.s4.t": "Deep Learning",
    "exp.skills.s5.t": "Drug Discovery",
    "exp.skills.s6.t": "Other",

    /* ---- research page ---- */
    "res.stats.cites": "Citations",
    "res.stats.h": "h-index",
    "res.stats.pubs": "First-author Papers",
    "res.stats.phd": "Expected Ph.D.",
    "res.interests.title": "Research Interests",
    "res.r1.t": "Intrinsically Disordered Proteins",
    "res.r1.d": "Modeling and parameterizing coarse-grained models of IDPs to simulate phase-separation condensates, and computationally designing IDPs with specified functions and physicochemical properties.",
    "res.r2.t": "Molecular Force Fields",
    "res.r2.d": "Developing balanced force fields and solvent models (TIP4P-B, OPC3-B) and RNA force fields (BSFF1) that accurately capture the dynamics of disordered and ordered proteins.",
    "res.r3.t": "Deep Learning for Proteins",
    "res.r3.d": "Building neural architectures (e.g. Graphormer-based GPD) for de novo protein sequence design, and applying AI to protein–ligand conformational ensemble prediction.",
    "res.r4.t": "Enhanced Sampling & MD",
    "res.r4.d": "Running large-scale molecular dynamics (Amber, GROMACS, OpenMM) with enhanced-sampling methods (US, GaMD, REMD, REST2) for allosteric-pathway and conformational analysis.",
    "res.pubs.title": "Selected Publications",
    "res.pubs.all": "Google Scholar →",

    /* ---- software page ---- */
    "sw.intro": "MarkFlow is for everyday writing; Emelia is for protein research. Both grew out of things I needed in my own work.",
    "sw.proj.tag": "Personal project",
    "sw.proj.more": "About & downloads →",
    "sw.proj.soon": "Not yet available",
    "sw.proj.updated": "Updated",
    "sw.sort.label": "Sort by",
    "sw.sort.updated": "Last updated",
    "sw.sort.name": "Name",
    "sw.proj.empty.t": "No projects published yet",
    "sw.proj.empty.d": "I'll add the tools here as they're ready to share.",
    "proj.kicker": "Project",
    "proj.back": "← Back to projects",
    "proj.overview": "Overview",
    "proj.screenshot": "Homepage screenshot",
    "proj.download": "Download",
    "proj.emelia.tagline": "Protein LLPS interaction analysis and sequence design.",
    "proj.emelia.desc": "Emelia (Empirical Model for Energy-based LLPS Interaction Analysis) is a desktop protein analysis platform. It provides single- and two-sequence PTM annotation and scoring, Emelia-guided IDP sequence design, and access to related molecular grammar tools.",
    "proj.emelia.mac": "macOS · Apple Silicon · v1.0.5",
    "proj.emelia.win": "Windows · x64 · v1.0.5",
    "proj.emelia.note": "For academic use only; no commercial applications.",
    "proj.markflow.tagline": "A Markdown workspace for everyday writing.",
    "proj.markflow.desc": "MarkFlow is a local Markdown editor for macOS. Switch between document editing, source code, and reading; work with equations, tables, code, and diagrams in the same document. Version 2 adds multiple documents, an outline, focus mode, and PDF and HTML exports.",
    "proj.markflow.mac": "macOS · Apple Silicon · v2.0.0",
    "proj.markflow.note": "Writing and reading work offline. Translation is optional and sends text to the provider you configure using your own API key.",

    "proj.markflow.install": "Open the disk image and drag MarkFlow into Applications. This build is ad-hoc signed and has not been notarized by Apple; macOS may ask you to allow it in Privacy & Security.",

    /* ---- cooking page ---- */
    "ck.intro": "I like trying new dishes and adjusting them to my taste. I'm putting the recipes into words so I can make them again and share them here.",
    "ck.recipe.time": "min",
    "ck.recipe.serves": "serves",
    "ck.recipe.view": "View recipe →",
    "ck.recipe.soon": "Recipe not published yet",
    "ck.recipe.empty.t": "Recipes are still being written",
    "ck.recipe.empty.d": "There aren't any recipes here yet. I'll add them once I've written down the quantities and steps.",

    /* ---- footer ---- */
    "footer.line": "© <span id=\"year\"></span> Junxi Mu",
    "footer.top": "Back to top ↑",

    /* ---- publications data ---- */
    "_pubs": [
      {
        n: "01",
        authors: "<span class=\"me\">Mu J</span>, Li Z, Zhang B, et al.",
        title: "Graphormer supervised de novo protein design method and function validation",
        venue: "BIB · 2024",
        url: "https://doi.org/10.1093/bib/bbae135"
      },
      {
        n: "02",
        authors: "Pan Z#, <span class=\"me\">Mu J#</span>, Chen HF.",
        title: "Balanced three-point water model OPC3-B for intrinsically disordered and ordered proteins",
        venue: "JCTC · 2023",
        url: "https://doi.org/10.1021/acs.jctc.3c00498"
      },
      {
        n: "03",
        authors: "<span class=\"me\">Mu J</span>, Zhou J, Gong Q, et al.",
        title: "An allosteric regulation mechanism of Arabidopsis Serine/Threonine kinase 1 (SIK1) through phosphorylation",
        venue: "CSBJ · 2022",
        url: "https://doi.org/10.1016/j.csbj.2021.12.005"
      },
      {
        n: "04",
        authors: "<span class=\"me\">Mu J</span>, Pan Z, Chen HF.",
        title: "Balanced solvent model for intrinsically disordered and ordered proteins",
        venue: "JCIM · 2021",
        url: "https://doi.org/10.1021/acs.jcim.1c00929"
      },
      {
        n: "05",
        authors: "Li Z#, <span class=\"me\">Mu J#</span>, Chen J, et al.",
        title: "Base-specific RNA force field improving the dynamics conformation of nucleotide",
        venue: "IJBM · 2022",
        url: "https://doi.org/10.1016/j.ijbiomac.2022.08.106"
      },
      {
        n: "06",
        authors: "<span class=\"me\">Mu J</span>, Liu H, Zhang J, et al.",
        title: "Recent force field strategies for intrinsically disordered proteins",
        venue: "JCIM · 2021",
        url: "https://doi.org/10.1021/acs.jcim.0c01198"
      },
      {
        n: "07",
        authors: "<span class=\"me\">Mu J</span>, Lai L.",
        title: "PSFF-PTM: A Coarse-Grained Force-Field Parameter Patch for Modeling Post-Translational Modification Effects on Biomolecular Condensates",
        venue: "JCTC · 2026",
        url: "https://doi.org/10.1021/acs.jctc.6c00469"
      },
      {
        n: "08",
        authors: "Yang Y, <span class=\"me\">Mu J</span>, Wang Y, et al.",
        title: "Protein IDR linkers regulate overall protein conformation and phase separation",
        venue: "CRPS · 2025",
        url: "https://doi.org/10.1016/j.xcrp.2025.102964"
      }
    ],

    /* ---- software projects data ---- */
    "_projects": [
      {
        title: "MarkFlow",
        desc: "A local Markdown editor I made for my own writing. Multiple documents, equations, tables, diagrams, and PDF and HTML exports.",
        logo: "assets/projects/markflow-logo.png",
        stack: ["Electron", "Markdown", "KaTeX", "macOS arm64"],
        updated: "2026-10-10",
        url: "project-markflow.html"
      },
      {
        title: "Emelia",
        desc: "A protein sequence LLPS interaction analysis platform with PTM scoring, two-sequence analysis, and IDP sequence design.",
        logo: "assets/projects/emelia-logo.png",
        stack: ["Protein LLPS", "PTM", "IDP Design", "macOS & Windows"],
        updated: "2026-07-02",
        url: "project-emelia.html"
      }
    ],

    /* ---- cooking recipes data ---- */
    "_recipes": []
  },

  zh: {
    /* ---- nav ---- */
    "nav.about": "关于",
    "nav.experience": "经历",
    "nav.research": "研究",
    "nav.software": "项目",
    "nav.cooking": "下厨",
    "nav.lang": "EN",

    /* ---- about / portal page ---- */
    "about.tag": "计算生物学 · 蛋白质设计",
    "about.name": "Junxi Mu",
    "about.namecn": "穆俊羲",
    "about.hello": "你好，我是俊羲。",
    "about.intro": "我在北京大学读博，研究天然无规蛋白与蛋白质设计。研究之外，我会给自己写些小工具，也喜欢下厨。这里放着我的论文、软件，以及慢慢整理的厨房笔记。",
    "about.loc": "所在地",
    "about.locv": "中国 · 北京",
    "about.role": "现在",
    "about.rolev": "北京大学博士在读",
    "about.email": "邮箱",
    "about.emailv": "junximu@stu.pku.edu.cn",
    "about.scholar": "Google Scholar",
    "about.scholarv": "400+ 引用 · h指数 9",
    "about.explore": "网站里的其他内容",
    "about.portal.exp.t": "经历",
    "portal.exp.d": "求学经历、做过的研究和常用的工具。",
    "about.portal.res.t": "研究",
    "portal.res.d": "我关注的研究问题，以及已经发表的论文。",
    "about.portal.sw.t": "项目",
    "portal.sw.d": "MarkFlow、Emelia，以及写作和研究中用到的小工具。",
    "about.portal.ck.t": "下厨",
    "portal.ck.d": "做过的菜和厨房里的笔记，还在慢慢整理。",

    /* ---- page heroes ---- */
    "page.exp.kicker": "履历",
    "page.exp.title": "经历",
    "page.exp.desc": "求学的地方、参与的课题，以及用过的工具。",
    "page.res.kicker": "学术",
    "page.res.title": "研究",
    "page.res.desc": "用分子模拟和机器学习研究蛋白质，尤其是那些没有固定结构的蛋白质。",
    "page.sw.kicker": "创造",
    "page.sw.title": "项目",
    "page.sw.desc": "为写作和研究中的具体需要做的工具，我自己也在用。",
    "page.ck.kicker": "厨房",
    "page.ck.title": "下厨",
    "page.ck.desc": "我也喜欢下厨。这里留给做过的菜和厨房里的笔记。",

    /* ---- experience page ---- */
    "exp.edu.title": "教育背景",
    "exp.edu1.deg": "计算生物学博士",
    "exp.edu1.school": "北京大学 · 前沿交叉学科研究院 / 生命科学联合中心",
    "exp.edu1.date": "2022.9 – 至今（预计 2027）",
    "exp.edu1.detail": "导师：来鲁华教授。研究方向：相分离天然无规蛋白的建模与设计。",
    "exp.edu2.deg": "生物信息与生物统计学系 理学学士",
    "exp.edu2.school": "上海交通大学 · 生命科学技术学院",
    "exp.edu2.date": "2018.9 – 2022.6",
    "exp.edu2.detail": "研究方向：分子力场与 AI 蛋白质序列设计（陈海峰课题组）。",

    "exp.timeline.title": "研究时间线",
    "exp.t5.t": "字节跳动 — Seed Protenix 团队",
    "exp.t5.s": "基于 AI 的蛋白–小分子构象系综预测",
    "exp.t5.d": "参与高通量分子动力学平台搭建；参与训练数据的生成、收集与清洗。",
    "exp.t4.t": "北京大学 — 来鲁华课题组",
    "exp.t4.s": "博士在读 · 导师：来鲁华教授",
    "exp.t4.d": "精准建模并参数化天然无规蛋白的粗粒化模型，用以模拟凝聚相体系；通过计算机辅助设计具有指定功能和物化性质的天然无规蛋白。",
    "exp.t3.t": "上海交通大学 — 陈海峰课题组",
    "exp.t3.s": "力场开发与 AI 蛋白质序列设计",
    "exp.t3.d": "开发溶剂化模型 TIP4P-B、OPC3-B，RNA 分子力场 BSFF1，以及基于 Graphormer 架构的从头蛋白质序列设计模型 GPD。重新设计 CALB 酯水解酶，序列同源性小于 50%，37.5% 的序列有活性，活性最高提升至野生型 2 倍，并具有底物选择性。论文发表于 JCIM、JCTC、IJBM。",
    "exp.t1.t": "上海交通大学 — 徐沁、龚清秋课题组",
    "exp.t1.s": "SIK1 激酶的变构调控机制",
    "exp.t1.d": "分析拟南芥 SIK1 激酶的变构路径，并通过湿实验验证关键残基的作用。以第一作者发表于 CSBJ。",

    "exp.skills.title": "技术技能",
    "exp.skills.s1.t": "分子建模",
    "exp.skills.s2.t": "分子对接",
    "exp.skills.s3.t": "分子动力学模拟",
    "exp.skills.s4.t": "深度学习",
    "exp.skills.s5.t": "药物发现",
    "exp.skills.s6.t": "其他",

    /* ---- research page ---- */
    "res.stats.cites": "谷歌学术引用",
    "res.stats.h": "h指数",
    "res.stats.pubs": "第一作者论文",
    "res.stats.phd": "预计博士毕业",
    "res.interests.title": "研究方向",
    "res.r1.t": "天然无规蛋白",
    "res.r1.d": "对天然无规蛋白的粗粒化模型进行精准建模与参数化，用以模拟大量蛋白形成的凝聚相体系；并通过计算机辅助设计具有指定功能和物化性质的天然无规蛋白。",
    "res.r2.t": "分子力场",
    "res.r2.d": "开发平衡的力场与溶剂化模型（TIP4P-B、OPC3-B）以及 RNA 力场（BSFF1），准确刻画无规与有序蛋白的动力学行为。",
    "res.r3.t": "蛋白质深度学习",
    "res.r3.d": "构建用于蛋白质从头序列设计的神经网络架构（如基于 Graphormer 的 GPD 模型），并将 AI 应用于蛋白–小分子构象系综预测。",
    "res.r4.t": "增强采样与分子动力学",
    "res.r4.d": "使用 Amber、GROMACS、OpenMM 进行大规模分子动力学模拟，结合增强采样方法（US、GaMD、REMD、REST2）分析变构路径与构象变化。",
    "res.pubs.title": "代表性论文",
    "res.pubs.all": "Google Scholar →",

    /* ---- software page ---- */
    "sw.intro": "MarkFlow 用来日常写作，Emelia 用来做蛋白质研究。它们都来自我自己工作中的具体需要。",
    "sw.proj.tag": "个人项目",
    "sw.proj.more": "介绍与下载 →",
    "sw.proj.soon": "暂未发布",
    "sw.proj.updated": "更新于",
    "sw.sort.label": "排序",
    "sw.sort.updated": "最近更新",
    "sw.sort.name": "名称",
    "sw.proj.empty.t": "暂时还没有发布的项目",
    "sw.proj.empty.d": "工具整理好后，我会把介绍和下载放在这里。",
    "proj.kicker": "项目",
    "proj.back": "← 返回项目",
    "proj.overview": "项目简介",
    "proj.screenshot": "主页截图",
    "proj.download": "下载",
    "proj.emelia.tagline": "蛋白质 LLPS 相互作用分析与序列设计。",
    "proj.emelia.desc": "Emelia（Empirical Model for Energy-based LLPS Interaction Analysis）是一款桌面端蛋白质分析平台，提供单序列与双序列 PTM 注释和评分、Emelia 引导的 IDP 序列设计，以及相关分子语法工具入口。",
    "proj.emelia.mac": "macOS · Apple 芯片 · v1.0.5",
    "proj.emelia.win": "Windows · x64 · v1.0.5",
    "proj.emelia.note": "仅限学术用途，不得用于商业应用。",
    "proj.markflow.tagline": "一个用来日常写作的 Markdown 编辑器。",
    "proj.markflow.desc": "MarkFlow 是一个 macOS 本地 Markdown 编辑器，可以切换成品编辑、源码和阅读视图，在同一份文档里处理公式、表格、代码和图示。第 2 版增加了多文档、大纲、专注模式，以及 PDF 和 HTML 导出。",
    "proj.markflow.mac": "macOS · Apple Silicon · v2.0.0",
    "proj.markflow.note": "写作和阅读不需要联网。翻译是可选功能，需要自备 API 密钥，并会将文本发送给你配置的服务商。",

    "proj.markflow.install": "打开安装包，将 MarkFlow 拖入“应用程序”。此版本使用本地签名，尚未经过 Apple 公证；macOS 可能需要你在“隐私与安全性”中允许打开。",

    /* ---- cooking page ---- */
    "ck.intro": "我喜欢试着做些新菜，再按自己的口味调整。正在把用量和步骤记下来，方便下次复现，也分享给想试一试的人。",
    "ck.recipe.time": "分钟",
    "ck.recipe.serves": "人份",
    "ck.recipe.view": "查看菜谱 →",
    "ck.recipe.soon": "菜谱尚未发布",
    "ck.recipe.empty.t": "菜谱还在整理",
    "ck.recipe.empty.d": "这里暂时还没有菜谱。等我把用量和步骤记清楚，再慢慢放上来。",

    /* ---- footer ---- */
    "footer.line": "© <span id=\"year\"></span> 穆俊羲",
    "footer.top": "回到顶部 ↑",

    /* ---- publications data ---- */
    "_pubs": [
      {
        n: "01",
        authors: "<span class=\"me\">Mu J</span>, Li Z, Zhang B, 等.",
        title: "Graphormer supervised de novo protein design method and function validation",
        venue: "BIB · 2024",
        url: "https://doi.org/10.1093/bib/bbae135"
      },
      {
        n: "02",
        authors: "Pan Z#, <span class=\"me\">Mu J#</span>, Chen HF.",
        title: "Balanced three-point water model OPC3-B for intrinsically disordered and ordered proteins",
        venue: "JCTC · 2023",
        url: "https://doi.org/10.1021/acs.jctc.3c00498"
      },
      {
        n: "03",
        authors: "<span class=\"me\">Mu J</span>, Zhou J, Gong Q, 等.",
        title: "An allosteric regulation mechanism of Arabidopsis Serine/Threonine kinase 1 (SIK1) through phosphorylation",
        venue: "CSBJ · 2022",
        url: "https://doi.org/10.1016/j.csbj.2021.12.005"
      },
      {
        n: "04",
        authors: "<span class=\"me\">Mu J</span>, Pan Z, Chen HF.",
        title: "Balanced solvent model for intrinsically disordered and ordered proteins",
        venue: "JCIM · 2021",
        url: "https://doi.org/10.1021/acs.jcim.1c00929"
      },
      {
        n: "05",
        authors: "Li Z#, <span class=\"me\">Mu J#</span>, Chen J, 等.",
        title: "Base-specific RNA force field improving the dynamics conformation of nucleotide",
        venue: "IJBM · 2022",
        url: "https://doi.org/10.1016/j.ijbiomac.2022.08.106"
      },
      {
        n: "06",
        authors: "<span class=\"me\">Mu J</span>, Liu H, Zhang J, 等.",
        title: "Recent force field strategies for intrinsically disordered proteins",
        venue: "JCIM · 2021",
        url: "https://doi.org/10.1021/acs.jcim.0c01198"
      },
      {
        n: "07",
        authors: "<span class=\"me\">Mu J</span>, Lai L.",
        title: "PSFF-PTM: A Coarse-Grained Force-Field Parameter Patch for Modeling Post-Translational Modification Effects on Biomolecular Condensates",
        venue: "JCTC · 2026",
        url: "https://doi.org/10.1021/acs.jctc.6c00469"
      },
      {
        n: "08",
        authors: "Yang Y, <span class=\"me\">Mu J</span>, Wang Y, 等.",
        title: "Protein IDR linkers regulate overall protein conformation and phase separation",
        venue: "CRPS · 2025",
        url: "https://doi.org/10.1016/j.xcrp.2025.102964"
      }
    ],

    /* ---- software projects data ---- */
    "_projects": [
      {
        title: "MarkFlow",
        desc: "为自己的写作习惯做的本地 Markdown 编辑器。支持多文档、公式、表格、图示，以及 PDF 和 HTML 导出。",
        logo: "assets/projects/markflow-logo.png",
        stack: ["Electron", "Markdown", "KaTeX", "macOS arm64"],
        updated: "2026-10-10",
        url: "project-markflow.html"
      },
      {
        title: "Emelia",
        desc: "一个蛋白质序列 LLPS 相互作用分析平台，支持 PTM 注释与评分、双序列分析和 IDP 序列设计。",
        logo: "assets/projects/emelia-logo.png",
        stack: ["蛋白质 LLPS", "PTM", "IDP 设计", "macOS & Windows"],
        updated: "2026-07-02",
        url: "project-emelia.html"
      }
    ],

    /* ---- cooking recipes data ---- */
    "_recipes": []
  }
};

// expose for main.js
window.I18N = I18N;
