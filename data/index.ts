import { Article, Author, Topic } from "../types";

export const authors: Author[] = [
  {
    id: "elena-rostova",
    name: "Dr. Elena Rostova",
    title: "Behavioral Economics / Cognitive Science",
    bio: "Elena is a cognitive scientist and educational technology researcher. She explores the intersection of human memory systems and artificial intelligence, focusing on developing practical frameworks for modern learners to optimize comprehension and retention.",
    avatarImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBaijC1gvzAuSOchPUut3PYRg4Y4vt0LLhC2qld59zVByNsnL1pymOHk0lTw55ix4hsz7-T5iWXWmnB-wRVfCcOffbWg049px6hQ2ZVDCQdnT7s11lsbBOa3LTSUsRcojNUEqRH1azjj543kt4xLTliAxKpIl6Sai9K2IE_bgTqDInw9ccAOK35LcMdH-z4k5az1O6G5v9FaBp0Jy4gkE5OsVAEP78mfXGFKQ9bGGdtkzrDp-LpnLuCVzcgmpBGIdtpyeZFX9QIq94"
  },
  {
    id: "jameson-vance",
    name: "Jameson Vance",
    title: "Cognitive Science",
    bio: "Jameson is a senior research fellow of cognitive systems. He studies human-machine interface limits, optimal syntax mapping, and the neuroscience of focused deep work environments.",
    avatarImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjybwTRNVdXs_YeJ-K-zzjo1Td-dHBPUTcMI7i121PLJ_DtXdDdHDyD0X8sHysZ7dDx6TFPd78UBmIWTcAz9KWbAaGIJnNYGbUajyt-ot7J8oT5u_gYe4Yfol2oXJrp4bQCSmnIqWksvKVfSNxjBa7-D8uScmVI88xC7f4yF20NJYq_O5MtqVQpEnhWcGUBKptoFakYjYpVrbGirAKYJZ920-DPYG85y7ujNbIJtoE2hskz8eOMg2qoFO-YcA_78Ud7sZXf7L7EjY"
  },
  {
    id: "sarah-jenkins",
    name: "Sarah Jenkins, Ph.D.",
    title: "AI & Ethics",
    bio: "Sarah chairs the Higher Education AI Alignment Council and is an associate professor in computational ethics, examining how large language models are transforming modern academic research and publishing standard practices.",
    avatarImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwP0uEibFNoowK1BhPMqVlx0IQGcot4jTk5E3Zjj6aKxJW3H-dMhyt_NSfZqIOS1cWAxXwxmsXowIUDzJUa9d8ePlqaCOgnfVpQiNsh3vKoicZ9RHCmGO_sleCISxrVdpRVM_cmQh19hgVLZW0EP-FlZ6BVpTfltcij8Em_QtcwAL0a7NRKptydUARDnEvhTL6JTR6bgJoK8C5xhzwDCvsl7wBIBjMhCtZWuMptnNqhlan7vmUSYb0Vo9433MLsKxVLrjei7v9N4I"
  }
];

export const articles: Article[] = [
  {
    id: "structuring-clarity",
    title: "Structuring Clarity: How AI Tools Redefine Deep Learning",
    excerpt: "Beyond simple summarization, large language models offer unprecedented ways to organize, challenge, and reconstruct complex academic material for better retention.",
    category: "AI Tools",
    date: "October 24, 2024",
    readTime: "8 min read",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDg7lFR_Mrfw7uRkQtK3uzZBGPxGx8XoVEME2s7ajppZpCX7dctNO8OaG27u-IdZ2MJ4rPzlCmw7HwaofupGnp2SKQkN0oUjZAytaPWs-zUVxDHf6naTGJTk98CYOJm6l8ILVFeMnH5ZdFzVNcW9nXhnG9RJUiH7UQKdI0kUKpeLqnO3Y7wuD6MHffWJysKWls4gv5jd3fr8Ee-JmIjETFsi8dC6GITUWGuMh-sUmIYOtYabq7ufNPmCNguJAVbZXNJ6sh-yJs-OLA",
    authorId: "elena-rostova",
    tags: ["Deep Learning", "AI Tools", "Cognitive Science", "Study Methodology"],
    content: [
      "The modern learner does not suffer from a lack of information; they suffer from a lack of architecture. When confronted with dense theoretical texts, research papers, or intricate case studies, the initial hurdle is rarely comprehension of individual sentences. The challenge lies in building a mental scaffold to hold those sentences together.",
      "For decades, educational methodology relied on manual outlining—a slow, meticulous process of extracting thesis statements, identifying supporting evidence, and attempting to map relationships on paper. While effective, this process is notoriously inefficient, often leaving students exhausted before the actual phase of deep learning (synthesis and critique) even begins.",
      "Cognitive load theory suggests that our working memory has a limited capacity. When we force learners to simultaneously parse complex syntax, decode unfamiliar vocabulary, and mentally construct a hierarchy of ideas, we quickly overwhelm this capacity.",
      "This is precisely where artificial intelligence, specifically large language models (LLMs), introduces a paradigm shift. By offloading the initial structural analysis to an AI, learners can bypass the friction of basic comprehension and immediately engage with higher-order thinking.",
      "It is a critical mistake to view AI merely as a summarization tool. A summary reduces a text; a synthesis restructures it. When prompted correctly, an AI can dissect a multifaceted argument and present it not just as a shorter paragraph, but as a relational database of concepts."
    ]
  },
  {
    id: "microeconomics-attention",
    title: "The Microeconomics of Attention: Why Focus is the New Currency",
    excerpt: "In an era of infinite information, human attention has become the ultimate scarce resource. We explore the behavioral economics behind digital distractions and how modern learners can build cognitive moats to protect their deep work time.",
    category: "Economics",
    date: "October 24, 2024",
    readTime: "10 min read",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTQaudI5q6h0ePio9pMx8kq9DeC7QpoexPCi_gnlwCEloVECTxFMFbiC9yAoIZWyzcK5EEH-oHCtaGYFsl6Nat4aCQto8GRwFTUZZpKTd2PFFMBFknzwBrZHWqXeeRCvQRrs1LCeGipod36bXgjfVyc_uVbUhQoEu0kl_s7bhaJkLl04-SdQGdwGEhaad5rrqd342fD02ffYc7jATkrYnGbQumn4HqzDzMPU4B2WsnLxkUntLMPHfjnRU8KWsMp2JspxX_hjJL_NM",
    authorId: "elena-rostova",
    tags: ["Deep Work", "Macroeconomics", "Economics"],
    content: [
      "In an era of infinite information, human attention has become the ultimate scarce resource. Standard economic theories often focus on physical commodities or capital. However, behavioral economics highlights that the key bottleneck in the modern information ecosystem is raw attention spans.",
      "Digital platforms have masterfully gamified dopamine feedback systems, creating a hyper-fragmentation of attention that is fundamentally incompatible with the deep, slow-burning cognitive states required for structural understanding and mastery.",
      "By looking through the lens of microeconomics, we can model attention as a finite budget. Every notification, quick click, and background feed is a marginal cost. When digital interfaces reduce transactional frictions to zero, they encourage an hyper-inflation of cognitive switching, leaving the individual attention-bankrupt.",
      "To counter this, modern learners must construct digital and cognitive 'moats.' By actively design spatial learning systems, employing physical medium blockers, and defining strictly single-task workflows, we create a high strategic tariff against attention erosion, safeguarding our highest executive function."
    ]
  },
  {
    id: "syntopical-reading",
    title: "Syntopical Reading: A Framework for Mastering Complex Subjects",
    excerpt: "Moving beyond single-source learning, syntopical reading involves analyzing multiple texts on a single subject to synthesize original insights.",
    category: "Study Tips",
    date: "October 18, 2024",
    readTime: "7 min read",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsDNOpS-1XJBSJDwIyZ9qTAwfqXD9HGDWhCXzCwL2y_SlEl7AW1pAENBNx0ExcRECKETDyGrRHKE5Te1poxs2u8GAUPMgLRBsEDOi3ljP-Ub3O-uR_cyg9goyLg6zZJEyTPbbQl7Swo1nZlhRUBN9E4MQqGHL3NBi3wkSst4d0WMoHRjnfeFRNI0vljhirKllK3RQ457RoH1EAK-SNbaRUMxZO6W2dLgVrZJmp71MQmgcIPXFWURGwWBDYrf1S91xmGa4Ebo1GZho",
    authorId: "jameson-vance",
    tags: ["Notetaking", "Study Tips", "Philosophy"],
    content: [
      "Moving beyond single-source learning, syntopical reading involves analyzing multiple texts on a single subject to synthesize original insights. First popularized by Mortimer Adler, it is the most sophisticated and demanding level of reading available, requiring the student to initiate and moderate a constructive conversation between historic authorities who may have never spoken to each other directly.",
      "The primary step is not reading each book Cover to Cover. Instead, the syntopical reader maps the core conceptual space, identifies the relevant sections across a curated library of ten or twenty books, and translates divergent vocabularies into a unified central terminology.",
      "This process allows the user to clarify the core questions of a field, define the alternative solutions proposed by various schools of thought, and identify holes inside the existing consensus. It is a rigorous, deeply intellectual endeavor that transforms study from passive consumption into active, original research."
    ]
  },
  {
    id: "ethics-llms-academia",
    title: "The Ethics of LLMs in Academic Research",
    excerpt: "As generative AI becomes ubiquitous in higher education, we must establish rigorous frameworks for attribution and intellectual honesty.",
    category: "AI Tools",
    date: "October 12, 2024",
    readTime: "6 min read",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAR7454OSkBbDF5z-FI02BxUdNWr-9jWUpCq9LDdmMk8ka-KwWUEWGE55EY45QfadYhOsc5N95ZLz5x7k-5mdrvXGZ5jwyfVRDsMXLBigjkoXPyYHQunVht_56Ql-INVPsq7MVM0Qx3lqZeqODAHy31HhKqbIiFTSZFKlrog_MERFEm8cENRksNVx168x2-pgKRk3XK7os976WG6MC99PnfTloJQD3jSa_RcNv3wqPOfD19BLiRJkJsGiNd4FsWIqCz9GvWXc2s0Hk",
    authorId: "sarah-jenkins",
    tags: ["Deep Learning", "AI Tools", "Philosophy"],
    content: [
      "As generative AI becomes ubiquitous in higher education, we must establish rigorous frameworks for attribution and intellectual honesty. The speed and convenience of large language models introduce an ethical gray-zone: when a machine structures a thought, who holds the ultimate copyright of the insight?",
      "To maintain scholarly standard, we must clarify the boundaries between cognitive assistance and pure automation. Generative synthesis can expose hidden contradictions and summarize extensive corpuses, but it can also hallucinate historical citations or flatten out critical nuances.",
      "Academic institutions must respond by defining standard guidelines of transparent attribution. Utilizing generative engines is not a breach of honesty in itself, provided that authors openly detail their interaction schemas, reference original data nodes, and keep strict accountability for every finalized deduction."
    ]
  },
  {
    id: "cognitive-architecture",
    title: "The Cognitive Architecture of Deep Focus",
    excerpt: "An exploration into how modern students can reconstruct their physical and digital environments to foster flow states, drawing on recent neurobiological research.",
    category: "Study Tips",
    date: "October 20, 2024",
    readTime: "8 min read",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPuf2Dvd3tIU2eUQppvJFCMhEx3VBYZJewnnpxKL3eQSovgHNt_aYShjaZDyvA3GkqbrdRomLjaL6cVMtEM-Phn2Y4Adh-YTjrpa8_-TTdo8usZyIlSHRQyXYq8AG3PCuuH1fPjdRFlBLgIBJ_KpWoWFg6LHP5W8nSjZQdRK--wCKxolfpoMFDTgK8WtB-AP9umRfkGN54l8chDWV5FP7DufvDexoypLZYXgLRmjkif9CnnLh6AFc_c3O4g4QZeUakodnRTbqgXkM",
    authorId: "elena-rostova",
    tags: ["Deep Work", "Study Tips", "Cognitive Science"],
    content: [
      "To build a robust study environment in the 21st century, we must study the neurochemistry of attention. A structured approach to our spatial layout dictates whether our brain initiates active processing or falls victim to immediate distraction.",
      "Recent fMRI research shows that visual distractions draw energy from the prefrontal cortex even when we actively try to ignore them. Minimizing sensory clutter in our reading corners literally unlocks executive bandwidth, allowing the brain to devote its resources to complex conceptual mappings.",
      "Furthermore, the transition to deep focus is marked by a delay phase. Our focus does not click on instantly like a switch; rather, it takes 15 to 25 minutes of continuous task engagement to construct the complex mental states associated with high flow. Creating systems to safeguard this warm-up phase determines whether deep focus can occur at all."
    ],
    featured: true
  },
  {
    id: "leveraging-llms",
    title: "Leveraging LLMs for Critical Analysis",
    excerpt: "Soft, flowing interfaces of technological integration. A guide to framing Socratic checks with generative backends to audit core premises and challenge structural biases.",
    category: "AI Tools",
    date: "October 15, 2024",
    readTime: "5 min read",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmovfphQmnwSP6H1CzjVTB36j_a4n92irpynhVyW18OHZeSuSRubNtEZkricB7B_C4Gn62E_7oxx9-Dm-DP0J8GPsZ2MDHEOGrbGtbYjlDy3QDRcUYSpEiAaJmMDQBLTlz8MCwhxbwFh6dcZBaWah0VTWfHqNx2DlJAtZquxVsBFwCYp56uWZTQbFb9B5eKP188rHEg1Pxuj6mjQ4N3ddb5k7O5TygI1AEL9ndoG6TQlNVvASI9HQwO6eoci6KljbtJfLO1yz55TQ",
    authorId: "sarah-jenkins",
    tags: ["AI Tools", "Deep Learning", "Prompt Engineering"],
    content: [
      "When we treat large language models as collaborative sparring partners, we unlock deep critiquing capacities. Beyond summarizing articles, the true academic leverage of generative tools is the rigorous stress-testing of structural assumptions.",
      "By prompting an LLM to take an adversarial stance, students can systematically search for internal biases, logical fallacies, or overlooked variables inside their own research papers. It is a form of digital peer review that elevates critical thinking.",
      "The art lies in the prompt alignment. Design prompts that force the engine to detail underlying premises, map alternative hypotheses, and critique its own reasoning steps. This converts generative AI from an answer machine into an intellectual catalyst."
    ],
    featured: true
  },
  {
    id: "macro-trends",
    title: "Macro-Trends Decoded for Undergraduates",
    excerpt: "A macro focus on classic economic structures and how physical indicators translate to online environments. Deconstructing trends in dynamic attention markets.",
    category: "Economics",
    date: "October 10, 2024",
    readTime: "12 min read",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNUTYmdIekodBqDhla3xV317JG8UCJ9HDSOnr6kMEp0uoD0S1g_VnBxiSD_4IHywVI2A2_cDQjYt-IT6ItKnbGCdTrAUcar0yL-EES6oR-6wrUNc45_M-bgfmAME2xmUo6lfnbQKtX38ih4VGrcefvC5GVhdsXgq06WrdRdo_Tkz8IJA2oD0_CEowyesYwnelgtcryWG0-em4BuGKQb6BEEXUhJC6v_4NTla_03n1XzjSLanOtr0YUc-QZQX_2wFpk3g-KFuHbzBE",
    authorId: "elena-rostova",
    tags: ["Macroeconomics", "Economics"],
    content: [
      "Deconstructing global economic indicators shouldn't feel like navigating a maze. For undergraduates, the challenge is mapping massive macro-theories—like trade flows, monetary policy, and currency curves—onto tangible daily observations.",
      "Today's macroeconomics is deeply tied to digital networking, where attention and digital data serve as silent liquid currents influencing capital investments and corporate moats.",
      "We explore the connection between classic market theories and modern high-frequency trading dynamics, helping students build an intuitive, robust economic lens for the digital landscape."
    ],
    featured: true
  },
  {
    id: "architecture-notetaking",
    title: "The Architecture of Note-Taking in the Digital Era",
    excerpt: "Moving beyond linear text to build interconnected personal knowledge management systems. We look at tools, graph databases, and memory consolidation frameworks.",
    category: "Study Tips",
    date: "September 29, 2024",
    readTime: "9 min read",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDit7_s_jHEWVJqUiQOiSa8lFoevocutZ_lFiTQz_9gcocArFbNCmRAHzpwuLUHDPvSOHbdTlM9m6dGH446lK0TTgRBMTwPcn1HVcwykvgQhjScsp1j8Ta1ilQ0W_pUTl5K_KKNY9ujIjxQt_FrCOXcsQjdfhcoUOWptf9AvxC4U_58mL_Yc-Pspo5AYztYebBB4Ns7bUSZeDcPGu2JaJg_Phu3ZylQzxZZD-qIf-grZ0jHawgXxjaANXdvg0Wu-x-RzOSJGKtU6pw",
    authorId: "jameson-vance",
    tags: ["Notetaking", "Study Tips", "Deep Work"],
    content: [
      "Traditional linear note-taking is a relic of paper constraints. In the digital workspace, we have the technological capability to build multidimensional, personal knowledge maps that match the associative structure of the human brain.",
      "By using modern graph-based note systems, we can link insights bidirectionally. Every note becomes a node in an evolving, organic network of personal wisdom, exposing hidden associations and accelerating original conceptual work."
    ]
  },
  {
    id: "behavioral-anomalies",
    title: "Understanding Behavioral Anomalies in Modern Markets",
    excerpt: "Why rational actor theory fails when exposed to the high-frequency information environment. We cover decision fatigue, algorithmic biases, and game theory dynamics.",
    category: "Economics",
    date: "September 14, 2024",
    readTime: "11 min read",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcqSsBajdcyeq9S8nHvz6Q_FTVUukhQXg2eL0ouyqmng6jfsbeuUDw8mxFZF3R-KfIvMZHiUgKS-fO04a7uX61PeYqLyai11-WqHeCHk8gaO6qUnXGbzv2fnduZthpCFxDy52nZReeGB87yjncQb0PLDhmoJMYs6F5P-3mSITo504L_IMxsFoKhcNhyQKtR1CsBEISglGaBkXyzj_5oxR_xjgBXhk_xBvSpYgAXSZ1kujYwdwdwwGgudx1nxgEiwRVKIN6DQ9K6N0",
    authorId: "jameson-vance",
    tags: ["Economics", "Macroeconomics"],
    content: [
      "Standard economics hinges on the rational actor hypothesis. Yet, the high-frequency stream of the modern information ecosystem induces profound decision fatigue, prompting systematic behavioral anomalies.",
      "We trace how algorithmic amplification of specific market headlines overrides classical value valuations, leading to high-magnitude bubbles and rapid system panics that defy clean mathematical equilibrium modeling."
    ]
  },
  {
    id: "curating-essential-texts",
    title: "Curating the Essential Texts: A Primer for Grad Students",
    excerpt: "Selecting foundational reading materials to build a robust academic framework. A taxonomy of texts across economics, cognitive sciences, and prompt synthesis.",
    category: "Library",
    date: "September 04, 2024",
    readTime: "10 min read",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDI3825RFjQF2O7ko6onOAPFsu9v0LaXOBY0eDltKaXXxSWUS_UgMp7t7r9uQ-idBitGdFnRKByxJQ0O08i1FXF77aVEQb_NJjfARXrcPbUakZrOh4O4awxV5gipO2JJRnVyP0IUyhE_cGWOOQaHQUP2VLYiXYfnALM2i9JK09L-0_I6OQgsIXSupyFh1mF8w1hJUo0cmgpe4xp3ywoLukt5ErcU4t41xhacWxX8p0uao04V2yTTzKwBcLGKdraJ1OpzSV9gatVe_Y",
    authorId: "sarah-jenkins",
    tags: ["Philosophy", "Study Tips", "Notetaking"],
    content: [
      "A graduate career can succeed or founder based on literature curation. Rather than reading indiscriminately, high-level scholars must carefully select foundational and critical pivot-point texts.",
      "This guide details a strict taxonomy of canonical writings across behavioral sciences, macroeconomics, and prompt design, teaching students how to synthesize historical foundations with active digital systems."
    ]
  }
];

export const topics: Topic[] = [
  {
    id: "study-tips",
    name: "Study Tips",
    articleCount: 24,
    iconName: "menu_book",
    description: "Evidence-based learning techniques, cognitive optimization, and time management strategies for rigorous academic pursuits.",
    tagValue: "Study Tips"
  },
  {
    id: "economics",
    name: "Economics",
    articleCount: 18,
    iconName: "trending_up",
    description: "Macroeconomic trends, microeconomic principles, and analytical perspectives on global financial systems.",
    tagValue: "Economics"
  },
  {
    id: "ai-tools",
    name: "AI Tools",
    articleCount: 32,
    iconName: "smart_toy",
    description: "Navigating the intersection of artificial intelligence and academia, featuring practical applications and ethical considerations.",
    tagValue: "AI Tools"
  },
  {
    id: "productivity",
    name: "Productivity",
    articleCount: 15,
    iconName: "timer",
    description: "Systems, workflows, and philosophical approaches to meaningful work and deep focus in a distracted world.",
    tagValue: "Deep Work"
  },
  {
    id: "student-income",
    name: "Student Income",
    articleCount: 12,
    iconName: "payments",
    description: "Financial literacy, sustainable side-hustles, and strategic investment insights tailored for the student demographic.",
    tagValue: "Notetaking"
  },
  {
    id: "career-skills",
    name: "Career Skills",
    articleCount: 27,
    iconName: "work",
    description: "Professional development, networking strategies, and the cultivation of soft skills necessary for post-graduate success.",
    tagValue: "Philosophy"
  }
];
