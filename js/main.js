const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinksWrapper = document.querySelector("[data-nav-links]");
const navRouteButtons = Array.from(document.querySelectorAll("[data-route]"));
const pagePanels = Array.from(document.querySelectorAll("[data-page]"));
const quickJumpButtons = Array.from(document.querySelectorAll("[data-go-page]"));
const openContactButtons = Array.from(document.querySelectorAll("[data-open-contact]"));
const closeContactButtons = Array.from(document.querySelectorAll("[data-close-contact]"));
const contactModal = document.querySelector("[data-contact-modal]");
const contactForm = document.querySelector("[data-contact-form]");
const submitButton = document.querySelector("[data-submit-btn]");
const formStatus = document.querySelector("[data-form-status]");
const i18nPlaceholderNodes = Array.from(document.querySelectorAll("[data-i18n-placeholder]"));
const year = document.querySelector("[data-year]");
const languagePicker = document.querySelector("[data-language-picker]");
const languageToggle = document.querySelector("[data-language-toggle]");
const languageOptions = Array.from(document.querySelectorAll("[data-lang-option]"));
const currentLanguageLabel = document.querySelector("[data-current-language]");
const i18nNodes = Array.from(document.querySelectorAll("[data-i18n]"));
const teamPortraits = Array.from(document.querySelectorAll(".team-portrait img"));

let currentLanguage = "en";
let recaptchaToken = "";

const translations = {
  en: {
    "brand.name": "InferlexAI",
    "a11y.skip": "Skip to content",
    "nav.introduction": "Platform",
    "nav.services": "Capabilities",
    "nav.approach": "Workflow",
    "nav.responsible": "Responsible AI",
    "nav.contact": "Contact",
    "common.partner": "Discuss a Pilot",
    "common.explore": "Explore Capabilities",
    "intro.heroEyebrow": "GenAI marketing for cross-border commerce",
    "intro.heroTitle": "Turn product knowledge into market-ready content.",
    "intro.heroCopy": "Create localized product listings, ad copy, social posts, and AI-persona video concepts—guided by customer insight and a human review loop.",
    "intro.visualListing": "Product listing",
    "intro.visualSocial": "Social content",
    "intro.visualVideo": "Video concept",
    "intro.panelKicker": "One product brief",
    "intro.panelTitle": "A clearer path from product details to localized marketing content.",
    "intro.panelCopy": "Shape the audience and message, adapt content to the destination market, then review before publishing.",
    "intro.profileEyebrow": "Built for ambitious SMEs",
    "intro.profileTitle": "Make overseas marketing more accessible to the teams building great products.",
    "intro.profileCopy": "InferlexAI helps cross-border businesses turn product information into culturally aware marketing content. Our GenAI approach combines customer-profile reasoning, domain context, localization, and review—so teams can create with more clarity and control.",
    "project.eyebrow": "Anonymized project context",
    "project.title": "A connected workflow for product operations and overseas marketing.",
    "project.copy": "A hardware-trading SME project brings together digital product presentation, product and order workflows, and AI-assisted marketing content. This describes project scope—not measured results or a claim that every capability is already productized.",
    "project.link": "See the workflow",
    "project.stage1": "Product details",
    "project.stage2": "Localized content",
    "project.stage3": "Human review",
    "services.eyebrow": "Content capabilities",
    "services.title": "One product brief. A complete set of marketing building blocks.",
    "services.card1Title": "Product listings",
    "services.card1Copy": "Turn product attributes and selling points into clear, market-aware listing content.",
    "services.card2Title": "Ad copy",
    "services.card2Copy": "Explore audience-specific angles and campaign messaging grounded in the product brief.",
    "services.card3Title": "Social content",
    "services.card3Copy": "Adapt post concepts and creative direction to the tone and format of each destination channel.",
    "services.card4Title": "AI-persona video concepts",
    "services.card4Copy": "Develop short-video scripts and concepts for human review and production with AI-generated media tools.",
    "services.note": "Content can be tailored to the conventions of selected marketplaces and social channels. Availability and publishing integrations depend on project scope.",
    "approach.eyebrow": "Workflow",
    "approach.title": "A thoughtful workflow from product facts to market-ready creative.",
    "approach.step1": "01 · Understand",
    "approach.step1Title": "Start with the product",
    "approach.step1Copy": "Organize product attributes, differentiators, and source information before drafting content.",
    "approach.step2": "02 · Infer",
    "approach.step2Title": "Shape the audience and angle",
    "approach.step2Copy": "Form a customer-profile hypothesis and selling angle using the available product and market context.",
    "approach.step3": "03 · Create",
    "approach.step3Title": "Localize the content",
    "approach.step3Copy": "Draft channel-aware listings, ads, social content, and short-video concepts for review.",
    "approach.step4": "04 · Refine",
    "approach.step4Title": "Review and learn",
    "approach.step4Copy": "Keep people in control and use available content feedback to inform future customer and message hypotheses.",
    "approach.note": "Channel availability, data access, and automation are confirmed for each engagement; this workflow does not imply live integrations.",
    "responsible.eyebrow": "Responsible GenAI",
    "responsible.title": "Useful creative starts with trustworthy inputs and human judgment.",
    "responsible.copy": "AI can accelerate content development. Product owners remain responsible for verifying claims, reviewing outputs, and approving publication.",
    "responsible.m1Title": "Human review",
    "responsible.m1Copy": "Review and approve AI-assisted content before it is published.",
    "responsible.m2Title": "Grounded claims",
    "responsible.m2Copy": "Check product statements against source information; do not invent specifications or promises.",
    "responsible.m3Title": "Channel awareness",
    "responsible.m3Copy": "Check the current requirements and conventions of each destination channel.",
    "responsible.m4Title": "Media transparency",
    "responsible.m4Copy": "Consider disclosure and watermarking options for AI-generated media where appropriate.",
    "contact.eyebrow": "Build with InferlexAI",
    "contact.title": "Ready to take your products to new markets?",
    "contact.copy": "Tell us about your products, target markets, and content workflow. We’ll explore where GenAI can support your team.",
    "team.eyebrow": "Our Team",
    "team.title": "Meet the people building InferlexAI.",
    "team.copy": "A multidisciplinary team combining strategy, AI research, and production engineering.",
    "team.joanne.role": "CEO",
    "team.joanne.bio": "M.Sc. in Economics from the University of Edinburgh and M.S. in Computer Science from Georgia Tech. Leads company strategy and product direction, focusing on tailoring the right-fit GenAI products to each enterprise's real workflows and business goals.",
    "team.junxiong.role": "Principal Scientist",
    "team.junxiong.bio": "PhD in Operations Management from USC Marshall and a bachelor's degree in Management from Shanghai Jiao Tong University. Leads matching, pricing, mechanism design, strategy switching, and ROI methodology.",
    "team.kafai.role": "CTO",
    "team.kafai.bio": "Master's in Artificial Intelligence from The Hong Kong Polytechnic University. Delivers NLP and LLM solutions for enterprise and banking clients, with a focus on AI-generated video.",
    "team.leonardo.role": "Principal Engineer",
    "team.leonardo.bio": "Bachelor's degree in Computer Science from The Chinese University of Hong Kong. Production AI experience across computer vision, Agentic GenAI, and AWS- and Azure-based RAG. Leads edge-computing pipelines and the LLM decision layer.",
    "footer.copy": "All rights reserved.",
    "form.title": "Contact Us",
    "form.name": "Name*",
    "form.email": "Email*",
    "form.mobile": "Mobile",
    "form.titleLabel": "Title",
    "form.company": "Company",
    "form.message": "Message*",
    "form.submit": "Submit",
    "form.namePh": "Name*",
    "form.emailPh": "Email*",
    "form.mobilePh": "Mobile",
    "form.titlePh": "Title",
    "form.companyPh": "Company",
    "form.messagePh": "Message*",
    "form.statusNeedCaptcha": "Please complete the \"I'm not a robot\" test.",
    "form.statusMissing": "Please fill in all required fields.",
    "form.statusSending": "Sending...",
    "form.statusSuccess": "Thanks. Your message has been sent successfully.",
    "form.statusError": "Send failed. Please try again in a moment."
  },
  "zh-CN": {
    "brand.name": "英智元",
    "a11y.skip": "跳转到主要内容",
    "nav.introduction": "平台",
    "nav.services": "内容能力",
    "nav.approach": "工作流程",
    "nav.responsible": "负责任的 AI",
    "nav.contact": "联系",
    "common.partner": "洽谈试点",
    "common.explore": "查看内容能力",
    "intro.heroEyebrow": "面向跨境电商的生成式 AI 营销",
    "intro.heroTitle": "将产品知识转化为适配目标市场的营销内容。",
    "intro.heroCopy": "生成本地化商品详情、广告文案、社交内容与 AI Persona 短视频创意，并结合客户洞察与人工审核。",
    "intro.visualListing": "商品详情",
    "intro.visualSocial": "社交内容",
    "intro.visualVideo": "视频创意",
    "intro.panelKicker": "从一份产品资料开始",
    "intro.panelTitle": "让产品信息更顺畅地转化为本地化营销内容。",
    "intro.panelCopy": "梳理受众与传播角度，按目标市场调整内容，并在发布前进行审核。",
    "intro.profileEyebrow": "为有抱负的中小企业而设计",
    "intro.profileTitle": "让优秀产品团队更容易开展海外营销。",
    "intro.profileCopy": "InferlexAI 帮助跨境企业将产品信息转化为兼顾文化语境的营销内容。我们的生成式 AI 方法结合客户画像推理、领域知识、本地化与人工审核，让团队更清晰、更可控地创作。",
    "project.eyebrow": "匿名项目场景",
    "project.title": "连接产品运营与海外营销的工作流程。",
    "project.copy": "一个五金贸易中小企业项目涉及数字化产品展示、产品与订单流程，以及 AI 辅助营销内容。此处描述的是项目范围，并非效果数据，也不代表所有能力均已产品化。",
    "project.link": "查看工作流程",
    "project.stage1": "产品资料",
    "project.stage2": "本地化内容",
    "project.stage3": "人工审核",
    "services.eyebrow": "内容能力",
    "services.title": "一份产品资料，构建完整的营销内容素材。",
    "services.card1Title": "商品详情",
    "services.card1Copy": "将产品属性与卖点整理为清晰、贴合市场语境的商品详情内容。",
    "services.card2Title": "广告文案",
    "services.card2Copy": "基于产品资料，探索面向不同受众的营销角度与广告表达。",
    "services.card3Title": "社交内容",
    "services.card3Copy": "根据目标渠道的语气与格式，调整社交帖文创意与表达方式。",
    "services.card4Title": "AI Persona 短视频创意",
    "services.card4Copy": "生成短视频脚本与创意，供人工审核并使用 AI 媒体工具制作。",
    "services.note": "内容可按选定电商平台与社交渠道的规范调整。渠道支持及发布集成需按项目范围确认。",
    "approach.eyebrow": "工作流程",
    "approach.title": "从产品事实出发，逐步形成适配市场的创意内容。",
    "approach.step1": "01 · 理解",
    "approach.step1Title": "从产品开始",
    "approach.step1Copy": "在撰写内容前，整理产品属性、差异化特点与来源资料。",
    "approach.step2": "02 · 推理",
    "approach.step2Title": "梳理受众与传播角度",
    "approach.step2Copy": "结合现有产品与市场信息，形成客户画像假设和产品卖点角度。",
    "approach.step3": "03 · 创作",
    "approach.step3Title": "生成本地化内容",
    "approach.step3Copy": "起草适配渠道形式的商品详情、广告、社交内容与短视频创意，供审核。",
    "approach.step4": "04 · 优化",
    "approach.step4Title": "审核并持续学习",
    "approach.step4Copy": "由人工把关，并在获得内容反馈后用于完善未来的客户画像与传播假设。",
    "approach.note": "渠道可用性、数据访问与自动化范围需逐项确认；此流程不代表已有实时平台集成。",
    "responsible.eyebrow": "负责任地使用生成式 AI",
    "responsible.title": "可信的创意始于可靠资料与人的判断。",
    "responsible.copy": "AI 可以加快内容创作。产品方仍需核实产品描述、审核生成内容并批准发布。",
    "responsible.m1Title": "人工审核",
    "responsible.m1Copy": "AI 辅助生成的内容须经审核批准后再发布。",
    "responsible.m2Title": "以事实为依据",
    "responsible.m2Copy": "对照来源资料检查产品描述，不虚构规格或承诺。",
    "responsible.m3Title": "遵循渠道规范",
    "responsible.m3Copy": "核实各目标渠道当前适用的要求与内容规范。",
    "responsible.m4Title": "媒体透明度",
    "responsible.m4Copy": "视情况考虑对 AI 生成媒体进行标识或添加水印。",
    "contact.eyebrow": "与英智元共建",
    "contact.title": "准备好将产品带入新的市场了吗？",
    "contact.copy": "告诉我们你的产品、目标市场与内容流程，一起探讨生成式 AI 如何支持你的团队。",
    "team.eyebrow": "团队成员",
    "team.title": "认识共建 InferlexAI 的团队。",
    "team.copy": "团队融合战略、人工智能研究与生产级工程能力。",
    "team.joanne.role": "首席执行官（CEO）",
    "team.joanne.bio": "爱丁堡大学经济学硕士、乔治亚理工学院计算机科学硕士。主导公司战略与产品方向，专注于结合企业真实业务流程与商业目标，为客户定制最契合的生成式 AI 产品方案。",
    "team.junxiong.role": "首席科学家",
    "team.junxiong.bio": "南加州大学马歇尔商学院运营管理博士，上海交通大学管理学学士。负责匹配、定价、机制设计、策略切换及投资回报率（ROI）方法。",
    "team.kafai.role": "首席技术官（CTO）",
    "team.kafai.bio": "香港理工大学人工智能硕士。为企业及银行客户提供自然语言处理（NLP）与大语言模型（LLM）解决方案，专注于 AI 生成视频领域。",
    "team.leonardo.role": "首席工程师",
    "team.leonardo.bio": "香港中文大学计算机科学学士。拥有生产级 AI 经验，涵盖计算机视觉、代理式生成式 AI（Agentic GenAI），以及基于 AWS 和 Azure 的检索增强生成（RAG）技术；负责边缘计算管线及 LLM 决策层。",
    "footer.copy": "保留所有权利。",
    "form.title": "联系我们",
    "form.name": "姓名*",
    "form.email": "邮箱*",
    "form.mobile": "手机",
    "form.titleLabel": "职位",
    "form.company": "公司",
    "form.message": "留言*",
    "form.submit": "提交",
    "form.namePh": "姓名*",
    "form.emailPh": "邮箱*",
    "form.mobilePh": "手机",
    "form.titlePh": "职位",
    "form.companyPh": "公司",
    "form.messagePh": "请输入需求内容*",
    "form.statusNeedCaptcha": "请先完成“我不是机器人”验证。",
    "form.statusMissing": "请填写所有必填项。",
    "form.statusSending": "正在发送...",
    "form.statusSuccess": "感谢提交，信息已成功发送。",
    "form.statusError": "发送失败，请稍后重试。"
  },
  "zh-TW": {
    "brand.name": "英智元",
    "a11y.skip": "跳至主要內容",
    "nav.introduction": "平台",
    "nav.services": "內容能力",
    "nav.approach": "工作流程",
    "nav.responsible": "負責任的 AI",
    "nav.contact": "聯絡",
    "common.partner": "洽談試點",
    "common.explore": "查看內容能力",
    "intro.heroEyebrow": "面向跨境電商的生成式 AI 行銷",
    "intro.heroTitle": "將產品知識轉化為適配目標市場的行銷內容。",
    "intro.heroCopy": "生成在地化商品詳情、廣告文案、社群內容與 AI Persona 短影音創意，並結合客戶洞察與人工審核。",
    "intro.visualListing": "商品詳情",
    "intro.visualSocial": "社群內容",
    "intro.visualVideo": "影片創意",
    "intro.panelKicker": "從一份產品資料開始",
    "intro.panelTitle": "讓產品資訊更順暢地轉化為在地化行銷內容。",
    "intro.panelCopy": "梳理受眾與溝通角度，按目標市場調整內容，並在發布前進行審核。",
    "intro.profileEyebrow": "為有抱負的中小企業而設",
    "intro.profileTitle": "讓優秀產品團隊更容易開展海外行銷。",
    "intro.profileCopy": "InferlexAI 協助跨境企業將產品資訊轉化為兼顧文化語境的行銷內容。我們的生成式 AI 方法結合客戶輪廓推理、領域知識、在地化與審核，讓團隊更清晰、更可控地創作。",
    "project.eyebrow": "匿名專案情境",
    "project.title": "連結產品營運與海外行銷的工作流程。",
    "project.copy": "一項五金貿易中小企業專案涉及數位化產品展示、產品與訂單流程，以及 AI 輔助行銷內容。此處描述的是專案範圍，並非成效數據，也不代表所有能力均已產品化。",
    "project.link": "查看工作流程",
    "project.stage1": "產品資料",
    "project.stage2": "在地化內容",
    "project.stage3": "人工審核",
    "services.eyebrow": "內容能力",
    "services.title": "一份產品資料，構建完整的行銷內容素材。",
    "services.card1Title": "商品詳情",
    "services.card1Copy": "將產品屬性與賣點整理為清晰、貼合市場語境的商品詳情內容。",
    "services.card2Title": "廣告文案",
    "services.card2Copy": "基於產品資料，探索面向不同受眾的行銷角度與廣告表達。",
    "services.card3Title": "社群內容",
    "services.card3Copy": "根據目標渠道的語氣與格式，調整社群貼文創意與表達方式。",
    "services.card4Title": "AI Persona 短影音創意",
    "services.card4Copy": "生成短影音腳本與創意，供人工審核並使用 AI 媒體工具製作。",
    "services.note": "內容可按選定電商平台與社群渠道的規範調整。渠道支援及發布整合需按專案範圍確認。",
    "approach.eyebrow": "工作流程",
    "approach.title": "從產品事實出發，逐步形成適配市場的創意內容。",
    "approach.step1": "01 · 理解",
    "approach.step1Title": "從產品開始",
    "approach.step1Copy": "撰寫內容前，先整理產品屬性、差異化特點與來源資料。",
    "approach.step2": "02 · 推理",
    "approach.step2Title": "梳理受眾與溝通角度",
    "approach.step2Copy": "結合現有產品與市場資訊，形成客戶輪廓假設與產品賣點角度。",
    "approach.step3": "03 · 創作",
    "approach.step3Title": "生成在地化內容",
    "approach.step3Copy": "起草適配渠道形式的商品詳情、廣告、社群內容與短影音創意，供審核。",
    "approach.step4": "04 · 優化",
    "approach.step4Title": "審核並持續學習",
    "approach.step4Copy": "由人工把關，並在取得內容回饋後用於完善未來的客戶輪廓與溝通假設。",
    "approach.note": "渠道可用性、資料存取與自動化範圍需逐項確認；此流程不代表已有即時平台整合。",
    "responsible.eyebrow": "負責任地使用生成式 AI",
    "responsible.title": "可信的創意始於可靠資料與人的判斷。",
    "responsible.copy": "AI 可以加快內容創作。產品方仍需核實產品描述、審核生成內容並批准發布。",
    "responsible.m1Title": "人工審核",
    "responsible.m1Copy": "AI 輔助生成的內容須經審核批准後再發布。",
    "responsible.m2Title": "以事實為依據",
    "responsible.m2Copy": "對照來源資料檢查產品描述，不虛構規格或承諾。",
    "responsible.m3Title": "遵循渠道規範",
    "responsible.m3Copy": "核實各目標渠道目前適用的要求與內容規範。",
    "responsible.m4Title": "媒體透明度",
    "responsible.m4Copy": "視情況考慮對 AI 生成媒體進行標示或加上浮水印。",
    "contact.eyebrow": "與英智元共建",
    "contact.title": "準備好將產品帶進新的市場了嗎？",
    "contact.copy": "告訴我們你的產品、目標市場與內容流程，一起探討生成式 AI 如何支援你的團隊。",
    "team.eyebrow": "團隊成員",
    "team.title": "認識共同打造 InferlexAI 的團隊。",
    "team.copy": "團隊融合策略、人工智慧研究與生產級工程能力。",
    "team.joanne.role": "執行長（CEO）",
    "team.joanne.bio": "愛丁堡大學經濟學碩士、喬治亞理工學院計算機科學碩士。主導公司策略與產品方向，專注於結合企業真實業務流程與商業目標，為客戶客製最適合的生成式 AI 產品方案。",
    "team.junxiong.role": "首席科學家",
    "team.junxiong.bio": "南加州大學馬歇爾商學院營運管理博士，上海交通大學管理學學士。負責配對、定價、機制設計、策略轉換及投資報酬率（ROI）方法。",
    "team.kafai.role": "技術長（CTO）",
    "team.kafai.bio": "香港理工大學人工智慧碩士。為企業及銀行客戶提供自然語言處理（NLP）與大型語言模型（LLM）解決方案，專注於 AI 生成影片領域。",
    "team.leonardo.role": "首席工程師",
    "team.leonardo.bio": "香港中文大學計算機科學學士。具備生產級 AI 經驗，涵蓋電腦視覺、代理式生成式 AI（Agentic GenAI），以及基於 AWS 和 Azure 的檢索增強生成（RAG）技術；負責邊緣運算管線及 LLM 決策層。",
    "footer.copy": "版權所有。",
    "form.title": "聯絡我們",
    "form.name": "姓名*",
    "form.email": "電郵*",
    "form.mobile": "手機",
    "form.titleLabel": "職稱",
    "form.company": "公司",
    "form.message": "訊息*",
    "form.submit": "提交",
    "form.namePh": "姓名*",
    "form.emailPh": "電郵*",
    "form.mobilePh": "手機",
    "form.titlePh": "職稱",
    "form.companyPh": "公司",
    "form.messagePh": "請輸入需求內容*",
    "form.statusNeedCaptcha": "請先完成「我不是機器人」驗證。",
    "form.statusMissing": "請填寫所有必填欄位。",
    "form.statusSending": "正在傳送...",
    "form.statusSuccess": "感謝提交，訊息已成功送出。",
    "form.statusError": "傳送失敗，請稍後再試。"
  }
};

const recipientChars = [99, 111, 100, 101, 46, 109, 101, 109, 111, 46, 98, 111, 120, 43, 105, 110, 102, 101, 114, 108, 101, 120, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109];
const recipientEmail = String.fromCharCode(...recipientChars);

const currentYear = new Date().getFullYear();
if (year) year.textContent = String(currentYear);

teamPortraits.forEach((image) => {
  const markImageLoaded = () => image.parentElement?.classList.add("has-image");
  if (image.complete && image.naturalWidth > 0) {
    markImageLoaded();
  } else {
    image.addEventListener("load", markImageLoaded, { once: true });
  }
});

const t = (key) => {
  const dictionary = translations[currentLanguage] || translations.en;
  return dictionary[key] || translations.en[key] || "";
};

const setFormStatus = (key, state = "") => {
  if (!formStatus) return;
  formStatus.textContent = t(key);
  formStatus.classList.remove("is-success", "is-error");
  if (state) {
    formStatus.classList.add(state);
  }
};

const updateSubmitState = () => {
  if (!submitButton) return;
  submitButton.disabled = recaptchaToken.length === 0;
};

const closeMobileMenu = () => {
  if (!navToggle || !navLinksWrapper) return;
  navToggle.setAttribute("aria-expanded", "false");
  navLinksWrapper.classList.remove("is-open");
  document.body.classList.remove("nav-open");
};

const syncHeader = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

const revealInPanel = (panel) => {
  panel.querySelectorAll(".reveal").forEach((node) => {
    node.classList.add("is-visible");
  });
};

const hydratePanelVideos = (panel) => {
  const videos = Array.from(panel.querySelectorAll("video"));
  videos.forEach((video) => {
    if (!(video instanceof HTMLVideoElement)) return;
    video.muted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.preload = "metadata";
    if (video.readyState < 1) {
      video.load();
    }
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        video.controls = true;
      });
    }
  });
};

const setActivePage = (route, updateHash = true) => {
  const target = pagePanels.find((panel) => panel.dataset.page === route) || pagePanels[0];
  pagePanels.forEach((panel) => {
    const active = panel === target;
    panel.classList.toggle("is-active", active);
    panel.hidden = !active;
  });
  navRouteButtons.forEach((button) => {
    const active = button.dataset.route === target.dataset.page;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  revealInPanel(target);
  hydratePanelVideos(target);
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (updateHash) {
    window.location.hash = target.dataset.page;
  }
  closeMobileMenu();
};

const applyLanguage = (lang) => {
  currentLanguage = translations[lang] ? lang : "en";
  i18nNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (!key) return;
    node.textContent = t(key);
  });
  i18nPlaceholderNodes.forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (!(node instanceof HTMLInputElement || node instanceof HTMLTextAreaElement)) return;
    if (!key) return;
    node.placeholder = t(key);
  });
  if (currentLanguageLabel) {
    currentLanguageLabel.textContent = currentLanguage === "en" ? "EN" : currentLanguage === "zh-CN" ? "简体" : "繁體";
  }
  document.documentElement.lang = currentLanguage;
  localStorage.setItem("inferlexai_lang", currentLanguage);
};

const closeLanguageMenu = () => {
  if (!languagePicker || !languageToggle) return;
  languagePicker.classList.remove("is-open");
  languageToggle.setAttribute("aria-expanded", "false");
};

const openContactModal = () => {
  if (!contactModal) return;
  contactModal.classList.add("is-open");
  contactModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("nav-open");
};

const closeContactModal = () => {
  if (!contactModal) return;
  contactModal.classList.remove("is-open");
  contactModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("nav-open");
};

window.inferlexaiRecaptchaDone = (token) => {
  recaptchaToken = token || "";
  updateSubmitState();
  if (formStatus) {
    formStatus.textContent = "";
    formStatus.classList.remove("is-success", "is-error");
  }
};

window.inferlexaiRecaptchaExpired = () => {
  recaptchaToken = "";
  updateSubmitState();
};

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

if (navToggle && navLinksWrapper) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinksWrapper.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("nav-open", !isOpen);
  });
}

navRouteButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const route = button.dataset.route;
    if (!route) return;
    setActivePage(route);
  });
});

quickJumpButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const route = button.dataset.goPage;
    if (!route) return;
    setActivePage(route);
  });
});

openContactButtons.forEach((button) => {
  button.addEventListener("click", openContactModal);
});

closeContactButtons.forEach((button) => {
  button.addEventListener("click", closeContactModal);
});

if (languageToggle && languagePicker) {
  languageToggle.addEventListener("click", () => {
    const isOpen = languagePicker.classList.toggle("is-open");
    languageToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

languageOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const lang = option.dataset.langOption;
    if (!lang) return;
    applyLanguage(lang);
    closeLanguageMenu();
  });
});

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const requiredName = (formData.get("name") || "").toString().trim();
    const requiredEmail = (formData.get("email") || "").toString().trim();
    const requiredMessage = (formData.get("message") || "").toString().trim();

    if (!requiredName || !requiredEmail || !requiredMessage) {
      setFormStatus("form.statusMissing", "is-error");
      return;
    }
    if (!recaptchaToken) {
      setFormStatus("form.statusNeedCaptcha", "is-error");
      return;
    }

    setFormStatus("form.statusSending");
    if (submitButton) submitButton.disabled = true;

    const payload = {
      name: requiredName,
      email: requiredEmail,
      mobile: (formData.get("mobile") || "").toString().trim(),
      title: (formData.get("title") || "").toString().trim(),
      company: (formData.get("company") || "").toString().trim(),
      message: requiredMessage,
      language: currentLanguage,
      _subject: `[InferlexAI Contact] ${requiredName} (${currentLanguage})`,
      _captcha: "false",
      _template: "table",
      "g-recaptcha-response": recaptchaToken
    };

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok || result.success !== "true") {
        throw new Error("Form submit failed");
      }
      setFormStatus("form.statusSuccess", "is-success");
      contactForm.reset();
      recaptchaToken = "";
      if (window.grecaptcha) {
        window.grecaptcha.reset();
      }
    } catch (_error) {
      setFormStatus("form.statusError", "is-error");
    } finally {
      updateSubmitState();
    }
  });
}

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (languagePicker && !languagePicker.contains(target)) {
    closeLanguageMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLanguageMenu();
    closeContactModal();
  }
});

const initialLanguage = localStorage.getItem("inferlexai_lang") || "en";
applyLanguage(initialLanguage);
updateSubmitState();

const hashPage = window.location.hash.replace("#", "");
setActivePage(hashPage || "introduction", false);
