const nav = document.querySelector(".main-nav");
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelectorAll(".nav-links a");

if (nav && toggle) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    document.body.classList.toggle("nav-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".hero-dot");

if (heroSlides.length > 1) {
  let activeSlide = 0;
  let carouselTimer;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const showSlide = (index) => {
    activeSlide = index;

    heroSlides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === activeSlide);
    });

    heroDots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeSlide;
      dot.classList.toggle("is-active", isActive);
      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  };

  const startCarousel = () => {
    if (reducedMotion) {
      return;
    }

    carouselTimer = window.setInterval(() => {
      showSlide((activeSlide + 1) % heroSlides.length);
    }, 7200);
  };

  heroDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      window.clearInterval(carouselTimer);
      showSlide(Number(dot.dataset.slide));
      startCarousel();
    });
  });

  startCarousel();
}

const translations = {en: {
    text: {
      navInsights: "Insights and Media"
    }
  },
  zh: {
    title: "Patrumin Investors | 严谨的股票投资组合管理",
    description: "Patrumin Investors 是一家精品注册投资顾问公司，专注于严谨的股票投资组合管理、受托透明度和长期公司研究。",
    text: {
      skip: "跳至内容",
      languageLabel: "语言",
      navAbout: "关于我们",
      navPhilosophy: "投资理念",
      navStrategies: "股票策略",
      navSmallcap: "美国小盘股票",
      navDividends: "美国 Dividends Plus+",
      navAllcap: "美国全市值股票",
      navSmicrocap: "美国 SMICROCAP 成长",
      navBalancedEqIncome: "定制平衡股票收益",
      navCustomBalanced: "定制平衡",
      navGipsComposite: "GIPS<sup class='reg'>®</sup> 报告",
      navPerformance: "股票业绩",
      navInsights: "市场洞察",
      navContact: "联系我们",
      heroEyebrow: "精品注册投资顾问公司（RIA）",
      heroTitle: "Patrumin Investors",
      heroHeadline: "耐心。严谨。<br/>股票投资组合管理。",
      heroDefinition: "pat·ru·min — 源自拉丁语 patientia（耐心）与 ruminatio（反刍）。",
      heroSubtitle: "为高净值家庭和机构提供严谨的股票投资组合管理。耐心的研究、受托级的透明度和长期信念是每一项投资组合决策的核心。",
      heroPrimary: "浏览策略",
      heroSecondary: "GIPS<sup class='reg'>®</sup> 综合报告",
      heroRightEyebrow: "公司概览",
      heroRightTitle: "围绕您的目标量身定制的投资组合。",
      heroRightP1: "Patrumin Investors 为高净值家庭、家族办公室和机构客户构建定制的股票及平衡型投资组合。每一项委托都是量身定制的——从纯股票策略到围绕每位客户的收入需求、税务状况和风险承受能力构建的定制平衡股票收益方案。",
      heroRightP2: "公司的方法建立在耐心的自下而上公司研究和对透明度的明确受托承诺之上——没有隐藏费用，没有利益冲突，也没有由总部下发的模型组合。",
      footerAdvisory: "投资顾问服务由注册投资顾问 Patrumin Investors, LLC 提供。"
    },
    html: {
      principles: `<div class="section-heading"><h2 id="principles-title">投资原则</h2></div><div class="card-grid card-grid--four"><article class="principle-card"><h3>耐心</h3><p>在 Patrumin，我们是有耐心的投资者——我们寻找将在未来一到两年、而非数月内跑赢的股票。</p><a class="card-more" href="about.html">了解更多</a></article><article class="principle-card"><h3>审慎</h3><p>对于我们所做的每一项投资，我们都会权衡潜在的收益与风险。我们寻找相对于一单位下行风险具有三到四单位上行潜力的机会。</p><a class="card-more" href="about.html">了解更多</a></article><article class="principle-card"><h3>纪律</h3><p>我们审视所考虑的每一项投资的自由现金流特征。我们从不择时——我们始终保持满仓投资。</p><a class="card-more" href="about.html">了解更多</a></article><article class="principle-card"><h3>专业</h3><p>在 Patrumin，我们凭借数十年分析公司、股票、行业、板块和财务报表的经验，深入理解哪些公司提供的产品和服务将改变人们在消费和商业领域的支出方式。</p><a class="card-more" href="about.html">了解更多</a></article></div>`,
      about: `<p class="eyebrow">关于 Patrumin</p><h2 id="about-title">一家在配置资本之前重视分析的精品投资顾问公司。</h2><div class="about__copy"><p>Patrumin Investors 是一家独立的注册投资顾问公司，专注于严谨的股票研究和投资组合管理。公司投资管理团队拥有 30 多年经验，致力于发掘具有持久竞争优势和卓越自由现金流特征的公司。</p><p>我们的研究流程结合了自主公司分析、与管理层的直接交流、行业会议以及严谨的财务建模。目标是在市场认识到机会之前，理解一家公司、其竞争对手及其行业地位，并以坚定信念进行投资。</p></div>`,
      builtAroundClient: `<div class="section-heading section-heading--full"><p class="eyebrow">个性化投资组合构建</p><h2 id="built-around-title">围绕客户构建</h2></div><div class="built-around__copy"><p>个性化正日益成为投资管理的重要组成部分。在 Patrumin，它早已是我们投资方式的根本。</p><p>我们不会从预先打包的模型开始，也不会在外部管理人中做挑选，而是从客户开始。我们围绕客户的个人目标、风险承受能力、税务考量、流动性需求、投资偏好及其他相关情况来设计投资组合。</p><p>这种直接的方式让我们对投资组合构建、资产配置、证券选择、风险管理和持续优化拥有更大的掌控力。</p><p>在适当的情况下，我们可能会以精心挑选的第三方方案补充 Patrumin 自身管理的策略。我们在其能够带来特定组合优势时使用它们——例如分散化、下行风险管理或提升组合效率——或当监管、司法辖区、托管或其他客户特定限制要求采用替代投资结构时。</p><p>重要的是，Patrumin 不会因选择某一第三方产品而非另一产品而获得任何额外报酬或经济利益。我们不收取佣金、收入分成、返点、12b-1 费用、推荐费或安置费、产品提供方激励、软美元利益，或与我们所推荐投资相关的其他报酬。</p></div><p class="built-around__kicker">我们先构建投资组合，再选择最合适的执行方式。我们的投资决策由客户和投资组合驱动——而非由产品经济利益驱动。</p>`,
      customization: `<h2 class="customization__title" id="customization-title">定制化是新的趋势。而我们已经这样做了很多年。</h2><p class="customization__sub">个性化投资组合构建</p><p class="customization__lede">Patrumin 围绕客户构建投资组合——而不是围绕产品货架、模型系列或外部管理人。</p><div class="customization__copy"><p>我们直接构建投资组合，将资产配置、证券选择、风险管理和执行方式量身定制，以契合每位客户的目标与具体情况。只有在外部策略能带来特定的组合优势时，或当监管、司法辖区、托管或其他客户特定因素要求采用不同方案时，我们才会有选择地使用它们。</p></div><a class="customization__link" href="strategies.html?v=20261222#built-around-the-client">了解我们如何围绕客户构建组合</a>`,
      firmQuote: `<p class="firm-quote__text">“我们努力及早了解哪些产品和服务将改变消费者或企业的支出方式。”</p><footer class="firm-quote__by"><span class="firm-quote__name">Samuel A. Dedio</span><span class="firm-quote__role">创始人兼首席投资官</span></footer>`,
      footerDisclosures: `<p>本网站仅面向美国居民发布。投资顾问代表仅可与其已正式注册或符合豁免条件的州和司法辖区的居民开展业务。对信息请求的回复可能会延迟，直至完成适当注册或确定注册豁免。</p><p>本网站提及的服务并非在每个州或通过每位顾问均可提供。如需更多信息，请联系 <a href="mailto:info@patrumin.com">info@patrumin.com</a> 或致电 <a href="tel:+18447287864">844-728-7864</a>。</p><p>过去的业绩并不保证未来的结果。投资涉及风险，包括可能损失本金。本网站信息仅供教育用途，不应被视为对投资结果的保证或承诺。</p><p>Patrumin Investors 声明符合全球投资业绩标准（GIPS<sup class='reg'>&reg;</sup>）。如需获取综合组合描述列表或符合 GIPS<sup class='reg'>&reg;</sup> 标准的业绩报告，请联系 <a href="mailto:info@patrumin.com">info@patrumin.com</a>。</p><p>Patrumin Investors 和 Dedio Capital Management 是注册投资顾问机构 Patrumin Investors, LLC 所使用的商业名称。</p><p class="footer-meta">&copy; 2026 Patrumin Investors, LLC | <a href="privacy.html">隐私政策</a> | <a href="legal.html">法律披露</a> |  <a href="https://files.adviserinfo.sec.gov/IAPD/Content/Common/crd_iapd_Brochure.aspx?BRCHR_VRSN_ID=1066094" target="_blank" rel="noopener">Form ADV Part 2A</a></p>`
    }
  },
  es: {
    title: "Patrumin Investors | Gestión disciplinada de carteras de renta variable",
    description: "Patrumin Investors es un asesor de inversiones registrado boutique enfocado en la gestión disciplinada de carteras de renta variable, la transparencia fiduciaria y la investigación empresarial de largo plazo.",
    text: {
      skip: "Saltar al contenido",
      languageLabel: "Idioma",
      navAbout: "Acerca de",
      navPhilosophy: "Filosofía de inversión",
      navStrategies: "Estrategias de renta variable",
      navSmallcap: "U.S. Smallcap Equity",
      navDividends: "U.S. Dividends Plus+",
      navAllcap: "U.S. Allcap Equity",
      navSmicrocap: "U.S. SMICROCAP Growth",
      navBalancedEqIncome: "Custom Balanced Equity-Income",
      navCustomBalanced: "Custom Balanced",
      navGipsComposite: "Informes GIPS<sup class='reg'>®</sup>",
      navPerformance: "Rendimiento",
      navInsights: "Perspectivas",
      navContact: "Contáctenos",
      heroEyebrow: "Asesor de Inversiones Registrado (RIA) boutique",
      heroTitle: "Patrumin Investors",
      heroHeadline: "Paciente. Disciplinado.<br/>Gestión de carteras de renta variable.",
      heroDefinition: "pat·ru·min — del latín patientia (paciencia) y ruminatio (rumiación).",
      heroSubtitle: "Gestión disciplinada de carteras de renta variable para familias e instituciones de alto patrimonio. Investigación paciente, transparencia fiduciaria y convicción de largo plazo en el centro de cada decisión de cartera.",
      heroPrimary: "Explorar estrategias",
      heroSecondary: "Informes compuestos GIPS<sup class='reg'>®</sup>",
      heroRightEyebrow: "Resumen de la firma",
      heroRightTitle: "Carteras personalizadas construidas en torno a sus objetivos.",
      heroRightP1: "Patrumin Investors construye carteras personalizadas de renta variable y balanceadas para familias de alto patrimonio, family offices y clientes institucionales. Cada mandato se adapta individualmente: desde estrategias puras de renta variable hasta soluciones Custom Balanced Equity-Income estructuradas en torno a las necesidades de ingresos, la situación fiscal y la tolerancia al riesgo de cada cliente.",
      heroRightP2: "El enfoque de la firma se basa en una investigación paciente de las compañías, de abajo hacia arriba, y un claro compromiso fiduciario con la transparencia: sin comisiones ocultas, sin conflictos de interés y sin carteras modelo impuestas desde una oficina central.",
      footerAdvisory: "Los servicios de asesoría de inversiones se ofrecen a través de Patrumin Investors, LLC, un asesor de inversiones registrado."
    },
    html: {
      principles: `<div class="section-heading"><h2 id="principles-title">Principios de inversión</h2></div><div class="card-grid card-grid--four"><article class="principle-card"><h3>Paciente</h3><p>En Patrumin, somos inversores pacientes: buscamos acciones que superarán al mercado en los próximos uno a dos años, no meses.</p><a class="card-more" href="about.html">más</a></article><article class="principle-card"><h3>Reflexivo</h3><p>Siempre consideramos las compensaciones entre recompensa potencial y riesgo en cada inversión que hacemos. Buscamos tres o cuatro unidades de potencial alcista por cada unidad de riesgo a la baja.</p><a class="card-more" href="about.html">más</a></article><article class="principle-card"><h3>Disciplinado</h3><p>Analizamos las características del flujo de caja libre de cada inversión que consideramos. Nunca cronometramos el mercado: siempre estamos totalmente invertidos.</p><a class="card-more" href="about.html">más</a></article><article class="principle-card"><h3>Conocedor</h3><p>En Patrumin, aprovechamos nuestras décadas analizando compañías, acciones, industrias, sectores y estados financieros para entender qué productos y servicios ofrecidos por las compañías cambiarán la forma en que las personas gastan su dinero, tanto en el ámbito de consumo como empresarial.</p><a class="card-more" href="about.html">más</a></article></div>`,
      about: `<p class="eyebrow">Acerca de Patrumin</p><h2 id="about-title">Una firma boutique de asesoría enfocada en el análisis antes de la asignación.</h2><div class="about__copy"><p>Patrumin Investors es una firma independiente de asesoría de inversiones registrada, dedicada a la investigación disciplinada de renta variable y la gestión de carteras. Su equipo de gestión aporta más de 30 años de experiencia identificando compañías con ventajas competitivas duraderas y características superiores de flujo de caja libre.</p><p>Nuestro proceso de investigación combina análisis propio de compañías, contacto directo con los equipos directivos, conferencias sectoriales y modelización financiera rigurosa. El objetivo es comprender una compañía, sus competidores y su posición en la industria, e invertir con convicción antes de que el mercado reconozca la oportunidad.</p></div>`,
      builtAroundClient: `<div class="section-heading section-heading--full"><p class="eyebrow">Construcción personalizada de carteras</p><h2 id="built-around-title">Construida en torno al cliente</h2></div><div class="built-around__copy"><p>La personalización se está convirtiendo en una parte cada vez más importante de la gestión de inversiones. En Patrumin, ya es fundamental en nuestra forma de invertir.</p><p>En lugar de partir de un modelo preempaquetado o de elegir entre gestores externos, empezamos por el cliente. Diseñamos carteras en torno a los objetivos individuales, la tolerancia al riesgo, las consideraciones fiscales, las necesidades de liquidez, las preferencias de inversión y otras circunstancias relevantes.</p><p>Este enfoque directo nos da mayor control sobre la construcción de la cartera, la asignación de activos, la selección de valores, la gestión del riesgo y la optimización continua.</p><p>Cuando resulta apropiado, podemos complementar las estrategias gestionadas por Patrumin con soluciones de terceros cuidadosamente seleccionadas. Las utilizamos cuando ofrecen una ventaja específica para la cartera —como diversificación, gestión del riesgo bajista o mayor eficiencia— o cuando restricciones regulatorias, jurisdiccionales, de custodia u otras específicas del cliente exigen una estructura de inversión alternativa.</p><p>Es importante señalar que Patrumin no recibe compensación ni beneficio económico adicional por seleccionar un producto de terceros en lugar de otro. No recibimos comisiones, reparto de ingresos, reembolsos, comisiones 12b-1, honorarios de referencia o colocación, incentivos de proveedores de productos, beneficios de soft dollar ni ninguna otra compensación vinculada a las inversiones que recomendamos.</p></div><p class="built-around__kicker">Primero construimos la cartera y después seleccionamos la forma más adecuada de implementarla. Nuestras decisiones de inversión responden al cliente y a la cartera, no a la economía del producto.</p>`,
      customization: `<h2 class="customization__title" id="customization-title">La personalización es la nueva tendencia. Nosotros llevamos años aplicándola.</h2><p class="customization__sub">Construcción personalizada de carteras</p><p class="customization__lede">Patrumin construye carteras en torno al cliente, no en torno a un catálogo de productos, una gama de modelos o un gestor externo.</p><div class="customization__copy"><p>Construimos las carteras directamente, adaptando la asignación de activos, la selección de valores, la gestión del riesgo y la implementación a los objetivos y circunstancias de cada cliente. Las estrategias externas se utilizan de forma selectiva cuando aportan un beneficio específico a la cartera o cuando consideraciones regulatorias, jurisdiccionales, de custodia u otras propias del cliente requieren una solución diferente.</p></div><a class="customization__link" href="strategies.html?v=20261222#built-around-the-client">Vea cómo construimos en torno al cliente</a>`,
      firmQuote: `<p class="firm-quote__text">“Nos esforzamos por saber temprano qué productos y servicios cambiarán el gasto de consumidores o empresas.”</p><footer class="firm-quote__by"><span class="firm-quote__name">Samuel A. Dedio</span><span class="firm-quote__role">Fundador y Director de Inversiones</span></footer>`,
      footerDisclosures: `<p>Este sitio se publica únicamente para residentes de Estados Unidos. Los representantes de asesores de inversión solo pueden realizar negocios con residentes de los estados y jurisdicciones donde estén debidamente registrados. La respuesta a una solicitud de información puede demorarse hasta obtener el registro apropiado o determinar una exención.</p><p>No todos los servicios mencionados en este sitio están disponibles en todos los estados ni a través de todos los asesores. Para más información, contacte <a href="mailto:info@patrumin.com">info@patrumin.com</a> o llame al <a href="tel:+18447287864">844-728-7864</a>.</p><p>El rendimiento pasado no garantiza resultados futuros. Invertir implica riesgo, incluida la posible pérdida de capital. La información se presenta con fines educativos y no debe considerarse una garantía o promesa de resultados de inversión.</p><p>Patrumin Investors declara su conformidad con los Global Investment Performance Standards (GIPS<sup class='reg'>&reg;</sup>). Para obtener una lista de descripciones de compuestos o una presentación conforme a GIPS<sup class='reg'>&reg;</sup>, contacte <a href="mailto:info@patrumin.com">info@patrumin.com</a>.</p><p>Patrumin Investors y Dedio Capital Management son nombres comerciales de Patrumin Investors, LLC, un asesor de inversiones registrado.</p><p class="footer-meta">&copy; 2026 Patrumin Investors, LLC | <a href="privacy.html">Política de privacidad</a> | <a href="legal.html">Divulgaciones legales</a> |  <a href="https://files.adviserinfo.sec.gov/IAPD/Content/Common/crd_iapd_Brochure.aspx?BRCHR_VRSN_ID=1066094" target="_blank" rel="noopener">Form ADV Part 2A</a></p>`
    }
  },
  fr: {
    title: "Patrumin Investors | Gestion disciplinée de portefeuilles actions",
    description: "Patrumin Investors est un conseiller en investissement enregistré de type boutique, axé sur la gestion disciplinée de portefeuilles actions, la transparence fiduciaire et la recherche fondamentale de long terme.",
    text: {
      skip: "Aller au contenu",
      languageLabel: "Langue",
      navAbout: "À propos",
      navPhilosophy: "Philosophie d’investissement",
      navStrategies: "Stratégies actions",
      navSmallcap: "U.S. Smallcap Equity",
      navDividends: "U.S. Dividends Plus+",
      navAllcap: "U.S. Allcap Equity",
      navSmicrocap: "U.S. SMICROCAP Growth",
      navBalancedEqIncome: "Custom Balanced Equity-Income",
      navCustomBalanced: "Custom Balanced",
      navGipsComposite: "Rapports GIPS<sup class='reg'>®</sup>",
      navPerformance: "Performance actions",
      navInsights: "Analyses",
      navContact: "Contactez-nous",
      heroEyebrow: "Conseiller en investissement enregistré (RIA) boutique",
      heroTitle: "Patrumin Investors",
      heroHeadline: "Patient. Rigoureux.<br/>Gestion de portefeuilles actions.",
      heroDefinition: "pat·ru·min — du latin patientia (patience) et ruminatio (rumination).",
      heroSubtitle: "Gestion disciplinée de portefeuilles actions pour les familles fortunées et les institutions. Recherche patiente, transparence fiduciaire et conviction de long terme au cœur de chaque décision de portefeuille.",
      heroPrimary: "Explorer les stratégies",
      heroSecondary: "Rapports composites GIPS<sup class='reg'>®</sup>",
      heroRightEyebrow: "Présentation de la société",
      heroRightTitle: "Des portefeuilles personnalisés construits autour de vos objectifs.",
      heroRightP1: "Patrumin Investors construit des portefeuilles actions et équilibrés sur mesure pour les familles fortunées, les family offices et les clients institutionnels. Chaque mandat est personnalisé — des stratégies actions pures aux solutions Custom Balanced Equity-Income structurées autour des besoins de revenu, de la situation fiscale et de la tolérance au risque de chaque client.",
      heroRightP2: "L’approche de la société repose sur une recherche patiente, entreprise par entreprise, et un engagement fiduciaire clair envers la transparence — pas de frais cachés, pas de conflits d’intérêts, pas de portefeuilles modèles imposés par un siège.",
      footerAdvisory: "Les services de conseil en investissement sont offerts par Patrumin Investors, LLC, conseiller en investissement enregistré."
    },
    html: {
      principles: `<div class="section-heading"><h2 id="principles-title">Principes d’investissement</h2></div><div class="card-grid card-grid--four"><article class="principle-card"><h3>Patient</h3><p>Chez Patrumin, nous sommes des investisseurs patients : nous recherchons des actions qui surperformeront au cours des un à deux prochaines années, pas des mois.</p><a class="card-more" href="about.html">en savoir plus</a></article><article class="principle-card"><h3>Réfléchi</h3><p>Nous évaluons toujours le rapport entre le rendement potentiel et le risque pour chaque investissement. Nous recherchons trois ou quatre unités de potentiel de hausse pour une unité de risque de baisse.</p><a class="card-more" href="about.html">en savoir plus</a></article><article class="principle-card"><h3>Discipliné</h3><p>Nous examinons les caractéristiques de flux de trésorerie disponible de chaque investissement que nous envisageons. Nous ne faisons jamais de market timing : nous sommes toujours pleinement investis.</p><a class="card-more" href="about.html">en savoir plus</a></article><article class="principle-card"><h3>Compétent</h3><p>Chez Patrumin, nous mettons à profit nos décennies d’analyse de sociétés, d’actions, d’industries, de secteurs et d’états financiers pour comprendre quels produits et services proposés par les sociétés changeront la façon dont les gens dépensent leur argent, tant dans le domaine de la consommation que des entreprises.</p><a class="card-more" href="about.html">en savoir plus</a></article></div>`,
      about: `<p class="eyebrow">À propos de Patrumin</p><h2 id="about-title">Un conseiller boutique axé sur l’analyse avant l’allocation.</h2><div class="about__copy"><p>Patrumin Investors est une société indépendante de conseil en investissement enregistrée, dédiée à la recherche actions disciplinée et à la gestion de portefeuilles. Son équipe de gestion apporte plus de 30 ans d’expérience dans l’identification de sociétés dotées d’avantages concurrentiels durables et de flux de trésorerie disponibles supérieurs.</p><p>Notre processus de recherche combine analyse propriétaire des sociétés, échanges directs avec les directions, conférences sectorielles et modélisation financière rigoureuse. L’objectif est de comprendre une société, ses concurrents et sa position sectorielle — et d’investir avec conviction avant que le marché ne reconnaisse l’opportunité.</p></div>`,
      builtAroundClient: `<div class="section-heading section-heading--full"><p class="eyebrow">Construction de portefeuille personnalisée</p><h2 id="built-around-title">Construit autour du client</h2></div><div class="built-around__copy"><p>La personnalisation devient une composante de plus en plus importante de la gestion d’investissement. Chez Patrumin, elle est déjà fondamentale dans notre façon d’investir.</p><p>Plutôt que de partir d’un modèle préétabli ou de choisir parmi des gérants externes, nous partons du client. Nous concevons les portefeuilles autour des objectifs individuels, de la tolérance au risque, des considérations fiscales, des besoins de liquidité, des préférences d’investissement et d’autres circonstances pertinentes.</p><p>Cette approche directe nous donne un meilleur contrôle sur la construction du portefeuille, l’allocation d’actifs, la sélection des titres, la gestion du risque et l’optimisation continue.</p><p>Le cas échéant, nous pouvons compléter les stratégies gérées par Patrumin avec des solutions tierces soigneusement sélectionnées. Nous y recourons lorsqu’elles offrent un avantage spécifique au portefeuille — diversification, gestion du risque de baisse ou meilleure efficacité — ou lorsque des contraintes réglementaires, juridictionnelles, de conservation ou propres au client imposent une structure d’investissement alternative.</p><p>Il est important de noter que Patrumin ne reçoit aucune rémunération ni avantage économique supplémentaire pour avoir retenu un produit tiers plutôt qu’un autre. Nous ne percevons ni commissions, ni partage de revenus, ni rabais, ni frais 12b-1, ni frais de recommandation ou de placement, ni incitations de fournisseurs de produits, ni avantages en soft dollars, ni aucune autre rémunération liée aux investissements que nous recommandons.</p></div><p class="built-around__kicker">Nous construisons d’abord le portefeuille, puis nous choisissons la manière la plus appropriée de le mettre en œuvre. Nos décisions d’investissement sont guidées par le client et le portefeuille — non par l’économie des produits.</p>`,
      customization: `<h2 class="customization__title" id="customization-title">La personnalisation est la nouvelle tendance. Nous la pratiquons depuis des années.</h2><p class="customization__sub">Construction de portefeuille personnalisée</p><p class="customization__lede">Patrumin construit les portefeuilles autour du client — et non autour d’un catalogue de produits, d’une gamme de modèles ou d’un gérant externe.</p><div class="customization__copy"><p>Nous construisons les portefeuilles directement, en adaptant l’allocation d’actifs, la sélection des titres, la gestion du risque et la mise en œuvre aux objectifs et à la situation de chaque client. Les stratégies externes sont utilisées de façon sélective lorsqu’elles apportent un bénéfice spécifique au portefeuille ou lorsque des considérations réglementaires, juridictionnelles, de conservation ou propres au client imposent une autre solution.</p></div><a class="customization__link" href="strategies.html?v=20261222#built-around-the-client">Découvrez comment nous construisons autour du client</a>`,
      firmQuote: `<p class="firm-quote__text">« Nous nous efforçons d’identifier tôt les produits et services qui changeront les dépenses des consommateurs ou des entreprises. »</p><footer class="firm-quote__by"><span class="firm-quote__name">Samuel A. Dedio</span><span class="firm-quote__role">Fondateur et directeur des investissements</span></footer>`,
      footerDisclosures: `<p>Ce site est publié uniquement pour les résidents des États-Unis. Les représentants de conseillers en investissement ne peuvent exercer qu’auprès de résidents des États et juridictions où ils sont dûment enregistrés. Une réponse à une demande d’information peut être différée jusqu’à l’obtention de l’enregistrement approprié ou la détermination d’une exemption.</p><p>Tous les services mentionnés sur ce site ne sont pas disponibles dans tous les États ni par l’intermédiaire de chaque conseiller. Pour plus d’informations, contactez <a href="mailto:info@patrumin.com">info@patrumin.com</a> ou appelez le <a href="tel:+18447287864">844-728-7864</a>.</p><p>Les performances passées ne garantissent pas les résultats futurs. Investir comporte des risques, y compris une perte possible du capital. Les informations sont fournies à des fins éducatives et ne constituent pas une garantie ou une promesse de résultats.</p><p>Patrumin Investors déclare sa conformité aux Global Investment Performance Standards (GIPS<sup class='reg'>&reg;</sup>). Pour obtenir la liste des descriptions de composites ou une présentation conforme aux GIPS<sup class='reg'>&reg;</sup>, contactez <a href="mailto:info@patrumin.com">info@patrumin.com</a>.</p><p>Patrumin Investors et Dedio Capital Management sont les noms commerciaux de Patrumin Investors, LLC, un conseiller en investissement enregistré.</p><p class="footer-meta">&copy; 2026 Patrumin Investors, LLC | <a href="privacy.html">Politique de confidentialité</a> | <a href="legal.html">Mentions légales</a> |  <a href="https://files.adviserinfo.sec.gov/IAPD/Content/Common/crd_iapd_Brochure.aspx?BRCHR_VRSN_ID=1066094" target="_blank" rel="noopener">Form ADV Part 2A</a></p>`
    }
  },
  ja: {
    title: "Patrumin Investors | 規律ある株式ポートフォリオ運用",
    description: "Patrumin Investors は、規律ある株式ポートフォリオ運用、受託者としての透明性、長期的な企業調査に重点を置くブティック型登録投資顧問です。",
    text: {
      skip: "本文へ移動",
      languageLabel: "言語",
      navAbout: "会社情報",
      navPhilosophy: "投資哲学",
      navStrategies: "株式戦略",
      navSmallcap: "米国小型株式",
      navDividends: "米国 Dividends Plus+",
      navAllcap: "米国オールキャップ株式",
      navSmicrocap: "米国 SMICROCAP 成長",
      navBalancedEqIncome: "カスタムバランス株式インカム",
      navCustomBalanced: "カスタムバランス",
      navGipsComposite: "GIPS<sup class='reg'>®</sup> レポート",
      navPerformance: "株式パフォーマンス",
      navInsights: "インサイト",
      navContact: "お問い合わせ",
      heroEyebrow: "ブティック型 登録投資顧問会社（RIA）",
      heroTitle: "Patrumin Investors",
      heroHeadline: "忍耐強く、規律ある<br/>株式ポートフォリオ運用。",
      heroDefinition: "pat·ru·min — ラテン語の patientia（忍耐）と ruminatio（反芻）に由来。",
      heroSubtitle: "富裕層のご家族および機関投資家のための規律ある株式ポートフォリオ運用。忍耐強いリサーチ、受託者水準の透明性、長期的な確信がすべての投資判断の中核にあります。",
      heroPrimary: "戦略を見る",
      heroSecondary: "GIPS<sup class='reg'>®</sup> コンポジット・レポート",
      heroRightEyebrow: "会社概要",
      heroRightTitle: "お客様の目標に合わせて構築されるカスタマイズ・ポートフォリオ。",
      heroRightP1: "Patrumin Investors は、富裕層のご家族、ファミリーオフィス、機関投資家のお客様のために、カスタムの株式およびバランス型ポートフォリオを構築します。純粋な株式戦略から、お客様ごとの収入ニーズ、税務状況、リスク許容度に合わせて設計されるカスタムバランス株式インカム戦略まで、すべての運用は個別に調整されます。",
      heroRightP2: "当社のアプローチは、忍耐強いボトムアップの企業調査と、透明性に対する明確な受託者としての約束に基づいています。隠れた手数料も、利益相反も、本社から与えられるモデルポートフォリオもありません。",
      footerAdvisory: "投資助言サービスは、登録投資顧問である Patrumin Investors, LLC により提供されます。"
    },
    html: {
      principles: `<div class="section-heading"><h2 id="principles-title">投資原則</h2></div><div class="card-grid card-grid--four"><article class="principle-card"><h3>忍耐</h3><p>Patrumin では、私たちは忍耐強い投資家です。数か月ではなく、今後1〜2年で市場を上回る銘柄を探します。</p><a class="card-more" href="about.html">詳しく見る</a></article><article class="principle-card"><h3>思慮</h3><p>私たちは、行うすべての投資について潜在的なリターンとリスクのバランスを常に検討します。1単位の下方リスクに対して3〜4単位の上方余地を求めます。</p><a class="card-more" href="about.html">詳しく見る</a></article><article class="principle-card"><h3>規律</h3><p>検討するすべての投資について、そのフリーキャッシュフローの特性を精査します。私たちはマーケットタイミングを行わず、常にフルインベストメントを維持します。</p><a class="card-more" href="about.html">詳しく見る</a></article><article class="principle-card"><h3>専門性</h3><p>Patrumin では、企業、株式、業界、セクター、財務諸表を分析してきた数十年の経験を活かし、企業が提供するどの製品やサービスが、消費と法人の両面で人々のお金の使い方を変えるのかを深く理解します。</p><a class="card-more" href="about.html">詳しく見る</a></article></div>`,
      about: `<p class="eyebrow">Patrumin について</p><h2 id="about-title">資本配分の前に分析を重視するブティック型投資顧問。</h2><div class="about__copy"><p>Patrumin Investors は、規律ある株式調査とポートフォリオ運用に特化した独立系の登録投資顧問会社です。投資運用チームは、持続的な競争優位性と優れたフリーキャッシュフロー特性を持つ企業を見極める30年以上の経験を有しています。</p><p>当社の調査プロセスは、独自の企業分析、経営陣との直接対話、業界会議、厳格な財務モデリングを組み合わせたものです。市場が機会を認識する前に、企業、競合、業界での位置づけを理解し、確信を持って投資することを目指します。</p></div>`,
      builtAroundClient: `<div class="section-heading section-heading--full"><p class="eyebrow">パーソナライズされたポートフォリオ構築</p><h2 id="built-around-title">お客様を中心に構築する</h2></div><div class="built-around__copy"><p>パーソナライゼーションは、投資運用においてますます重要な要素になりつつあります。Patrumin では、それはすでに私たちの投資のあり方の根幹をなしています。</p><p>あらかじめパッケージ化されたモデルから始めたり、外部の運用者の中から選んだりするのではなく、私たちはお客様から始めます。個々の目標、リスク許容度、税務上の考慮事項、流動性ニーズ、投資の選好、その他の関連する事情を中心にポートフォリオを設計します。</p><p>この直接的なアプローチにより、ポートフォリオ構築、資産配分、銘柄選択、リスク管理、継続的な最適化に対して、より大きなコントロールが可能になります。</p><p>適切な場合には、Patrumin が運用する戦略を、慎重に選定した第三者のソリューションで補完することがあります。分散、下方リスクの管理、ポートフォリオ効率の向上といった特定の利点が得られる場合、または規制、法域、カストディ、その他お客様固有の制約により代替的な投資ストラクチャーが必要となる場合に用います。</p><p>重要な点として、Patrumin は、ある第三者商品を他の商品より選定したことによる追加の報酬や経済的利益を一切受け取りません。当社は、コミッション、レベニューシェア、リベート、12b-1 手数料、紹介料や販売手数料、商品提供会社からのインセンティブ、ソフトダラーの便益、その他当社が推奨する投資に紐づく報酬を受け取ることはありません。</p></div><p class="built-around__kicker">私たちはまずポートフォリオを構築し、その後に最も適切な実行方法を選択します。投資判断を導くのはお客様とポートフォリオであり、商品の経済性ではありません。</p>`,
      customization: `<h2 class="customization__title" id="customization-title">カスタマイズは新しい潮流です。私たちは何年も前から実践してきました。</h2><p class="customization__sub">パーソナライズされたポートフォリオ構築</p><p class="customization__lede">Patrumin は、商品棚やモデルのラインナップ、外部の運用者ではなく、お客様を中心にポートフォリオを構築します。</p><div class="customization__copy"><p>私たちはポートフォリオを直接構築し、資産配分、銘柄選択、リスク管理、実行方法を、お客様それぞれの目標と状況に合わせて調整します。外部の戦略は、ポートフォリオに特定の利点をもたらす場合、または規制、法域、カストディ、その他お客様固有の事情により異なるソリューションが必要となる場合に、選択的に用います。</p></div><a class="customization__link" href="strategies.html?v=20261222#built-around-the-client">お客様を中心とした構築について詳しく見る</a>`,
      firmQuote: `<p class="firm-quote__text">「私たちは、消費者や企業の支出行動を変える製品やサービスを早期に把握することを目指しています。」</p><footer class="firm-quote__by"><span class="firm-quote__name">Samuel A. Dedio</span><span class="firm-quote__role">創業者兼最高投資責任者</span></footer>`,
      footerDisclosures: `<p>本サイトは米国居住者のみを対象として公開されています。投資顧問代表者は、正式に登録されている、または登録免除が認められる州および管轄区域の居住者とのみ業務を行うことができます。情報請求への回答は、適切な登録または免除の確認まで遅れる場合があります。</p><p>本サイトで言及されるすべてのサービスが、すべての州またはすべてのアドバイザーを通じて利用できるわけではありません。詳細は <a href="mailto:info@patrumin.com">info@patrumin.com</a> または <a href="tel:+18447287864">844-728-7864</a> までお問い合わせください。</p><p>過去の実績は将来の結果を保証するものではありません。投資には元本損失を含むリスクがあります。本サイトの情報は教育目的であり、投資成果の保証または約束とみなされるべきではありません。</p><p>Patrumin Investors は、グローバル投資パフォーマンス基準（GIPS<sup class='reg'>&reg;</sup>）への準拠を表明しています。コンポジットの説明一覧または GIPS<sup class='reg'>&reg;</sup> 準拠のプレゼンテーションをご希望の場合は、<a href="mailto:info@patrumin.com">info@patrumin.com</a> までご連絡ください。</p><p>Patrumin Investors および Dedio Capital Management は、登録投資顧問会社である Patrumin Investors, LLC の商号です。</p><p class="footer-meta">&copy; 2026 Patrumin Investors, LLC | <a href="privacy.html">プライバシーポリシー</a> | <a href="legal.html">法的開示</a> |  <a href="https://files.adviserinfo.sec.gov/IAPD/Content/Common/crd_iapd_Brochure.aspx?BRCHR_VRSN_ID=1066094" target="_blank" rel="noopener">Form ADV Part 2A</a></p>`
    }
  }
};

// ── Subpage translations (page titles, contact, GIPS modal & page content) ──
Object.assign(translations.zh.text, {
  pageTitleStrategies: "以研究为驱动的美国股票策略。",
  pageTitleGips: "Patrumin Investors GIPS<sup class='reg'>®</sup> 综合报告",
  pageTitlePerformance: "让我们为您审阅投资组合。",
  pageTitleInsights: "来自 Patrumin 的市场观点。",
  pageTitleLegal: "法律披露",
  pageTitleLegal: "Divulgaciones legales",
  pageTitleLegal: "Mentions légales",
  pageTitleLegal: "法的開示",
  pageTitlePrivacy: "隐私政策",
  contactEyebrow: "联系我们",
  contactTitle: "开启一次保密对话。",
  contactBlurb: "适用于正在评估更透明的投资组合管理关系或免费投资组合审阅的潜在客户、顾问和家庭。",
  contactCta: "申请免费审阅",
  contactPhoneLabel: "电话",
  contactOfficeLabel: "那不勒斯办公室",
  contactEmailLabel: "电子邮件",
  gipsIntro: "以下是我们的 GIPS<sup class='reg'>®</sup> 综合报告，按照全球投资业绩标准（GIPS<sup class='reg'>®</sup>）编制和呈现。这些报告为我们的每一项投资策略提供详细、标准化的业绩信息。",
  gipsModalDesc: "请提供您的联系信息。根据 GIPS<sup class='reg'>®</sup> 标准要求，Patrumin Investors 会记录所有综合报告的分发情况。",
  gipsModalNameLabel: `姓名 <span aria-hidden="true" class="gips-modal__req">*</span>`,
  gipsModalEmailLabel: `电子邮件地址 <span aria-hidden="true" class="gips-modal__req">*</span>`,
  gipsModalSubmit: "获取报告",
  gipsModalPrivacy: "提交本表单即表示您同意接收 Patrumin Investors 与其服务相关的通讯。我们绝不会向第三方出售您的个人信息。根据 GIPS<sup class='reg'>®</sup> 标准要求，本次提交将被记录存档。",
  gipsModalThanks: `<strong>感谢您的关注！</strong>`,
  gipsModalClose: "关闭",
  gipsModalTitleView: "查看 GIPS<sup class='reg'>®</sup> 综合报告",
  gipsModalTitleDownload: "下载 GIPS<sup class='reg'>®</sup> 综合报告",
  gipsModalNote: "报告上传后即可获取 PDF。我们可能会通过 {email} 与您联系。"
});
Object.assign(translations.zh.html, {
  strategyPage: `<div class="section-heading section-heading--full"><p>Patrumin 的策略建立在自下而上的基本面研究、公司层面分析和有纪律的组合构建之上。每项策略旨在表达不同的机会集合，而不依赖业绩承诺。</p></div><div aria-label="Strategy shortcuts" class="strategy-nav"><a href="#strategy-smallcap">小盘股票</a><a href="#strategy-dividends-plus">Dividends Plus+</a><a href="#strategy-allcap">全市值股票</a><a href="#strategy-smicrocap">SMICROCAP 成长</a><a href="#strategy-balanced-equity-income">平衡股票收益</a><a href="#strategy-custom-balanced">定制平衡</a></div><article class="strategy-panel" id="strategy-smallcap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin 美国小盘股票策略</h3><span class="strategy-panel__tag">集中型小型公司股票</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">GIPS<sup class='reg'>®</sup> 报告</a></div><div class="strategy-panel__body"><p>该策略是由较小型美国股票组成的集中投资组合。我们通常持有 40 至 70 只股票，以充分发挥自下而上的基本面研究方法。</p><p>策略投资于小型公司，通常股本市值低于 100 亿美元。Patrumin 采用机会主义方法，不强调成长或价值等单一投资风格。</p><p>我们的分散化组合由多个经济板块的股票构成，这些板块可能呈现不同的增长速度。我们也寻找相对于盈利和现金创造潜力而言被低估的公司。</p><p>我们尤其关注那些产品或服务能够从根本上改变消费者或企业客户支出行为的公司。</p></div></article><article class="strategy-panel" id="strategy-dividends-plus"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin 美国 Dividends Plus+ 股票策略</h3><span class="strategy-panel__tag">以股息为重点的美国股票</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">GIPS<sup class='reg'>®</sup> 报告</a></div><div class="strategy-panel__body"><p>该策略是由 20 至 25 只美国上市股票组成的集中投资组合，注重股息收入、股息增长和资本增值潜力。</p><p>我们投资于我们认为能够提供持久股息收入、具有股息增长记录、且价格具备资本增值潜力的公司。</p><p>策略致力于实现高于大盘的收益率，通常为标普 500 收益率的 150% 至 200%，并在完整市场周期内实现与大盘股票市场相当的总回报。</p><p>我们尤其关注那些产品或服务能够从根本上改变消费者或企业客户支出行为、且支付股息或正在提高股息的公司。</p></div></article><article class="strategy-panel" id="strategy-allcap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin 美国全市值股票策略</h3><span class="strategy-panel__tag">全市值美国股票</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">GIPS<sup class='reg'>®</sup> 报告</a></div><div class="strategy-panel__body"><p>该策略是覆盖完整市值范围的美国股票集中投资组合。我们通常持有 40 至 70 只股票，以充分发挥自下而上的基本面研究方法。</p><p>策略投资于小盘、中盘和大盘美国公司，不设市值范围或风格偏好。Patrumin 采用机会主义方法，不强调任何单一投资风格。</p><p>我们的分散化组合由多个经济板块的股票构成。我们寻找相对于盈利和现金创造潜力而言被低估的公司。</p><p>我们尤其关注那些产品或服务能够从根本上改变消费者或企业客户支出行为的公司。</p></div></article><article class="strategy-panel" id="strategy-smicrocap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin 美国 SMICROCAP 成长股票策略</h3><span class="strategy-panel__tag">集中型微型及小型股票</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">GIPS<sup class='reg'>®</sup> 报告</a></div><div class="strategy-panel__body"><p>该策略是由美国微型和小型成长股组成的集中投资组合。我们通常持有 30 至 50 只股票。</p><p>策略投资于股本市值一般低于 30 亿美元的微型和小型公司，强调成长型投资风格，寻找盈利和收入增长高于平均水平的公司。</p><p>我们的分散化组合由多个板块的股票构成。我们寻找相对于其增长速度和长期盈利潜力而言被低估的公司。</p><p>我们尤其关注那些产品或服务能够从根本上改变消费者或企业客户支出行为的公司。</p></div></article><article class="strategy-panel" id="strategy-balanced-equity-income"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin 定制平衡股票收益策略</h3><span class="strategy-panel__tag">定制化平衡与收益导向</span></div><a class="button button--outline strategy-panel__cta" href="mailto:info@patrumin.com?subject=Patrumin%20Strategy%20Materials%20Request">咨询详情</a></div><div class="strategy-panel__body"><p>该策略是一种定制化投资组合策略，将股票与固定收益头寸相结合，根据每位客户的收入目标、风险承受能力和投资期限量身打造。</p><p>股票部分来自 Patrumin 以股息为核心的研究，注重具有持久收入流和股息增长潜力的公司。固定收益部分旨在平衡股票风险并产生可预期的收入。</p><p>股票与固定收益的资产配置区间由客户及其财务顾问共同确定。该策略特别适合寻求稳定、税务高效的收入以及长期资本增值的高净值个人、家族办公室和机构。</p></div></article><article class="strategy-panel" id="strategy-custom-balanced"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin 定制平衡策略</h3><span class="strategy-panel__tag">完全定制的平衡组合</span></div><a class="button button--outline strategy-panel__cta" href="mailto:info@patrumin.com?subject=Patrumin%20Strategy%20Materials%20Request">咨询详情</a></div><div class="strategy-panel__body"><p>该策略是结合美国股票与固定收益的完全定制平衡组合，围绕每位客户的具体财务目标构建。</p><p>不同于基于模型的方法，每个定制平衡委托都是从零开始构建的——体现客户特定的收入需求、流动性要求、税务考量、既有持仓和行业限制。</p><p>该策略最适合需要完全定制投资方案、直接账户所有权和透明报告的家族办公室、信托和高净值个人。</p></div></article><p class="strategy-disclosure">如需业绩信息、披露文件及策略资料，请联系 <a href="mailto:info@patrumin.com">info@patrumin.com</a>。小市值和微市值证券的发行人风险高于大市值证券，其市场可能波动更大、流动性更低。投机性投资特征可能增加损失风险。</p>`,
  gipsCards: `<div class="gips-report-item"><p class="card-kicker">GIPS<sup class='reg'>®</sup> 综合报告</p><h3>美国 Dividends Plus+ 股票综合组合</h3><p class="gips-report-desc">Patrumin 美国 Dividends Plus+ 股票策略综合组合的业绩记录。</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Dividends Plus+ Equity Composite', '/docs/dividends-plus-composite.pdf', 'view')">查看 PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. Dividends Plus+ Equity Composite', '/docs/dividends-plus-composite.pdf', 'download')">下载</button></div></div><div class="gips-report-item"><p class="card-kicker">GIPS<sup class='reg'>®</sup> 综合报告</p><h3>美国小盘股票综合组合</h3><p class="gips-report-desc">Patrumin 美国小盘股票策略综合组合的业绩记录。</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Smallcap Equity Composite', '/docs/smallcap-composite.pdf', 'view')">查看 PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. Smallcap Equity Composite', '/docs/smallcap-composite.pdf', 'download')">下载</button></div></div><div class="gips-report-item"><p class="card-kicker">GIPS<sup class='reg'>®</sup> 综合报告</p><h3>美国全市值股票综合组合</h3><p class="gips-report-desc">Patrumin 美国全市值股票策略综合组合的业绩记录。</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Allcap Equity Composite', '/docs/allcap-composite.pdf', 'view')">查看 PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. Allcap Equity Composite', '/docs/allcap-composite.pdf', 'download')">下载</button></div></div><div class="gips-report-item"><p class="card-kicker">GIPS<sup class='reg'>®</sup> 综合报告</p><h3>美国 SMICROCAP 成长综合组合</h3><p class="gips-report-desc">Patrumin 美国 SMICROCAP 成长股票策略综合组合的业绩记录。</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. SMICROCAP Growth Composite', '/docs/smicro-growth-composite.pdf', 'view')">查看 PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. SMICROCAP Growth Composite', '/docs/smicro-growth-composite.pdf', 'download')">下载</button></div></div>`,
  reviewPage: `<div><p class="eyebrow">免费审阅</p><h2 id="performance-title">对您当前投资组合的清晰、诚实评估。</h2><p>免费审阅您的费用、税务考量、持仓和组合适配性——面向高净值家庭和机构。Patrumin 团队拥有数十年评估组合结构、发现改进空间的经验。</p></div><div class="review-list"><article><h3>费用透明度</h3><p>以通俗语言审阅顾问费、产品内含费用和管理人成本。</p></article><article><h3>税务考量</h3><p>识别应税账户的考虑因素以及与您的税务顾问的协调要点。</p></article><article><h3>既有持仓与集中持股</h3><p>结合长期目标，评估既有持仓限制、集中股票头寸、行业排除或既定收入目标。</p></article><article><h3>组合适配性</h3><p>重新审视配置、风险、收入需求和流动性考量，并着眼于降低费用。</p></article></div>`,
  insightsCards: `<article class="insight-card"><p class="card-kicker">市场评论</p><h3>每月评论即将推出</h3><p>面向客户和潜在客户的每月市场观察、组合主题和评论。</p></article><article class="insight-card"><p class="card-kicker">白皮书</p><h3>优质收益难觅</h3><p>关于收益策略、股息收入和总回报的投资者教育读物。</p></article>`,
  aboutFirm: `<div class="section-heading section-heading--full"><p class="eyebrow">关于我们</p><h2>构建和管理股票投资组合——这是我们唯一专注的事。</h2></div><div class="about-prose"><p>Patrumin Investors, LLC 由 Sam Dedio 于 2012 年创立。公司成立的目的是延续他自 2006 年以来为 Artio Global Investors 管理的四个成功的美国股票策略。</p><p>Patrumin 团队拥有数十年管理大规模资产的经验，同时也提供 SMA、UMA 和转委托账户管理服务。Patrumin Investors 专注且只专注于一件事：构建和管理股票投资组合。</p></div><div class="about-approach"><h3>我们的股票研究与分析方法</h3><p>在 Patrumin，我们拥有数十年分析公司的经验。例如，Sam Dedio 研究和分析科技公司已超过 25 年。为深入了解我们关注的公司或所分析的行业，我们对公司分析采取全面的方法。我们曾实地拜访数百家公司，并在各自的职业生涯中与 1000 多个管理团队会面。参加贸易和行业展会是保持对各类公司和行业了解与认识所必需的。我们认为，这些工作连同对首次公开募股和风险投资格局的持续审视，构建了一个坚实的行业框架，个体公司分析得以在其中展开。</p><ul class="strategy-points about-points"><li>公司实地拜访</li><li>参加行业展会</li><li>与管理层会面</li><li>会计与财务分析</li><li>行业知识与视角</li><li>经济利润 vs. 会计利润</li><li>全市值投资者</li><li>坚定信念意味着集中持仓</li><li>我们通过板块、市值和资本结构进行分散</li></ul></div><div class="about-why"><h3>为什么选择我们？</h3><div class="about-why__grid"><article class="about-why__item"><h4>我们在为客户管理的每个策略中都投入了自有资金</h4><p>在 Patrumin Investors，创始人在其提供给客户的每一个股票策略中都投入了自有资金。我们坚信"利益共担"。我们对成功管理每一项股票策略充满信心，因此毫不犹豫地与自己的投资决策共进退。</p></article><article class="about-why__item"><h4>经验与视角至关重要</h4><p>Sam 拥有超过 25 年分析各类规模公司的经验。我们每个人的职业生涯都始于分析小型公司，与许多如今已成为大盘股的幸存者一同成长。自 1990 年代初以来，Patrumin 团队已与数千位 CEO、CFO 和高级管理团队会面，并拜访了数百家公司。我们的实践经验为识别和挑选纳入组合的股票提供了合格、专业且有说服力的视角。</p></article><article class="about-why__item"><h4>投资组合构建专家</h4><p>Patrumin Investors 提供创新的股票组合策略，满足多样化的投资需求。我们只专注于我们的股票研究流程所支持的产品，凭借团队数十年的美国公司研究，分析涵盖多个板块和行业的全球竞争市场。</p></article></div></div>`,
  gipsNotes: `<p>Patrumin Investors 声明符合全球投资业绩标准（GIPS<sup class='reg'>®</sup>），并已按照 GIPS 标准编制和呈现这些报告。Patrumin Investors 已就 2012 年 10 月 1 日至 2024 年 12 月 31 日期间接受独立验证。验证报告可应要求提供。</p><p>如需获取任何综合组合的 GIPS 合规业绩报告，或公司所有综合组合的列表及说明，请通过 <a href="mailto:info@patrumin.com">info@patrumin.com</a> 与我们联系。</p><p>这些报告供正在评估我们投资策略的潜在客户及其他相关方使用。</p>`,
  researchProcess: `<div class="section-heading section-heading--full"><p class="eyebrow">我们的研究流程</p><h2 id="research-title">深入了解我们投资的公司。</h2></div><div class="research-prose"><p>深入了解我们所考虑并最终投资的公司，是 Patrumin 投资流程的一个关键要素。我们拥有超过 30 年研究公司、行业和广泛经济板块的经验。这是以传统的方式完成的：与公司交流其产品、服务及其所竞争的行业。为此，我们与我们感兴趣的公司及其竞争对手交流并经常实地拜访，以帮助我们理解一家公司的潜力及其行业地位。我们还参加贸易展会、走访经营场所并与客户交流，以进一步了解一家公司的潜力。我们认为，及早了解哪些产品和服务有可能改变消费者和企业支出者的行为非常重要。在他人之前识别出这些情况，可能带来有回报的投资机会，因此这是 Patrumin 在研究公司和行业时的一个重点。</p></div><div class="card-grid card-grid--three research-cards"><article class="feature-card"><h3>我们的经验</h3><p>Patrumin 的投资管理团队拥有超过 30 年驾驭美国股票市场的经验。团队广博的经验和视角为构建美国股票组合奠定了坚实基础。</p></article><article class="feature-card"><h3>实地驱动的分析</h3><p>多年来实地拜访公司、与管理团队会面和参加行业专门会议的工作，与严谨的定性和财务公司分析相结合、相辅相成。</p></article><article class="feature-card"><h3>自由现金流分析</h3><p>对于我们考虑的任何投资，Patrumin 都会仔细分析标的公司的自由现金流特征。我们团队每个人都拥有数十年分析和理解财务报表及会计指标的经验。</p></article></div>`,
  aboutTeam: `<div class="section-heading"><h2>研究背后的团队。</h2></div><div class="team-grid"><div class="bio-card"><img alt="Samuel A. Dedio" class="bio-card__photo" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" src="assets/sam-a-dedio.jpg"/><div class="bio-card__photo--placeholder" style="display:none;">照片即将上线</div><div class="bio-card__content"><h3>Samuel A. Dedio</h3><p class="bio-card__role">创始人、首席投资官兼投资组合经理</p><ul class="bio-card__history"><li>创始人、管理合伙人兼首席投资官，Patrumin Investors, LLC，2012年至今</li><li>首席投资组合经理、美国股票主管，Artio Global Management，2006–2012</li><li>董事总经理、首席投资组合经理兼美国微型/小型/中型股投资管理主管，Deutsche Asset Management，1999–2006</li><li>高级行业分析师，Ernst &amp; Young, LLP，1997–1999</li><li>股票分析师，Evergreen Asset Management，1994–1997</li><li>股票分析师，Standard &amp; Poor's Corp.，1991–1994</li><li>会计学硕士，美利坚大学 Kogod 商学院</li><li>工商管理学士，威廉帕特森大学</li></ul></div></div><div class="bio-card"><img alt="Samuel C. Dedio" class="bio-card__photo" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" src="assets/sam-c-dedio.jpg"/><div class="bio-card__photo--placeholder" style="display:none;">照片即将上线</div><div class="bio-card__content"><h3>Samuel C. Dedio <span style="color:var(--muted);font-weight:400;">|&nbsp;王天瑶</span></h3><p class="bio-card__role">投资分析师兼运营</p><ul class="bio-card__history"><li>投资分析师兼运营，Patrumin Investors, LLC，2021年至今</li><li>国际关系硕士（在读），约翰斯·霍普金斯大学 SAIS 与南京大学</li><li>外国语言文学学士（中文方向，辅修计算机科学），佛罗里达大学文理学院</li></ul></div></div></div>`
});

Object.assign(translations.es.text, {
  pageTitleStrategies: "Estrategias de renta variable de EE. UU. guiadas por la investigación.",
  pageTitleGips: "Informes compuestos GIPS<sup class='reg'>®</sup> de Patrumin Investors",
  pageTitlePerformance: "Permítanos revisar su cartera.",
  pageTitleInsights: "Perspectivas de mercado de Patrumin.",
  pageTitlePrivacy: "Política de privacidad",
  contactEyebrow: "Contáctenos",
  contactTitle: "Inicie una conversación confidencial.",
  contactBlurb: "Para clientes potenciales, asesores y familias que evalúan una relación de gestión de cartera más transparente o una revisión de cartera sin costo.",
  contactCta: "Solicitar revisión sin costo",
  contactPhoneLabel: "Teléfono",
  contactOfficeLabel: "Oficina de Naples",
  contactEmailLabel: "Correo electrónico",
  gipsIntro: "A continuación se presentan nuestros Informes compuestos GIPS<sup class='reg'>®</sup>, elaborados y presentados conforme a los Global Investment Performance Standards (GIPS<sup class='reg'>®</sup>). Estos informes ofrecen información de rendimiento detallada y estandarizada para cada una de nuestras estrategias de inversión.",
  gipsModalDesc: "Proporcione su información de contacto. Patrumin Investors mantiene un registro de todas las distribuciones de informes compuestos, según lo exigen las normas GIPS<sup class='reg'>®</sup>.",
  gipsModalNameLabel: `Nombre completo <span aria-hidden="true" class="gips-modal__req">*</span>`,
  gipsModalEmailLabel: `Correo electrónico <span aria-hidden="true" class="gips-modal__req">*</span>`,
  gipsModalSubmit: "Acceder al informe",
  gipsModalPrivacy: "Al enviar este formulario, usted acepta recibir comunicaciones de Patrumin Investors relacionadas con sus servicios. Nunca venderemos su información personal a terceros. Se conserva un registro de este envío según lo exigen las normas GIPS<sup class='reg'>®</sup>.",
  gipsModalThanks: `<strong>¡Gracias por su interés!</strong>`,
  gipsModalClose: "Cerrar",
  gipsModalTitleView: "Ver informe compuesto GIPS<sup class='reg'>®</sup>",
  gipsModalTitleDownload: "Descargar informe compuesto GIPS<sup class='reg'>®</sup>",
  gipsModalNote: "El PDF estará disponible cuando se carguen los informes. Podremos contactarle en {email}."
});
Object.assign(translations.es.html, {
  strategyPage: `<div class="section-heading section-heading--full"><p>Las estrategias de Patrumin se basan en investigación fundamental de abajo hacia arriba, análisis a nivel de compañía y construcción disciplinada de carteras. Cada estrategia está diseñada para expresar un conjunto de oportunidades distinto sin depender de promesas de rendimiento.</p></div><div aria-label="Strategy shortcuts" class="strategy-nav"><a href="#strategy-smallcap">Smallcap Equity</a><a href="#strategy-dividends-plus">Dividends Plus+</a><a href="#strategy-allcap">Allcap Equity</a><a href="#strategy-smicrocap">SMICROCAP Growth</a><a href="#strategy-balanced-equity-income">Balanced Equity-Income</a><a href="#strategy-custom-balanced">Custom Balanced</a></div><article class="strategy-panel" id="strategy-smallcap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Estrategia Patrumin U.S. Smallcap Equity</h3><span class="strategy-panel__tag">Renta variable concentrada de compañías pequeñas</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">Informe GIPS<sup class='reg'>®</sup></a></div><div class="strategy-panel__body"><p>La estrategia es una cartera concentrada de acciones estadounidenses de menor capitalización. Generalmente mantenemos entre 40 y 70 acciones para aprovechar nuestro enfoque de investigación fundamental de abajo hacia arriba.</p><p>La estrategia invierte en compañías pequeñas, normalmente con capitalizaciones bursátiles inferiores a $10B. Patrumin emplea un enfoque oportunista que no enfatiza un solo estilo de inversión, como crecimiento o valor.</p><p>Nuestras carteras diversificadas se construyen con acciones de múltiples sectores de la economía, que pueden experimentar distintas tasas de crecimiento. También buscamos compañías que consideramos infravaloradas en relación con sus ganancias y su potencial de generación de efectivo.</p><p>Nos atraen especialmente las compañías cuyos productos o servicios cambian de forma fundamental el comportamiento de gasto de los consumidores o de sus clientes empresariales.</p></div></article><article class="strategy-panel" id="strategy-dividends-plus"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Estrategia Patrumin U.S. Dividends Plus+ Equity</h3><span class="strategy-panel__tag">Renta variable de EE. UU. enfocada en dividendos</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">Informe GIPS<sup class='reg'>®</sup></a></div><div class="strategy-panel__body"><p>La estrategia es una cartera concentrada de 20 a 25 acciones negociadas en EE. UU. que enfatiza los ingresos por dividendos, el crecimiento de los dividendos y el potencial de apreciación del capital.</p><p>Invertimos en compañías que creemos ofrecen flujos de ingresos por dividendos duraderos, tienen historial de crecimiento de dividendos y cotizan a precios con potencial de apreciación.</p><p>La estrategia busca un rendimiento por dividendo superior al del mercado amplio, típicamente entre 150% y 200% del rendimiento del S&amp;P 500, y retornos totales competitivos con el mercado de renta variable a lo largo de ciclos completos.</p><p>Nos atraen especialmente las compañías cuyos productos o servicios cambian el comportamiento de gasto y que pagan dividendos o los están incrementando.</p></div></article><article class="strategy-panel" id="strategy-allcap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Estrategia Patrumin U.S. Allcap Equity</h3><span class="strategy-panel__tag">Renta variable de EE. UU. de todas las capitalizaciones</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">Informe GIPS<sup class='reg'>®</sup></a></div><div class="strategy-panel__body"><p>La estrategia es una cartera concentrada de acciones de EE. UU. en todo el espectro de capitalización. Generalmente mantenemos entre 40 y 70 acciones.</p><p>Invierte en compañías pequeñas, medianas y grandes sin un rango de capitalización definido ni sesgo de estilo. Patrumin emplea un enfoque oportunista.</p><p>Nuestras carteras diversificadas se construyen con acciones de múltiples sectores. Buscamos compañías que consideramos infravaloradas en relación con sus ganancias y potencial de generación de efectivo.</p><p>Nos atraen especialmente las compañías cuyos productos o servicios cambian de forma fundamental el comportamiento de gasto de consumidores o clientes empresariales.</p></div></article><article class="strategy-panel" id="strategy-smicrocap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Estrategia Patrumin U.S. SMICROCAP Growth Equity</h3><span class="strategy-panel__tag">Renta variable concentrada micro y small-cap</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">Informe GIPS<sup class='reg'>®</sup></a></div><div class="strategy-panel__body"><p>La estrategia es una cartera concentrada de acciones de crecimiento de micro y pequeña capitalización de EE. UU. Generalmente mantenemos de 30 a 50 acciones.</p><p>Invierte en compañías con capitalizaciones generalmente inferiores a $3B. La estrategia enfatiza un estilo de crecimiento, buscando compañías con crecimiento de ganancias e ingresos superior al promedio.</p><p>Nuestras carteras diversificadas se construyen con acciones de múltiples sectores. Buscamos compañías infravaloradas en relación con sus tasas de crecimiento y potencial de ganancias a largo plazo.</p><p>Nos atraen especialmente las compañías cuyos productos o servicios cambian el comportamiento de gasto.</p></div></article><article class="strategy-panel" id="strategy-balanced-equity-income"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Estrategia Patrumin Custom Balanced Equity-Income</h3><span class="strategy-panel__tag">Balanceado personalizado y orientado a ingresos</span></div><a class="button button--outline strategy-panel__cta" href="mailto:info@patrumin.com?subject=Patrumin%20Strategy%20Materials%20Request">Solicitar información</a></div><div class="strategy-panel__body"><p>Es una estrategia de cartera personalizada que combina posiciones de renta variable y renta fija, adaptada a los objetivos de ingresos, tolerancia al riesgo y horizonte de inversión de cada cliente.</p><p>El componente de renta variable proviene de la investigación de Patrumin enfocada en dividendos, enfatizando compañías con flujos de ingresos duraderos y potencial de crecimiento de dividendos. El componente de renta fija se construye para complementar el riesgo accionario y generar ingresos predecibles.</p><p>Los rangos de asignación entre renta variable y fija se determinan en consulta con cada cliente y su asesor financiero. La estrategia es especialmente adecuada para personas de alto patrimonio, family offices e instituciones que buscan ingresos estables y eficientes fiscalmente junto con apreciación de capital a largo plazo.</p></div></article><article class="strategy-panel" id="strategy-custom-balanced"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Estrategia Patrumin Custom Balanced</h3><span class="strategy-panel__tag">Cartera balanceada totalmente personalizada</span></div><a class="button button--outline strategy-panel__cta" href="mailto:info@patrumin.com?subject=Patrumin%20Strategy%20Materials%20Request">Solicitar información</a></div><div class="strategy-panel__body"><p>Es una cartera balanceada totalmente personalizada que combina renta variable y renta fija de EE. UU., estructurada en torno a los objetivos financieros específicos de cada cliente.</p><p>A diferencia de los enfoques basados en modelos, cada mandato Custom Balanced se construye desde cero, reflejando necesidades de ingresos, requisitos de liquidez, consideraciones fiscales, posiciones heredadas y restricciones sectoriales específicas del cliente.</p><p>La estrategia es ideal para family offices, fideicomisos y personas de alto patrimonio que requieren una solución de inversión totalmente a medida con titularidad directa de la cuenta e informes transparentes.</p></div></article><p class="strategy-disclosure">Para información de rendimiento, divulgaciones y materiales de estrategia, contacte <a href="mailto:info@patrumin.com">info@patrumin.com</a>. Los valores de pequeña y micro capitalización implican mayor riesgo de emisor que los de mayor capitalización, y sus mercados pueden ser más volátiles y menos líquidos. Las características de inversión especulativa pueden aumentar el riesgo de pérdida.</p>`,
  gipsCards: `<div class="gips-report-item"><p class="card-kicker">Informe compuesto GIPS<sup class='reg'>®</sup></p><h3>Compuesto U.S. Dividends Plus+ Equity</h3><p class="gips-report-desc">Historial de rendimiento del compuesto de la estrategia Patrumin U.S. Dividends Plus+ Equity.</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Dividends Plus+ Equity Composite', '/docs/dividends-plus-composite.pdf', 'view')">Ver PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. Dividends Plus+ Equity Composite', '/docs/dividends-plus-composite.pdf', 'download')">Descargar</button></div></div><div class="gips-report-item"><p class="card-kicker">Informe compuesto GIPS<sup class='reg'>®</sup></p><h3>Compuesto U.S. Smallcap Equity</h3><p class="gips-report-desc">Historial de rendimiento del compuesto de la estrategia Patrumin U.S. Smallcap Equity.</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Smallcap Equity Composite', '/docs/smallcap-composite.pdf', 'view')">Ver PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. Smallcap Equity Composite', '/docs/smallcap-composite.pdf', 'download')">Descargar</button></div></div><div class="gips-report-item"><p class="card-kicker">Informe compuesto GIPS<sup class='reg'>®</sup></p><h3>Compuesto U.S. Allcap Equity</h3><p class="gips-report-desc">Historial de rendimiento del compuesto de la estrategia Patrumin U.S. Allcap Equity.</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Allcap Equity Composite', '/docs/allcap-composite.pdf', 'view')">Ver PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. Allcap Equity Composite', '/docs/allcap-composite.pdf', 'download')">Descargar</button></div></div><div class="gips-report-item"><p class="card-kicker">Informe compuesto GIPS<sup class='reg'>®</sup></p><h3>Compuesto U.S. SMICROCAP Growth</h3><p class="gips-report-desc">Historial de rendimiento del compuesto de la estrategia Patrumin U.S. SMICROCAP Growth Equity.</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. SMICROCAP Growth Composite', '/docs/smicro-growth-composite.pdf', 'view')">Ver PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. SMICROCAP Growth Composite', '/docs/smicro-growth-composite.pdf', 'download')">Descargar</button></div></div>`,
  reviewPage: `<div><p class="eyebrow">Revisión sin costo</p><h2 id="performance-title">Una evaluación clara y honesta de su cartera actual.</h2><p>Una revisión sin costo de sus comisiones, consideraciones fiscales, posiciones y adecuación de cartera, para familias e instituciones de alto patrimonio. El equipo de Patrumin aporta décadas de experiencia evaluando estructuras de cartera e identificando mejoras.</p></div><div class="review-list"><article><h3>Transparencia de comisiones</h3><p>Revisión en lenguaje claro de honorarios de asesoría, gastos incorporados en productos y costos de gestores.</p></article><article><h3>Consideraciones fiscales</h3><p>Identificación de aspectos de cuentas imponibles y puntos de coordinación con su asesor fiscal.</p></article><article><h3>Posiciones heredadas y acciones concentradas</h3><p>Evaluación de restricciones de posiciones heredadas, acciones concentradas, exclusiones sectoriales o un objetivo de ingresos definido junto a los objetivos de largo plazo.</p></article><article><h3>Adecuación de la cartera</h3><p>Revisión de asignación, riesgo, necesidades de ingresos y liquidez, con atención a mitigar comisiones.</p></article></div>`,
  insightsCards: `<article class="insight-card"><p class="card-kicker">Comentario de mercado</p><h3>Comentario mensual próximamente</h3><p>Observaciones de mercado mensuales, temas de cartera y comentarios para clientes y prospectos.</p></article><article class="insight-card"><p class="card-kicker">Documento técnico</p><h3>El buen rendimiento es difícil de encontrar</h3><p>Una pieza educativa sobre estrategias de rendimiento, ingresos por dividendos y retorno total.</p></article>`,
  aboutFirm: `<div class="section-heading section-heading--full"><p class="eyebrow">Acerca de nosotros</p><h2>Construir y gestionar carteras de renta variable: es lo único que hacemos.</h2></div><div class="about-prose"><p>Patrumin Investors, LLC fue fundada en 2012 por Sam Dedio. La firma se creó entonces para asegurar la continuidad de cuatro exitosas estrategias de renta variable de EE. UU. que él gestionó para Artio Global Investors desde 2006.</p><p>El equipo de Patrumin tiene décadas de experiencia gestionando activos considerables y también ofrece servicios de gestión de cuentas SMA, UMA y de subasesoría. Patrumin Investors se especializa y se enfoca en una sola cosa: construir y gestionar carteras de inversión en renta variable.</p></div><div class="about-approach"><h3>Nuestro enfoque de investigación y análisis de renta variable</h3><p>En Patrumin, tenemos décadas de experiencia analizando compañías. Por ejemplo, Sam Dedio lleva más de 25 años investigando y analizando compañías tecnológicas. Para obtener información de calidad sobre las compañías que nos interesan o las industrias que analizamos, adoptamos un enfoque integral del análisis de compañías. Hemos visitado cientos de compañías en persona y nos hemos reunido con más de 1000 equipos directivos a lo largo de nuestras carreras. La asistencia a ferias comerciales y del sector es imprescindible para mantener un conocimiento práctico de diversas compañías e industrias. Creemos que esto, junto con una revisión constante del panorama de salidas a bolsa y capital de riesgo, proporciona un marco sectorial sólido en el que se puede llevar a cabo el análisis de compañías individuales.</p><ul class="strategy-points about-points"><li>Visitas a compañías</li><li>Asistencia a ferias del sector</li><li>Reuniones con la dirección</li><li>Análisis contable y financiero</li><li>Conocimiento y perspectiva del sector</li><li>Ganancias económicas vs. ganancias contables</li><li>Inversores de todas las capitalizaciones</li><li>La convicción se traduce en posiciones concentradas</li><li>Diversificamos por sectores, capitalización y estructura de capital</li></ul></div><div class="about-why"><h3>¿Por qué elegirnos?</h3><div class="about-why__grid"><article class="about-why__item"><h4>Tenemos nuestro propio dinero invertido en cada estrategia que gestionamos para los clientes</h4><p>En Patrumin Investors, los fundadores tienen su propio dinero invertido en cada una de las estrategias de renta variable que ofrecen a los clientes. Creemos firmemente en tener “skin in the game”. Confiamos en nuestra capacidad para gestionar con éxito cada una de nuestras estrategias, por lo que no tenemos reparos en asumir nuestras propias decisiones de inversión y vivir con ellas.</p></article><article class="about-why__item"><h4>La experiencia y la perspectiva sí importan</h4><p>Sam tiene más de 25 años de experiencia analizando compañías de todos los tamaños. Cada uno de nosotros comenzó su carrera analizando compañías más pequeñas, “creciendo” junto a muchas de las supervivientes que hoy son acciones de gran capitalización. El equipo de Patrumin se ha reunido con miles de directores ejecutivos, directores financieros y equipos de alta dirección y ha visitado cientos de compañías desde principios de la década de 1990. Nuestra experiencia práctica aporta una perspectiva cualificada, informada y convincente para la identificación y selección de acciones.</p></article><article class="about-why__item"><h4>Especialistas en construcción de carteras</h4><p>Patrumin Investors ofrece estrategias innovadoras de cartera de renta variable para atender una amplia variedad de necesidades de inversión. Nos enfocamos solo en productos que nuestro proceso de investigación de renta variable respalda, aprovechando las décadas de investigación de compañías estadounidenses que nuestro equipo ha realizado para analizar un mercado globalmente competitivo en múltiples sectores e industrias.</p></article></div></div>`,
  gipsNotes: `<p>Patrumin Investors declara su conformidad con los Global Investment Performance Standards (GIPS<sup class='reg'>®</sup>) y ha elaborado y presentado estos informes conforme a las normas GIPS. Patrumin Investors ha sido verificada de forma independiente para el período del 1 de octubre de 2012 al 31 de diciembre de 2024. Los informes de verificación están disponibles a solicitud.</p><p>Para recibir una presentación conforme a GIPS de cualquier compuesto, o una lista y descripción de todos los compuestos de la firma, contáctenos en <a href="mailto:info@patrumin.com">info@patrumin.com</a>.</p><p>Estos informes se proporcionan para uso de clientes potenciales y otras partes interesadas que evalúan nuestras estrategias de inversión.</p>`,
  researchProcess: `<div class="section-heading section-heading--full"><p class="eyebrow">Nuestro proceso de investigación</p><h2 id="research-title">Comprender las compañías en las que invertimos.</h2></div><div class="research-prose"><p>Comprender las compañías que consideramos y en las que finalmente invertimos es un atributo clave del proceso de inversión de Patrumin. Tenemos más de 30 años de experiencia investigando compañías, industrias y amplios sectores económicos. Esto se hace a la manera tradicional: hablando con las compañías sobre sus productos, servicios y las industrias en las que compiten. Para ello, conversamos y a menudo visitamos las compañías que nos interesan, junto con sus competidores, para ayudarnos a comprender el potencial de una compañía y su posición en la industria. También asistimos a ferias comerciales, visitamos ubicaciones de negocios y hablamos con clientes para profundizar en nuestra comprensión del potencial de una compañía. Creemos que es muy importante saber temprano qué productos y servicios tienen el potencial de cambiar el comportamiento de los consumidores y de quienes gastan en el ámbito empresarial. Identificar estas situaciones antes que otros puede generar oportunidades de inversión gratificantes, por lo que este es un enfoque clave para Patrumin al investigar compañías e industrias.</p></div><div class="card-grid card-grid--three research-cards"><article class="feature-card"><h3>Nuestra experiencia</h3><p>El equipo de gestión de inversiones de Patrumin tiene más de 30 años de experiencia navegando el mercado de renta variable de EE. UU. La amplia experiencia y perspectiva del equipo proporciona una base excelente para construir carteras de acciones estadounidenses.</p></article><article class="feature-card"><h3>Análisis de campo</h3><p>Años y años de trabajo de campo visitando compañías, reuniéndose con equipos directivos y asistiendo a conferencias específicas del sector se combinan y complementan con un riguroso análisis cualitativo y financiero de las compañías.</p></article><article class="feature-card"><h3>Análisis del flujo de caja libre</h3><p>Para cualquier inversión que consideramos, Patrumin analiza cuidadosamente las características del flujo de caja libre de la compañía subyacente. Cada miembro de nuestro equipo tiene décadas de experiencia analizando y comprendiendo estados financieros y métricas contables.</p></article></div>`,
  aboutTeam: `<div class="section-heading"><h2>El equipo detrás de la investigación.</h2></div><div class="team-grid"><div class="bio-card"><img alt="Samuel A. Dedio" class="bio-card__photo" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" src="assets/sam-a-dedio.jpg"/><div class="bio-card__photo--placeholder" style="display:none;">Foto próximamente</div><div class="bio-card__content"><h3>Samuel A. Dedio</h3><p class="bio-card__role">Fundador, Director de Inversiones y Gestor de Cartera</p><ul class="bio-card__history"><li>Fundador, Socio Director y Director de Inversiones, Patrumin Investors, LLC, 2012–presente</li><li>Gestor Principal de Cartera, Jefe de Renta Variable de EE. UU., Artio Global Management, 2006–2012</li><li>Director General, Gestor Principal y Jefe de Inversiones Micro, Small y Midcap de EE. UU., Deutsche Asset Management, 1999–2006</li><li>Analista Sénior de Industria, Ernst &amp; Young, LLP, 1997–1999</li><li>Analista de Renta Variable, Evergreen Asset Management, 1994–1997</li><li>Analista de Renta Variable, Standard &amp; Poor's Corp., 1991–1994</li><li>MS en Contabilidad, American University, Kogod School of Business</li><li>BA en Administración de Empresas, William Paterson University</li></ul></div></div><div class="bio-card"><img alt="Samuel C. Dedio" class="bio-card__photo" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" src="assets/sam-c-dedio.jpg"/><div class="bio-card__photo--placeholder" style="display:none;">Foto próximamente</div><div class="bio-card__content"><h3>Samuel C. Dedio <span style="color:var(--muted);font-weight:400;">|&nbsp;王天瑶</span></h3><p class="bio-card__role">Analista de Inversiones y Operaciones</p><ul class="bio-card__history"><li>Analista de Inversiones y Operaciones, Patrumin Investors, LLC, 2021–presente</li><li>MA en Relaciones Internacionales, Johns Hopkins University SAIS y Universidad de Nankín (en curso)</li><li>BA en Lenguas y Literaturas Extranjeras (especialización en chino; minor en Ciencias de la Computación), University of Florida</li></ul></div></div></div>`
});

Object.assign(translations.fr.text, {
  pageTitleStrategies: "Des stratégies actions américaines guidées par la recherche.",
  pageTitleGips: "Rapports composites GIPS<sup class='reg'>®</sup> de Patrumin Investors",
  pageTitlePerformance: "Laissez-nous examiner votre portefeuille.",
  pageTitleInsights: "Les perspectives de marché de Patrumin.",
  pageTitlePrivacy: "Politique de confidentialité",
  contactEyebrow: "Contactez-nous",
  contactTitle: "Commencez une conversation confidentielle.",
  contactBlurb: "Pour les clients potentiels, conseillers et familles qui évaluent une relation de gestion de portefeuille plus transparente ou une revue de portefeuille offerte.",
  contactCta: "Demander une revue offerte",
  contactPhoneLabel: "Téléphone",
  contactOfficeLabel: "Bureau de Naples",
  contactEmailLabel: "E-mail",
  gipsIntro: "Vous trouverez ci-dessous nos rapports composites GIPS<sup class='reg'>®</sup>, préparés et présentés conformément aux Global Investment Performance Standards (GIPS<sup class='reg'>®</sup>). Ces rapports fournissent des informations de performance détaillées et normalisées pour chacune de nos stratégies d’investissement.",
  gipsModalDesc: "Veuillez fournir vos coordonnées. Patrumin Investors conserve un registre de toutes les distributions de rapports composites, conformément aux normes GIPS<sup class='reg'>®</sup>.",
  gipsModalNameLabel: `Nom complet <span aria-hidden="true" class="gips-modal__req">*</span>`,
  gipsModalEmailLabel: `Adresse e-mail <span aria-hidden="true" class="gips-modal__req">*</span>`,
  gipsModalSubmit: "Accéder au rapport",
  gipsModalPrivacy: "En soumettant ce formulaire, vous acceptez de recevoir des communications de Patrumin Investors concernant ses services. Nous ne vendrons jamais vos informations personnelles à des tiers. Un enregistrement de cette soumission est conservé conformément aux normes GIPS<sup class='reg'>®</sup>.",
  gipsModalThanks: `<strong>Merci de votre intérêt !</strong>`,
  gipsModalClose: "Fermer",
  gipsModalTitleView: "Consulter le rapport composite GIPS<sup class='reg'>®</sup>",
  gipsModalTitleDownload: "Télécharger le rapport composite GIPS<sup class='reg'>®</sup>",
  gipsModalNote: "Le PDF sera disponible une fois les rapports téléversés. Nous pourrons vous recontacter à {email}."
});
Object.assign(translations.fr.html, {
  strategyPage: `<div class="section-heading section-heading--full"><p>Les stratégies de Patrumin reposent sur la recherche fondamentale bottom-up, l’analyse entreprise par entreprise et une construction de portefeuille disciplinée. Chaque stratégie vise un univers d’opportunités distinct, sans promesse de performance.</p></div><div aria-label="Strategy shortcuts" class="strategy-nav"><a href="#strategy-smallcap">Smallcap Equity</a><a href="#strategy-dividends-plus">Dividends Plus+</a><a href="#strategy-allcap">Allcap Equity</a><a href="#strategy-smicrocap">SMICROCAP Growth</a><a href="#strategy-balanced-equity-income">Balanced Equity-Income</a><a href="#strategy-custom-balanced">Custom Balanced</a></div><article class="strategy-panel" id="strategy-smallcap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Stratégie Patrumin U.S. Smallcap Equity</h3><span class="strategy-panel__tag">Actions concentrées de petites sociétés</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">Rapport GIPS<sup class='reg'>®</sup></a></div><div class="strategy-panel__body"><p>La stratégie est un portefeuille concentré de petites actions américaines. Nous détenons généralement 40 à 70 titres afin de tirer parti de notre approche de recherche fondamentale bottom-up.</p><p>Elle investit dans de petites sociétés, généralement d’une capitalisation boursière inférieure à 10 milliards de dollars. Patrumin adopte une approche opportuniste qui ne privilégie aucun style unique, croissance ou valeur.</p><p>Nos portefeuilles diversifiés sont construits avec des titres de plusieurs secteurs de l’économie, susceptibles de connaître des rythmes de croissance différents. Nous recherchons aussi des sociétés que nous estimons sous-évaluées au regard de leurs bénéfices et de leur potentiel de génération de trésorerie.</p><p>Nous sommes particulièrement attirés par les sociétés dont les produits ou services modifient fondamentalement le comportement de dépense des consommateurs ou des entreprises.</p></div></article><article class="strategy-panel" id="strategy-dividends-plus"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Stratégie Patrumin U.S. Dividends Plus+ Equity</h3><span class="strategy-panel__tag">Actions américaines axées sur les dividendes</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">Rapport GIPS<sup class='reg'>®</sup></a></div><div class="strategy-panel__body"><p>La stratégie est un portefeuille concentré de 20 à 25 actions cotées aux États-Unis, privilégiant le revenu de dividendes, la croissance des dividendes et le potentiel d’appréciation du capital.</p><p>Nous investissons dans des sociétés qui, selon nous, offrent des revenus de dividendes durables, affichent un historique de croissance des dividendes et se négocient à des prix offrant un potentiel d’appréciation.</p><p>La stratégie vise un rendement supérieur à celui du marché élargi, généralement de 150 % à 200 % du rendement du S&amp;P 500, et des rendements totaux compétitifs sur des cycles de marché complets.</p><p>Nous privilégions les sociétés dont les produits ou services changent les comportements de dépense et qui versent des dividendes ou les augmentent.</p></div></article><article class="strategy-panel" id="strategy-allcap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Stratégie Patrumin U.S. Allcap Equity</h3><span class="strategy-panel__tag">Actions américaines toutes capitalisations</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">Rapport GIPS<sup class='reg'>®</sup></a></div><div class="strategy-panel__body"><p>La stratégie est un portefeuille concentré d’actions américaines sur l’ensemble du spectre de capitalisation. Nous détenons généralement 40 à 70 titres.</p><p>Elle investit dans des sociétés de petite, moyenne et grande capitalisation, sans fourchette définie ni biais de style. Patrumin adopte une approche opportuniste.</p><p>Nos portefeuilles diversifiés sont construits avec des titres de plusieurs secteurs. Nous recherchons des sociétés sous-évaluées au regard de leurs bénéfices et de leur potentiel de génération de trésorerie.</p><p>Nous sommes particulièrement attirés par les sociétés dont les produits ou services modifient fondamentalement les comportements de dépense.</p></div></article><article class="strategy-panel" id="strategy-smicrocap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Stratégie Patrumin U.S. SMICROCAP Growth Equity</h3><span class="strategy-panel__tag">Actions concentrées micro et petites capitalisations</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">Rapport GIPS<sup class='reg'>®</sup></a></div><div class="strategy-panel__body"><p>La stratégie est un portefeuille concentré d’actions de croissance américaines de micro et petite capitalisation. Nous détenons généralement 30 à 50 titres.</p><p>Elle investit dans des sociétés dont la capitalisation est généralement inférieure à 3 milliards de dollars, avec un style croissance, en recherchant des sociétés affichant une croissance des bénéfices et du chiffre d’affaires supérieure à la moyenne.</p><p>Nos portefeuilles diversifiés sont construits avec des titres de plusieurs secteurs. Nous recherchons des sociétés sous-évaluées au regard de leur rythme de croissance et de leur potentiel bénéficiaire à long terme.</p><p>Nous privilégions les sociétés dont les produits ou services changent les comportements de dépense.</p></div></article><article class="strategy-panel" id="strategy-balanced-equity-income"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Stratégie Patrumin Custom Balanced Equity-Income</h3><span class="strategy-panel__tag">Équilibré sur mesure, orienté revenu</span></div><a class="button button--outline strategy-panel__cta" href="mailto:info@patrumin.com?subject=Patrumin%20Strategy%20Materials%20Request">Demander des informations</a></div><div class="strategy-panel__body"><p>Cette stratégie de portefeuille sur mesure combine actions et obligations, adaptée aux objectifs de revenu, à la tolérance au risque et à l’horizon d’investissement de chaque client.</p><p>La composante actions s’appuie sur la recherche de Patrumin axée sur les dividendes, en privilégiant les sociétés offrant des revenus durables et un potentiel de croissance des dividendes. La composante obligataire est construite pour compléter le risque actions et générer un revenu prévisible.</p><p>Les fourchettes d’allocation entre actions et obligations sont déterminées avec chaque client et son conseiller financier. La stratégie convient particulièrement aux particuliers fortunés, family offices et institutions recherchant un revenu stable et fiscalement efficient ainsi qu’une appréciation du capital à long terme.</p></div></article><article class="strategy-panel" id="strategy-custom-balanced"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Stratégie Patrumin Custom Balanced</h3><span class="strategy-panel__tag">Portefeuille équilibré entièrement sur mesure</span></div><a class="button button--outline strategy-panel__cta" href="mailto:info@patrumin.com?subject=Patrumin%20Strategy%20Materials%20Request">Demander des informations</a></div><div class="strategy-panel__body"><p>La stratégie est un portefeuille équilibré entièrement personnalisé combinant actions américaines et obligations, structuré autour des objectifs financiers propres à chaque client.</p><p>Contrairement aux approches fondées sur des modèles, chaque mandat Custom Balanced est construit sur mesure — reflétant les besoins de revenu, les exigences de liquidité, les considérations fiscales, les positions historiques et les restrictions sectorielles du client.</p><p>La stratégie convient le mieux aux family offices, fiducies et particuliers fortunés qui exigent une solution d’investissement entièrement sur mesure, avec détention directe du compte et un reporting transparent.</p></div></article><p class="strategy-disclosure">Pour les informations de performance, les divulgations et les documents de stratégie, contactez <a href="mailto:info@patrumin.com">info@patrumin.com</a>. Les titres de petite et micro capitalisation comportent un risque émetteur plus élevé que les grandes capitalisations, et leurs marchés peuvent être plus volatils et moins liquides. Les caractéristiques d’investissement spéculatives peuvent accroître le risque de perte.</p>`,
  gipsCards: `<div class="gips-report-item"><p class="card-kicker">Rapport composite GIPS<sup class='reg'>®</sup></p><h3>Composite U.S. Dividends Plus+ Equity</h3><p class="gips-report-desc">Historique de performance du composite de la stratégie Patrumin U.S. Dividends Plus+ Equity.</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Dividends Plus+ Equity Composite', '/docs/dividends-plus-composite.pdf', 'view')">Voir le PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. Dividends Plus+ Equity Composite', '/docs/dividends-plus-composite.pdf', 'download')">Télécharger</button></div></div><div class="gips-report-item"><p class="card-kicker">Rapport composite GIPS<sup class='reg'>®</sup></p><h3>Composite U.S. Smallcap Equity</h3><p class="gips-report-desc">Historique de performance du composite de la stratégie Patrumin U.S. Smallcap Equity.</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Smallcap Equity Composite', '/docs/smallcap-composite.pdf', 'view')">Voir le PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. Smallcap Equity Composite', '/docs/smallcap-composite.pdf', 'download')">Télécharger</button></div></div><div class="gips-report-item"><p class="card-kicker">Rapport composite GIPS<sup class='reg'>®</sup></p><h3>Composite U.S. Allcap Equity</h3><p class="gips-report-desc">Historique de performance du composite de la stratégie Patrumin U.S. Allcap Equity.</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Allcap Equity Composite', '/docs/allcap-composite.pdf', 'view')">Voir le PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. Allcap Equity Composite', '/docs/allcap-composite.pdf', 'download')">Télécharger</button></div></div><div class="gips-report-item"><p class="card-kicker">Rapport composite GIPS<sup class='reg'>®</sup></p><h3>Composite U.S. SMICROCAP Growth</h3><p class="gips-report-desc">Historique de performance du composite de la stratégie Patrumin U.S. SMICROCAP Growth Equity.</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. SMICROCAP Growth Composite', '/docs/smicro-growth-composite.pdf', 'view')">Voir le PDF</button><button class="button button--primary" onclick="openGipsModal('U.S. SMICROCAP Growth Composite', '/docs/smicro-growth-composite.pdf', 'download')">Télécharger</button></div></div>`,
  reviewPage: `<div><p class="eyebrow">Revue offerte</p><h2 id="performance-title">Une évaluation claire et honnête de votre portefeuille actuel.</h2><p>Une revue gratuite de vos frais, considérations fiscales, positions et adéquation de portefeuille — pour les familles fortunées et les institutions. L’équipe de Patrumin apporte des décennies d’expérience dans l’évaluation des structures de portefeuille et l’identification d’améliorations.</p></div><div class="review-list"><article><h3>Transparence des frais</h3><p>Revue en langage clair des frais de conseil, des coûts intégrés aux produits et des frais de gestion.</p></article><article><h3>Considérations fiscales</h3><p>Identification des points à considérer pour les comptes imposables et coordination avec votre conseiller fiscal.</p></article><article><h3>Positions historiques et titres concentrés</h3><p>Évaluation des restrictions liées aux positions historiques, des positions concentrées, des exclusions sectorielles ou d’un objectif de revenu défini, au regard des objectifs de long terme.</p></article><article><h3>Adéquation du portefeuille</h3><p>Réexamen de l’allocation, du risque, des besoins de revenu et de la liquidité, avec une attention portée à la réduction des frais.</p></article></div>`,
  insightsCards: `<article class="insight-card"><p class="card-kicker">Commentaire de marché</p><h3>Commentaire mensuel à venir</h3><p>Observations de marché mensuelles, thèmes de portefeuille et commentaires pour clients et prospects.</p></article><article class="insight-card"><p class="card-kicker">Livre blanc</p><h3>Un bon rendement est difficile à trouver</h3><p>Un document pédagogique sur les stratégies de rendement, le revenu de dividendes et le rendement total.</p></article>`,
  aboutFirm: `<div class="section-heading section-heading--full"><p class="eyebrow">À propos de nous</p><h2>Construire et gérer des portefeuilles actions — c’est tout ce que nous faisons.</h2></div><div class="about-prose"><p>Patrumin Investors, LLC a été fondée en 2012 par Sam Dedio. La société a alors été créée pour assurer la continuité de quatre stratégies actions américaines fructueuses qu’il gérait pour Artio Global Investors depuis 2006.</p><p>L’équipe de Patrumin possède des décennies d’expérience dans la gestion d’actifs importants et propose également des services de gestion de comptes SMA, UMA et de sous-conseil. Patrumin Investors se spécialise et se concentre sur une seule chose : construire et gérer des portefeuilles d’investissement en actions.</p></div><div class="about-approach"><h3>Notre approche de la recherche et de l’analyse actions</h3><p>Chez Patrumin, nous avons des décennies d’expérience dans l’analyse de sociétés. Par exemple, Sam Dedio étudie et analyse les sociétés technologiques depuis plus de 25 ans. Pour obtenir des informations de qualité sur les sociétés qui nous intéressent ou les industries que nous analysons, nous adoptons une approche complète de l’analyse d’entreprise. Nous avons visité des centaines de sociétés sur place et rencontré plus de 1000 équipes de direction au cours de nos carrières. La participation aux salons professionnels et sectoriels est indispensable pour maintenir une connaissance pratique de diverses sociétés et industries. Nous pensons que cela, associé à un suivi constant du paysage des introductions en bourse et du capital-risque, fournit un cadre sectoriel solide dans lequel l’analyse individuelle des sociétés peut être menée.</p><ul class="strategy-points about-points"><li>Visites de sociétés</li><li>Participation à des salons professionnels</li><li>Rencontres avec les directions</li><li>Analyse comptable et financière</li><li>Connaissance et perspective sectorielles</li><li>Bénéfices économiques vs. bénéfices comptables</li><li>Investisseurs toutes capitalisations</li><li>La conviction se traduit par des positions concentrées</li><li>Nous diversifions par secteurs, capitalisation et structure de capital</li></ul></div><div class="about-why"><h3>Pourquoi nous choisir ?</h3><div class="about-why__grid"><article class="about-why__item"><h4>Nous avons notre propre argent investi dans chaque stratégie que nous gérons pour nos clients</h4><p>Chez Patrumin Investors, les fondateurs ont leur propre argent investi dans chacune des stratégies actions qu’ils proposent à leurs clients. Nous croyons fermement au principe du « skin in the game ». Nous sommes confiants dans notre capacité à gérer avec succès chacune de nos stratégies, si bien que nous n’avons aucune réticence à assumer nos propres décisions d’investissement et à vivre avec.</p></article><article class="about-why__item"><h4>L’expérience et la perspective comptent</h4><p>Sam possède plus de 25 ans d’expérience dans l’analyse de sociétés de toutes tailles. Chacun de nous a commencé sa carrière en analysant de plus petites sociétés, « grandissant » avec bon nombre des survivantes qui sont aujourd’hui des grandes capitalisations. L’équipe de Patrumin a rencontré des milliers de PDG, directeurs financiers et équipes de direction et visité des centaines de sociétés depuis le début des années 1990. Notre expérience pratique offre une perspective qualifiée, éclairée et convaincante pour l’identification et la sélection des titres.</p></article><article class="about-why__item"><h4>Spécialistes de la construction de portefeuilles</h4><p>Patrumin Investors propose des stratégies de portefeuille actions innovantes pour répondre à une grande variété de besoins d’investissement. Nous nous concentrons uniquement sur les produits que notre processus de recherche actions soutient, en tirant parti des décennies de recherche sur les sociétés américaines menées par notre équipe pour analyser un marché mondialement concurrentiel sur de multiples secteurs et industries.</p></article></div></div>`,
  gipsNotes: `<p>Patrumin Investors déclare sa conformité aux Global Investment Performance Standards (GIPS<sup class='reg'>®</sup>) et a préparé et présenté ces rapports conformément aux normes GIPS. Patrumin Investors a fait l’objet d’une vérification indépendante pour la période du 1er octobre 2012 au 31 décembre 2024. Le ou les rapports de vérification sont disponibles sur demande.</p><p>Pour recevoir une présentation conforme aux normes GIPS pour un composite, ou une liste et une description de tous les composites de la société, veuillez nous contacter à <a href="mailto:info@patrumin.com">info@patrumin.com</a>.</p><p>Ces rapports sont fournis à l’usage des clients potentiels et des autres parties intéressées évaluant nos stratégies d’investissement.</p>`,
  researchProcess: `<div class="section-heading section-heading--full"><p class="eyebrow">Notre processus de recherche</p><h2 id="research-title">Comprendre les sociétés dans lesquelles nous investissons.</h2></div><div class="research-prose"><p>Comprendre les sociétés que nous étudions et dans lesquelles nous investissons finalement est un attribut clé du processus d’investissement de Patrumin. Nous avons plus de 30 ans d’expérience dans la recherche sur les sociétés, les industries et de larges secteurs économiques. Cela se fait à l’ancienne : en échangeant avec les sociétés sur leurs produits, leurs services et les industries dans lesquelles elles évoluent. Pour cela, nous discutons avec les sociétés qui nous intéressent — et souvent les visitons — ainsi que leurs concurrents, afin de comprendre le potentiel d’une société et sa position sectorielle. Nous participons également à des salons professionnels, visitons des sites d’exploitation et échangeons avec les clients pour approfondir notre compréhension du potentiel d’une société. Nous estimons qu’il est très important de savoir tôt quels produits et services ont le potentiel de changer le comportement des consommateurs et des acheteurs professionnels. Identifier ces situations avant les autres peut générer des opportunités d’investissement intéressantes ; c’est donc un axe majeur pour Patrumin dans sa recherche sur les sociétés et les industries.</p></div><div class="card-grid card-grid--three research-cards"><article class="feature-card"><h3>Notre expérience</h3><p>L’équipe de gestion de Patrumin a plus de 30 ans d’expérience sur le marché actions américain. La large expérience et la perspective de l’équipe offrent une excellente base pour construire des portefeuilles d’actions américaines.</p></article><article class="feature-card"><h3>Analyse de terrain</h3><p>Des années de travail de terrain à visiter des sociétés, rencontrer des équipes de direction et assister à des conférences sectorielles se combinent et se complètent avec une analyse qualitative et financière rigoureuse des sociétés.</p></article><article class="feature-card"><h3>Analyse du flux de trésorerie disponible</h3><p>Pour chaque investissement que nous envisageons, Patrumin analyse soigneusement les caractéristiques de flux de trésorerie disponible de la société sous-jacente. Chaque membre de notre équipe a des décennies d’expérience dans l’analyse et la compréhension des états financiers et des indicateurs comptables.</p></article></div>`,
  aboutTeam: `<div class="section-heading"><h2>L’équipe derrière la recherche.</h2></div><div class="team-grid"><div class="bio-card"><img alt="Samuel A. Dedio" class="bio-card__photo" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" src="assets/sam-a-dedio.jpg"/><div class="bio-card__photo--placeholder" style="display:none;">Photo à venir</div><div class="bio-card__content"><h3>Samuel A. Dedio</h3><p class="bio-card__role">Fondateur, directeur des investissements et gérant de portefeuille</p><ul class="bio-card__history"><li>Fondateur, associé gérant et directeur des investissements, Patrumin Investors, LLC, 2012–aujourd’hui</li><li>Gérant principal, responsable des actions américaines, Artio Global Management, 2006–2012</li><li>Directeur général, gérant principal et responsable de la gestion micro, small et midcap américaine, Deutsche Asset Management, 1999–2006</li><li>Analyste sectoriel senior, Ernst &amp; Young, LLP, 1997–1999</li><li>Analyste actions, Evergreen Asset Management, 1994–1997</li><li>Analyste actions, Standard &amp; Poor's Corp., 1991–1994</li><li>MS en comptabilité, American University, Kogod School of Business</li><li>BA en administration des affaires, William Paterson University</li></ul></div></div><div class="bio-card"><img alt="Samuel C. Dedio" class="bio-card__photo" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" src="assets/sam-c-dedio.jpg"/><div class="bio-card__photo--placeholder" style="display:none;">Photo à venir</div><div class="bio-card__content"><h3>Samuel C. Dedio <span style="color:var(--muted);font-weight:400;">|&nbsp;王天瑶</span></h3><p class="bio-card__role">Analyste en investissement et opérations</p><ul class="bio-card__history"><li>Analyste en investissement et opérations, Patrumin Investors, LLC, 2021–aujourd’hui</li><li>MA en relations internationales, Johns Hopkins University SAIS et Université de Nankin (en cours)</li><li>BA en langues et littératures étrangères (spécialisation chinois ; mineure en informatique), University of Florida</li></ul></div></div></div>`
});

Object.assign(translations.ja.text, {
  pageTitleStrategies: "調査主導の米国株式戦略。",
  pageTitleGips: "Patrumin Investors GIPS<sup class='reg'>®</sup> コンポジット・レポート",
  pageTitlePerformance: "お客様のポートフォリオを診断いたします。",
  pageTitleInsights: "Patrumin の市場展望。",
  pageTitlePrivacy: "プライバシーポリシー",
  contactEyebrow: "お問い合わせ",
  contactTitle: "機密性の高いご相談を始めましょう。",
  contactBlurb: "より透明性の高いポートフォリオ運用関係、または無料ポートフォリオ診断をご検討中の見込み顧客、アドバイザー、ご家族のために。",
  contactCta: "無料診断を依頼",
  contactPhoneLabel: "電話",
  contactOfficeLabel: "ネープルズ事務所",
  contactEmailLabel: "メール",
  gipsIntro: "以下は、グローバル投資パフォーマンス基準（GIPS<sup class='reg'>®</sup>）に準拠して作成・提示された当社の GIPS<sup class='reg'>®</sup> コンポジット・レポートです。これらのレポートは、当社の各投資戦略について詳細で標準化された運用実績情報を提供します。",
  gipsModalDesc: "ご連絡先をご入力ください。GIPS<sup class='reg'>®</sup> 基準の要件に従い、Patrumin Investors はすべてのコンポジット・レポートの配布記録を保持します。",
  gipsModalNameLabel: `氏名 <span aria-hidden="true" class="gips-modal__req">*</span>`,
  gipsModalEmailLabel: `メールアドレス <span aria-hidden="true" class="gips-modal__req">*</span>`,
  gipsModalSubmit: "レポートを取得",
  gipsModalPrivacy: "本フォームの送信により、Patrumin Investors のサービスに関する連絡を受け取ることに同意したものとみなされます。お客様の個人情報を第三者に販売することは一切ありません。GIPS<sup class='reg'>®</sup> 基準の要件に従い、本送信の記録は保管されます。",
  gipsModalThanks: `<strong>ご関心をお寄せいただきありがとうございます！</strong>`,
  gipsModalClose: "閉じる",
  gipsModalTitleView: "GIPS<sup class='reg'>®</sup> コンポジット・レポートを見る",
  gipsModalTitleDownload: "GIPS<sup class='reg'>®</sup> コンポジット・レポートをダウンロード",
  gipsModalNote: "レポートのアップロード後に PDF をご利用いただけます。{email} 宛にご連絡する場合があります。"
});
Object.assign(translations.ja.html, {
  strategyPage: `<div class="section-heading section-heading--full"><p>Patrumin の戦略は、ボトムアップのファンダメンタル調査、企業単位の分析、規律あるポートフォリオ構築に基づいています。各戦略は、運用成果を約束することなく、異なる機会集合を表現することを目的としています。</p></div><div aria-label="Strategy shortcuts" class="strategy-nav"><a href="#strategy-smallcap">小型株式</a><a href="#strategy-dividends-plus">Dividends Plus+</a><a href="#strategy-allcap">オールキャップ株式</a><a href="#strategy-smicrocap">SMICROCAP 成長</a><a href="#strategy-balanced-equity-income">バランス型株式インカム</a><a href="#strategy-custom-balanced">カスタムバランス</a></div><article class="strategy-panel" id="strategy-smallcap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin 米国小型株式戦略</h3><span class="strategy-panel__tag">集中型の小型株式</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">GIPS<sup class='reg'>®</sup> レポート</a></div><div class="strategy-panel__body"><p>この戦略は、小型の米国株式で構成される集中型ポートフォリオです。ボトムアップのファンダメンタル調査を活かすため、通常40〜70銘柄を保有します。</p><p>通常、株式時価総額が100億ドル未満の小型企業に投資します。Patrumin は、成長やバリューといった単一の投資スタイルを強調しない機会主義的アプローチを採用します。</p><p>分散されたポートフォリオは複数の経済セクターの銘柄で構成され、それぞれ異なる成長率を示す可能性があります。利益とキャッシュ創出力に対して割安と考える企業も探します。</p><p>消費者や企業顧客の支出行動を根本的に変える製品やサービスを持つ企業に特に注目しています。</p></div></article><article class="strategy-panel" id="strategy-dividends-plus"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin 米国 Dividends Plus+ 株式戦略</h3><span class="strategy-panel__tag">配当重視の米国株式</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">GIPS<sup class='reg'>®</sup> レポート</a></div><div class="strategy-panel__body"><p>この戦略は、配当収入、配当成長、資本増価の可能性を重視する、米国上場株式20〜25銘柄の集中型ポートフォリオです。</p><p>持続的な配当収入をもたらし、配当成長の実績があり、資本増価の可能性のある価格で取引されていると考える企業に投資します。</p><p>市場全体を上回る利回り（通常 S&amp;P 500 利回りの150〜200%）の達成と、完全な市場サイクルを通じて株式市場全体に匹敵するトータルリターンの提供を目指します。</p><p>支出行動を根本的に変える製品やサービスを持ち、配当を支払っている、または増配している企業に特に注目しています。</p></div></article><article class="strategy-panel" id="strategy-allcap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin 米国オールキャップ株式戦略</h3><span class="strategy-panel__tag">全時価総額対応の米国株式</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">GIPS<sup class='reg'>®</sup> レポート</a></div><div class="strategy-panel__body"><p>この戦略は、時価総額の全領域にわたる米国株式の集中型ポートフォリオです。通常40〜70銘柄を保有します。</p><p>時価総額の範囲やスタイルの偏りを定めず、小型・中型・大型の米国企業に投資します。Patrumin は機会主義的アプローチを採用します。</p><p>分散されたポートフォリオは複数の経済セクターの銘柄で構成されます。利益とキャッシュ創出力に対して割安と考える企業を探します。</p><p>消費者や企業顧客の支出行動を根本的に変える製品やサービスを持つ企業に特に注目しています。</p></div></article><article class="strategy-panel" id="strategy-smicrocap"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin 米国 SMICROCAP 成長株式戦略</h3><span class="strategy-panel__tag">集中型のマイクロ・小型株式</span></div><a class="button button--outline strategy-panel__cta" href="gips.html?v=20261222">GIPS<sup class='reg'>®</sup> レポート</a></div><div class="strategy-panel__body"><p>この戦略は、米国のマイクロおよび小型の成長株で構成される集中型ポートフォリオです。通常30〜50銘柄を保有します。</p><p>株式時価総額がおおむね30億ドル未満の企業に投資します。成長スタイルを重視し、平均を上回る利益・収益成長を示す企業を探します。</p><p>分散されたポートフォリオは複数のセクターの銘柄で構成されます。成長率と長期的な収益力に対して割安と考える企業を探します。</p><p>支出行動を根本的に変える製品やサービスを持つ企業に特に注目しています。</p></div></article><article class="strategy-panel" id="strategy-balanced-equity-income"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin カスタムバランス株式インカム戦略</h3><span class="strategy-panel__tag">カスタマイズされたバランス・インカム志向</span></div><a class="button button--outline strategy-panel__cta" href="mailto:info@patrumin.com?subject=Patrumin%20Strategy%20Materials%20Request">お問い合わせ</a></div><div class="strategy-panel__body"><p>この戦略は、株式と債券を組み合わせたカスタマイズ型ポートフォリオ戦略であり、お客様ごとの収入目標、リスク許容度、投資期間に合わせて構築されます。</p><p>株式部分は、持続的な収入源と配当成長の可能性を持つ企業を重視する、Patrumin の配当重視リサーチに基づきます。債券部分は株式リスクを補完し、予測可能な収入を生み出すよう構築されます。</p><p>株式と債券の配分レンジは、お客様とそのファイナンシャル・アドバイザーとの協議により決定されます。安定的で税効率の高い収入と長期的な資本増価を求める富裕層個人、ファミリーオフィス、機関投資家に特に適しています。</p></div></article><article class="strategy-panel" id="strategy-custom-balanced"><div class="strategy-panel__top"><div class="strategy-panel__heading"><h3 class="strategy-panel__name">Patrumin カスタムバランス戦略</h3><span class="strategy-panel__tag">完全カスタムのバランス型ポートフォリオ</span></div><a class="button button--outline strategy-panel__cta" href="mailto:info@patrumin.com?subject=Patrumin%20Strategy%20Materials%20Request">お問い合わせ</a></div><div class="strategy-panel__body"><p>この戦略は、米国株式と債券を組み合わせた完全カスタムのバランス型ポートフォリオで、お客様固有の財務目標に合わせて設計されます。</p><p>モデルに基づくアプローチとは異なり、各カスタムバランス運用はゼロから構築され、お客様固有の収入ニーズ、流動性要件、税務上の考慮事項、既存保有銘柄、セクター制限を反映します。</p><p>この戦略は、口座の直接保有と透明性の高い報告を伴う完全オーダーメイドの投資ソリューションを必要とするファミリーオフィス、信託、富裕層個人に最適です。</p></div></article><p class="strategy-disclosure">運用実績、開示資料、戦略資料については <a href="mailto:info@patrumin.com">info@patrumin.com</a> までお問い合わせください。小型およびマイクロ時価総額証券は大型株よりも発行体リスクが高く、市場の変動が大きく流動性が低い場合があります。投機的な投資特性は損失リスクを高める可能性があります。</p>`,
  gipsCards: `<div class="gips-report-item"><p class="card-kicker">GIPS<sup class='reg'>®</sup> コンポジット・レポート</p><h3>米国 Dividends Plus+ 株式コンポジット</h3><p class="gips-report-desc">Patrumin 米国 Dividends Plus+ 株式戦略コンポジットの運用実績。</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Dividends Plus+ Equity Composite', '/docs/dividends-plus-composite.pdf', 'view')">PDF を見る</button><button class="button button--primary" onclick="openGipsModal('U.S. Dividends Plus+ Equity Composite', '/docs/dividends-plus-composite.pdf', 'download')">ダウンロード</button></div></div><div class="gips-report-item"><p class="card-kicker">GIPS<sup class='reg'>®</sup> コンポジット・レポート</p><h3>米国小型株式コンポジット</h3><p class="gips-report-desc">Patrumin 米国小型株式戦略コンポジットの運用実績。</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Smallcap Equity Composite', '/docs/smallcap-composite.pdf', 'view')">PDF を見る</button><button class="button button--primary" onclick="openGipsModal('U.S. Smallcap Equity Composite', '/docs/smallcap-composite.pdf', 'download')">ダウンロード</button></div></div><div class="gips-report-item"><p class="card-kicker">GIPS<sup class='reg'>®</sup> コンポジット・レポート</p><h3>米国オールキャップ株式コンポジット</h3><p class="gips-report-desc">Patrumin 米国オールキャップ株式戦略コンポジットの運用実績。</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. Allcap Equity Composite', '/docs/allcap-composite.pdf', 'view')">PDF を見る</button><button class="button button--primary" onclick="openGipsModal('U.S. Allcap Equity Composite', '/docs/allcap-composite.pdf', 'download')">ダウンロード</button></div></div><div class="gips-report-item"><p class="card-kicker">GIPS<sup class='reg'>®</sup> コンポジット・レポート</p><h3>米国 SMICROCAP 成長コンポジット</h3><p class="gips-report-desc">Patrumin 米国 SMICROCAP 成長株式戦略コンポジットの運用実績。</p><div class="gips-report-actions"><button class="button button--outline" onclick="openGipsModal('U.S. SMICROCAP Growth Composite', '/docs/smicro-growth-composite.pdf', 'view')">PDF を見る</button><button class="button button--primary" onclick="openGipsModal('U.S. SMICROCAP Growth Composite', '/docs/smicro-growth-composite.pdf', 'download')">ダウンロード</button></div></div>`,
  reviewPage: `<div><p class="eyebrow">無料診断</p><h2 id="performance-title">現在のポートフォリオを明確かつ誠実に評価します。</h2><p>手数料、税務上の考慮事項、保有銘柄、ポートフォリオの適合性を無料で診断します。富裕層のご家族と機関投資家向けです。Patrumin のチームは、ポートフォリオ構造の評価と改善点の特定において数十年の経験を有しています。</p></div><div class="review-list"><article><h3>手数料の透明性</h3><p>助言報酬、商品に組み込まれた費用、運用会社コストをわかりやすい言葉で確認します。</p></article><article><h3>税務上の考慮事項</h3><p>課税口座に関する検討事項と、税務アドバイザーとの連携ポイントを特定します。</p></article><article><h3>既存保有銘柄と集中投資</h3><p>既存保有の制約、集中株式ポジション、セクター除外、定められた収入目標を長期目標と併せて評価します。</p></article><article><h3>ポートフォリオの適合性</h3><p>手数料の軽減を視野に、配分、リスク、収入ニーズ、流動性を見直します。</p></article></div>`,
  insightsCards: `<article class="insight-card"><p class="card-kicker">市場コメント</p><h3>毎月のコメントを近日公開</h3><p>顧客および見込み顧客向けの毎月の市場観察、ポートフォリオテーマ、コメント。</p></article><article class="insight-card"><p class="card-kicker">ホワイトペーパー</p><h3>良い利回りは見つけにくい</h3><p>利回り戦略、配当収入、トータルリターンに関する投資家向け教育資料。</p></article>`,
  aboutFirm: `<div class="section-heading section-heading--full"><p class="eyebrow">会社について</p><h2>株式ポートフォリオの構築と運用——それが当社の唯一の専門です。</h2></div><div class="about-prose"><p>Patrumin Investors, LLC は、2012年に Sam Dedio によって設立されました。当社は、彼が2006年以来 Artio Global Investors で運用していた4つの成功した米国株式戦略を継続するために設立されました。</p><p>Patrumin のチームは大規模資産の運用において数十年の経験を有し、SMA、UMA、サブアドバイザリー口座の運用サービスも提供します。Patrumin Investors はただ一つのこと、すなわち株式投資ポートフォリオの構築と運用に特化し、専念しています。</p></div><div class="about-approach"><h3>株式リサーチと分析への当社のアプローチ</h3><p>Patrumin では、企業分析において数十年の経験があります。たとえば Sam Dedio は、25年以上にわたりテクノロジー企業を調査・分析してきました。関心のある企業や分析対象の業界について質の高い知見を得るため、私たちは企業分析に包括的なアプローチをとります。私たちはこれまで数百社を現地訪問し、それぞれのキャリアを通じて1000を超える経営陣と面談してきました。さまざまな企業や業界に関する実務的な知識と理解を維持するには、業界・トレードショーへの参加が欠かせません。これに加え、新規株式公開やベンチャーキャピタルの動向を継続的に確認することで、個々の企業分析を行うための堅固な業界フレームワークが得られると考えています。</p><ul class="strategy-points about-points"><li>企業訪問</li><li>業界展示会への参加</li><li>経営陣との面談</li><li>会計・財務分析</li><li>業界知識と視点</li><li>経済的利益 vs. 会計上の利益</li><li>オールキャップ投資家</li><li>確信は集中投資を意味する</li><li>セクター・時価総額・資本構造で分散</li></ul></div><div class="about-why"><h3>なぜ当社を選ぶのか？</h3><div class="about-why__grid"><article class="about-why__item"><h4>当社は、クライアントのために運用する各戦略に自己資金を投じています</h4><p>Patrumin Investors では、創業者はクライアントに提供する各株式戦略に自己資金を投じています。私たちは「身銭を切る（skin in the game）」ことを強く信じています。各株式戦略をうまく運用できると確信しているため、自らの投資判断を引き受け、それとともに歩むことに何のためらいもありません。</p></article><article class="about-why__item"><h4>経験と視点は重要です</h4><p>Sam はあらゆる規模の企業を分析してきた25年以上の経験を有しています。私たちはそれぞれ、より小規模な企業の分析からキャリアを始め、今日の大型株となった多くの生き残り企業とともに「成長」してきました。Patrumin のチームは1990年代初頭以来、数千人の CEO、CFO、上級経営陣と面談し、数百社を訪問してきました。私たちの実務経験は、ポートフォリオに組み入れる銘柄の特定と選定において、資格ある、知識豊富で説得力のある視点を提供します。</p></article><article class="about-why__item"><h4>ポートフォリオ構築のスペシャリスト</h4><p>Patrumin Investors は、多様な投資ニーズに応えるため、革新的な株式ポートフォリオ戦略を提供します。私たちは、株式リサーチのプロセスが裏付ける商品のみに注力し、チームが積み重ねてきた数十年にわたる米国企業のリサーチを活かして、複数のセクターと業界にわたるグローバルに競争的な市場を分析します。</p></article></div></div>`,
  gipsNotes: `<p>Patrumin Investors は、グローバル投資パフォーマンス基準（GIPS<sup class='reg'>®</sup>）への準拠を表明し、GIPS 基準に準拠してこれらのレポートを作成・提示しています。Patrumin Investors は、2012年10月1日から2024年12月31日までの期間について独立した検証を受けています。検証報告書はご要望に応じてご提供いたします。</p><p>いずれかのコンポジットの GIPS 準拠プレゼンテーション、または当社の全コンポジットの一覧と説明をご希望の場合は、<a href="mailto:info@patrumin.com">info@patrumin.com</a> までお問い合わせください。</p><p>これらのレポートは、当社の投資戦略を評価する見込み顧客およびその他の関係者の利用を目的として提供されます。</p>`,
  researchProcess: `<div class="section-heading section-heading--full"><p class="eyebrow">当社のリサーチプロセス</p><h2 id="research-title">投資先企業を深く理解する。</h2></div><div class="research-prose"><p>検討し、最終的に投資する企業を理解することは、Patrumin の投資プロセスにおける重要な要素です。私たちは、企業、業界、幅広い経済セクターの調査において30年以上の経験を有しています。これは昔ながらの方法で行います。すなわち、企業とその製品、サービス、競合する業界について直接対話するのです。そのために、関心のある企業やその競合と対話し、しばしば現地を訪問して、企業の可能性と業界での位置づけを理解します。また、トレードショーに参加し、事業拠点を訪ね、顧客と対話することで、企業の可能性への理解をさらに深めます。どの製品やサービスが消費者や法人の支出者の行動を変える可能性があるのかを早期に知ることは、非常に重要だと考えています。こうした状況を他者に先んじて見極めることは、報われる投資機会につながり得るため、企業と業界を調査するうえで Patrumin が重視する点です。</p></div><div class="card-grid card-grid--three research-cards"><article class="feature-card"><h3>当社の経験</h3><p>Patrumin の投資運用チームは、米国株式市場を渡り歩いてきた30年以上の経験を有しています。チームの幅広い経験と視点は、米国株式のポートフォリオを構築するうえで優れた基盤となります。</p></article><article class="feature-card"><h3>現場に根ざした分析</h3><p>企業を訪問し、経営陣と面談し、業界固有の会議に参加してきた長年の現場での取り組みが、厳格な定性・財務分析と組み合わされ、互いを補完しています。</p></article><article class="feature-card"><h3>フリーキャッシュフロー分析</h3><p>検討するすべての投資について、Patrumin は対象企業のフリーキャッシュフローの特性を注意深く分析します。私たちのチームは、財務諸表と会計指標を分析・理解する数十年の経験をそれぞれ有しています。</p></article></div>`,
  aboutTeam: `<div class="section-heading"><h2>リサーチを支えるチーム。</h2></div><div class="team-grid"><div class="bio-card"><img alt="Samuel A. Dedio" class="bio-card__photo" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" src="assets/sam-a-dedio.jpg"/><div class="bio-card__photo--placeholder" style="display:none;">写真は近日公開</div><div class="bio-card__content"><h3>Samuel A. Dedio</h3><p class="bio-card__role">創業者、最高投資責任者兼ポートフォリオマネージャー</p><ul class="bio-card__history"><li>創業者、マネージングパートナー兼最高投資責任者、Patrumin Investors, LLC、2012年〜現在</li><li>リード・ポートフォリオマネージャー、米国株式責任者、Artio Global Management、2006〜2012年</li><li>マネージングディレクター、リード・ポートフォリオマネージャー兼米国マイクロ・小型・中型株運用責任者、Deutsche Asset Management、1999〜2006年</li><li>シニア業界アナリスト、Ernst &amp; Young, LLP、1997〜1999年</li><li>株式アナリスト、Evergreen Asset Management、1994〜1997年</li><li>株式アナリスト、Standard &amp; Poor's Corp.、1991〜1994年</li><li>会計学修士、アメリカン大学 Kogod ビジネススクール</li><li>経営学士、ウィリアム・パターソン大学</li></ul></div></div><div class="bio-card"><img alt="Samuel C. Dedio" class="bio-card__photo" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" src="assets/sam-c-dedio.jpg"/><div class="bio-card__photo--placeholder" style="display:none;">写真は近日公開</div><div class="bio-card__content"><h3>Samuel C. Dedio <span style="color:var(--muted);font-weight:400;">|&nbsp;王天瑶</span></h3><p class="bio-card__role">投資アナリスト兼オペレーション</p><ul class="bio-card__history"><li>投資アナリスト兼オペレーション、Patrumin Investors, LLC、2021年〜現在</li><li>国際関係学修士（在学中）、ジョンズ・ホプキンズ大学 SAIS・南京大学</li><li>外国語・外国文学学士（中国語専攻、コンピュータサイエンス副専攻）、フロリダ大学</li></ul></div></div></div>`
});



const languageSelect = document.querySelector("#language-select");

Object.assign(translations.zh.html, {
  privacyDoc: `<p class="privacy-intro">当您与 Patrumin Investors, LLC 进行投资时，您会与我们分享您的非公开个人和财务信息。我们深知您信任我们保护这些信息，我们仅收集为您提供您所委托的投资顾问服务所必需的信息。这些信息仅与参与交付我们产品和服务的特定业务合作伙伴共享。这些公司无权将您的信息用于或分享给除协助我们为您服务以外的任何其他用途。我们不会将这些信息出售给任何第三方。如您对我们的隐私政策有任何疑问，请致电 <a href="tel:+12393256498">(239) 325-6498</a>，我们将乐意与您讨论。</p><h2>我们的政策是限制信息共享的方式和对象。</h2><p>除法律要求的有限情形外，我们不会与我们的关联方、服务提供商或其他第三方共享关于您或我们前客户的信息。我们需要您的个人信息，以便在回答问题或回应您主动提出的信息请求时与您联系。</p><h2>我们不出售客户名单。</h2><p>我们绝不出售投资管理客户名单，也不会向营销公司或第三方披露客户信息。</p><p>除为管理客户投资账户而聘请的为我们提供特定服务的公司外，我们不与其他公司共享客户信息。</p><h2>我们仅收集交付产品和服务所必需的信息。</h2><p>我们收集的关于您的非公开个人信息一般属于以下类别：</p><ul><li>您在账户申请或与我们的业务往来中可能提供的信息，如地址、社会安全号码、出生日期、电话号码、收入、可投资资产和投资概况。</li><li>账户信息，如您的投资选择、账户余额和交易历史。</li><li>与您使用我们网站相关的信息，如用户名、密码、电子邮件地址、邮政编码、登录失败次数、上次登录时间等。</li></ul><h2>我们如何使用所收集的信息</h2><p>我们使用所收集的信息主要用于维护您的账户、处理您的交易和请求。在法律要求的情况下，当此类行为被认为是遵守现行司法程序、法院命令或向本公司送达的法律程序所必需时，我们可能需要披露个人信息。我们也可能依据您提供的信息更好地了解您及您的投资需求，从而为您提供可能适合您的投资产品和服务，并协助我们的研究工作、邮件发送或其他 Patrumin 营销、客户沟通和教育活动。</p><h2>保护客户机密性与安全的程序</h2><p>虽然没有任何公司能够保证您的信息绝对安全，我们仍采取措施保护信息免遭未经授权的访问，包括旨在保护您的信息的合理的管理、物理和技术保障措施。对于您通过电话请求或在我们的网站 <a href="https://www.patrumin.com" target="_blank" rel="noopener">www.patrumin.com</a> 提交的信息，我们还采用专门的身份验证措施。在内部，我们将您的非公开个人和财务信息的访问权限限于为您提供产品和服务而需要知晓这些信息的 Patrumin 人员。我们维持物理、电子和程序性保障措施来保护您的非公开个人和财务信息。此外，我们定期审查我们的计算机系统，包括安全和备份功能。</p><h2>如何获取代理投票信息</h2><p>有关 Patrumin 代理投票政策与程序的信息，可访问我们的网站 <a href="https://www.patrumin.com" target="_blank" rel="noopener">www.patrumin.com</a>，或致电我们的办公室 <a href="tel:+12393256498">(239) 325-6498</a> 获取。</p><h2>如何更正和更新个人信息</h2><p>如您需要更新或更正任何个人信息，请致电 <a href="tel:+12393256498">(239) 325-6498</a> 与我们联系。</p><hr class="privacy-divider"/><h2>Patrumin Investors 数据共享政策</h2><ul><li>除法律要求外，我们不会出于任何目的向任何外部组织转移、共享或披露消费者个人数据或移动端订阅（opt-in）数据。</li><li>移动端订阅和同意信息绝不会出于任何目的与任何人共享。本政策其他部分提及的任何信息共享均不包括移动端订阅数据。</li></ul><h2>Patrumin Investors 短信服务条款与条件</h2><ul><li>短信服务明确且仅限于以下经批准的消息类型：信息类、营销类、对话类和预约相关消息，用于回答问题、为客户提供支持、分享促销优惠或确认预约。</li><li>您可以随时取消短信服务。只需向您收到消息的电话号码发送"STOP"。在您向我们发送"STOP"短信后，我们将向您发送一条短信确认您已退订。此后，您将不再收到我们的短信。如果您想重新加入，只需像第一次那样注册，我们将重新开始向您发送短信。</li><li>如果您在使用短信服务时遇到问题，可以回复关键词 HELP 获取更多帮助，或直接通过 <a href="mailto:info@patrumin.com">info@patrumin.com</a> 获得帮助。</li><li>运营商对延迟或未送达的消息不承担责任。</li><li>一如既往，我们发送给您以及您发送给我们的任何消息可能产生消息和数据费用。消息频率根据沟通需要而变化。如您对您的短信套餐或数据套餐有任何疑问，请联系您的无线运营商。</li><li>如您对隐私有任何疑问，请阅读本文档/页面其余部分所载的隐私政策。</li></ul><hr class="privacy-divider"/><h2>获取最新 ADV Part 2A 和 2B 副本</h2><p>根据 SEC 规则 204-2(a)(14)，所有投资顾问必须每年向所有现有客户提供 Form ADV Part 2A 和 2B 的副本，特此通知。如您希望免费获取我们最新的 Form ADV Part 2A 和 2B 副本，请致电 <a href="tel:+12393256498">(239) 325-6498</a>，或致函：</p><address class="privacy-address">Patrumin Investors<br>Attn: Compliance&ndash;ADV Part 2A/B<br>3811 Airport Road North Suite 201A<br>Naples, FL 34105<br><a href="mailto:info@patrumin.com">info@patrumin.com</a></address>`,
  legalDoc: `<h2 style="margin-top:0;">法律披露声明</h2><ol class="legal-list"><li>本网站包含有关 Patrumin Investors, LLC 的信息。该公司是一家注册投资顾问机构，以 Patrumin Investors 和 Dedio Capital Management 两个商业名称开展业务。Patrumin Investors 提供财富管理服务，而 Dedio Capital Management 是公司的投资管理部门。两者均隶属于同一法律实体。我们可能随时更改本网站所述服务或产品的性质，恕不另行通知。</li><li>本网站及其内容仅供信息和教育用途。您需自行评估使用本网站的益处和相关风险。尽管本网站可能提供与投资方法或您可能买卖的证券和投资类型相关的信息，但通过本网站提供的任何信息均无意也不应被解释为 Patrumin Investors, LLC 的投资建议或背书。本网站所载内容均不构成法律或投资建议。您同意不就基于此类信息所作决定而产生的任何损害向 Patrumin Investors, LLC 提出任何可能的索赔。</li><li>不同类型的投资涉及不同程度的风险，无法保证任何特定投资适合客户的投资组合或能够为其带来盈利。任何客户或潜在客户均不应认为本网站呈现和/或提供的任何信息等同于获得了顾问或任何其他投资专业人士的个性化个人建议，或可替代此类建议。</li><li>过去的业绩未必预示未来的结果。因此，任何现有或潜在客户均不应假设本网站直接或间接提及的、或通过链接至任何非关联第三方网站间接提及的任何特定投资、投资策略（包括 Patrumin Investors, LLC 以 Patrumin Investors 或 Dedio Capital Management 商业名称开展业务时所推荐和/或购买的投资和/或投资策略）或产品的未来表现将会盈利或达到相应的既往业绩水平。</li><li>投资指数和/或类别的历史业绩结果一般不反映交易和/或托管费用的扣除，也不反映投资管理费的扣除，而这些费用的产生会降低历史业绩结果。</li><li>Patrumin Investors, LLC 向纽约州、新泽西州、康涅狄格州和佛罗里达州的居民提供美国国债、优先证券、派息股票、普通股、市政债券、公司债券和共同基金的投资管理服务。</li><li>投资涉及风险，包括可能损失本金。投资前请仔细考虑您的投资目标和风险承受能力。所有股票策略均存在风险，包括可能损失本金；此外，全球股票和小盘股策略可能面临更大的风险因素，包括但不限于波动性、流动性不足、非分散化、货币波动以及政治和经济变化。</li></ol><p class="privacy-copyright">&copy; 2026 Patrumin Investors, LLC</p>`
});
Object.assign(translations.es.html, {
  privacyDoc: `<p class="privacy-intro">Cuando usted invierte con Patrumin Investors, LLC, comparte con nosotros su información personal y financiera no pública. Entendemos que nos confía la protección de esta información, y solo recopilamos la información necesaria para brindarle los servicios de asesoría de inversiones para los que nos contrató. Esta información se comparte únicamente con socios comerciales selectos asociados con la entrega de nuestros productos y servicios. Estas compañías no están autorizadas a usar ni compartir su información para ningún propósito distinto de ayudarnos a servirle. No vendemos esta información a ningún tercero. Si tiene alguna pregunta sobre nuestra política de privacidad, llame al <a href="tel:+12393256498">(239) 325-6498</a> y con gusto la conversaremos con usted.</p><h2>Nuestra política es limitar cómo y con quién compartimos información.</h2><p>No compartimos información sobre usted, ni sobre nuestros antiguos clientes, con nuestras afiliadas, proveedores de servicios u otros terceros, salvo en la medida limitada exigida por la ley. Necesitamos su información personal para saber cómo contactarle a fin de responder preguntas o atender sus solicitudes de información.</p><h2>No vendemos listas de nuestros clientes.</h2><p>Nunca vendemos listas de nuestros clientes de gestión de inversiones, ni divulgamos información de clientes a compañías de marketing o terceros.</p><p>No compartimos información de clientes con otras compañías, excepto con las contratadas para prestarnos servicios específicos en el proceso de gestionar las cuentas de inversión de nuestros clientes.</p><h2>Solo recopilamos la información necesaria para entregar nuestros productos y servicios.</h2><p>Podemos recopilar información personal no pública sobre usted que generalmente corresponde a una de las siguientes categorías:</p><ul><li>Información como su dirección, número de Seguro Social, fecha de nacimiento, número de teléfono, ingresos, activos invertibles y perfil de inversión que usted proporcione en solicitudes de cuenta o durante su relación comercial con nosotros.</li><li>Información de cuenta, como sus elecciones de inversión, saldos de cuenta e historial de transacciones.</li><li>Información relativa a su uso de nuestro sitio web, como nombre de usuario, contraseña, dirección de correo electrónico, código postal, intentos fallidos de inicio de sesión, la última vez que inició sesión, etc.</li></ul><h2>Cómo usamos la información que recopilamos</h2><p>Usamos la información que recopilamos principalmente para mantener sus cuentas y procesar sus transacciones y solicitudes. Cuando la ley lo exija, podríamos vernos obligados a divulgar información personal cuando dicha acción se considere necesaria para cumplir con un procedimiento judicial en curso, una orden judicial o un proceso legal notificado a la firma. También podemos apoyarnos en la información que usted proporciona para comprenderle mejor a usted y a sus necesidades de inversión. Esto nos permite ofrecer productos y servicios de inversión que puedan ser adecuados para usted y apoyar nuestros esfuerzos de investigación, envíos postales u otras actividades de marketing, comunicación con clientes y educación de Patrumin.</p><h2>Procedimientos para proteger la confidencialidad y seguridad de nuestros clientes</h2><p>Si bien ninguna compañía puede garantizar la seguridad de su información, tomamos medidas para protegerla del acceso no autorizado, incluidas salvaguardas administrativas, físicas y técnicas razonables diseñadas para proteger su información. También aplicamos medidas especiales de autenticación para la información que usted solicita por teléfono o nos envía a través de nuestro sitio web, <a href="https://www.patrumin.com" target="_blank" rel="noopener">www.patrumin.com</a>. Internamente, limitamos el acceso a su información personal y financiera no pública al personal de Patrumin que necesita conocerla para brindarle productos y servicios. Mantenemos salvaguardas físicas, electrónicas y de procedimiento para proteger su información personal y financiera no pública. Además, realizamos revisiones periódicas de nuestros sistemas informáticos, incluidas las funciones de seguridad y respaldo.</p><h2>Cómo obtener información sobre la votación por poder (Proxy Voting)</h2><p>La información sobre las políticas y procedimientos de votación por poder de Patrumin puede obtenerse visitando nuestro sitio web <a href="https://www.patrumin.com" target="_blank" rel="noopener">www.patrumin.com</a>, o contactando nuestra oficina al <a href="tel:+12393256498">(239) 325-6498</a>.</p><h2>Cómo corregir y actualizar su información personal</h2><p>Si necesita actualizar o corregir cualquier información personal, puede contactarnos al <a href="tel:+12393256498">(239) 325-6498</a>.</p><hr class="privacy-divider"/><h2>Política de intercambio de datos de Patrumin Investors</h2><ul><li>No transferimos, compartimos ni divulgamos datos personales del consumidor ni datos de consentimiento móvil (opt-in) a ninguna organización externa para ningún propósito, salvo que la ley lo exija.</li><li>El consentimiento y la suscripción móvil nunca se comparten con nadie para ningún propósito. Cualquier intercambio de información mencionado en otras partes de esta política excluye los datos de suscripción móvil.</li></ul><h2>Términos y condiciones de mensajería de Patrumin Investors</h2><ul><li>El programa de mensajería consiste explícita y exclusivamente en los siguientes tipos de mensajes aprobados: mensajes informativos, de marketing, conversacionales y relacionados con citas, para responder preguntas, brindar soporte a los clientes, compartir ofertas promocionales o confirmar citas.</li><li>Puede cancelar el servicio de SMS en cualquier momento. Simplemente envíe 'STOP' al número de teléfono del que recibió los mensajes. Después de enviarnos el mensaje SMS 'STOP', le enviaremos un SMS confirmando que se ha dado de baja. A partir de entonces, dejará de recibir mensajes SMS nuestros. Si desea volver a unirse, simplemente regístrese como lo hizo la primera vez y comenzaremos a enviarle mensajes SMS nuevamente.</li><li>Si experimenta problemas con el programa de mensajería, puede responder con la palabra clave HELP para obtener más asistencia, o puede obtener ayuda directamente en <a href="mailto:info@patrumin.com">info@patrumin.com</a>.</li><li>Los operadores no son responsables de los mensajes retrasados o no entregados.</li><li>Como siempre, pueden aplicarse tarifas de mensajes y datos por cualquier mensaje que le enviemos y que usted nos envíe. La frecuencia de los mensajes varía según las necesidades de comunicación. Si tiene preguntas sobre su plan de mensajes o de datos, lo mejor es contactar a su proveedor inalámbrico.</li><li>Si tiene alguna pregunta sobre privacidad, lea nuestra política de privacidad contenida en el resto de este documento/página.</li></ul><hr class="privacy-divider"/><h2>Oferta para recibir una copia actual de nuestro ADV Parte 2A y 2B</h2><p>Esto sirve como notificación de la Regla 204-2(a)(14) de la SEC, que establece que todos los asesores de inversión deben poner a disposición anualmente, de todos los clientes existentes, una copia del Form ADV Parte 2A y 2B. Si desea recibir una copia gratuita de nuestro Form ADV Parte 2A y 2B más reciente, llámenos al <a href="tel:+12393256498">(239) 325-6498</a> o escríbanos a:</p><address class="privacy-address">Patrumin Investors<br>Attn: Compliance&ndash;ADV Part 2A/B<br>3811 Airport Road North Suite 201A<br>Naples, FL 34105<br><a href="mailto:info@patrumin.com">info@patrumin.com</a></address>`,
  legalDoc: `<h2 style="margin-top:0;">Aviso de divulgación legal</h2><ol class="legal-list"><li>Este sitio web contiene información sobre Patrumin Investors, LLC, un asesor de inversiones registrado que opera bajo los nombres comerciales Patrumin Investors y Dedio Capital Management. Patrumin Investors presta servicios de gestión patrimonial, mientras que Dedio Capital Management constituye la división de gestión de inversiones de la firma. Ambas operan bajo la misma entidad jurídica. Podemos cambiar la naturaleza de los servicios o productos descritos en este sitio web en cualquier momento, sin previo aviso.</li><li>El sitio web y su contenido son únicamente para fines informativos y educativos. Usted es el único responsable de evaluar los méritos y riesgos asociados con el uso del sitio web. Aunque el sitio web puede proporcionar información relativa a enfoques de inversión o tipos de valores e inversiones que usted podría comprar o vender, ninguna información disponible a través del sitio web pretende ni debe interpretarse como una recomendación de inversión o un respaldo de Patrumin Investors, LLC. Nada de lo contenido en el sitio web constituye asesoramiento legal o de inversión. Usted acepta no responsabilizar a Patrumin Investors, LLC por ningún posible reclamo por daños derivados de cualquier decisión que tome basándose en dicha información.</li><li>Los distintos tipos de inversiones implican distintos grados de riesgo, y no puede garantizarse que una inversión específica sea adecuada o rentable para la cartera de un cliente. Ningún cliente o cliente potencial debe asumir que la información presentada y/o disponible en este sitio web equivale a la recepción de asesoramiento individual personalizado del asesor o de cualquier otro profesional de inversiones, ni que lo sustituye.</li><li>El rendimiento pasado puede no ser indicativo de resultados futuros. Por lo tanto, ningún cliente actual o potencial debe asumir que el rendimiento futuro de cualquier inversión específica, estrategia de inversión (incluidas las inversiones y/o estrategias de inversión recomendadas y/o adquiridas por Patrumin Investors, LLC, ya sea bajo el nombre comercial Patrumin Investors o Dedio Capital Management) o productos mencionados directa o indirectamente en este sitio web, o indirectamente mediante un enlace a cualquier sitio web de terceros no afiliados, será rentable o igualará los niveles de rendimiento indicados correspondientes.</li><li>Los resultados de rendimiento histórico de los índices y/o categorías de inversión generalmente no reflejan la deducción de cargos de transacción y/o custodia ni la deducción de una comisión de gestión de inversiones, cuya aplicación tendría el efecto de disminuir los resultados de rendimiento histórico.</li><li>Patrumin Investors, LLC, ofrece servicios de gestión de inversiones en valores del Tesoro de los Estados Unidos, valores preferentes, acciones que pagan dividendos, acciones ordinarias, bonos municipales, bonos corporativos y fondos mutuos a los residentes de Nueva York, Nueva Jersey, Connecticut y Florida.</li><li>Invertir implica riesgo, incluida la posible pérdida de capital. Considere cuidadosamente sus objetivos de inversión y su tolerancia al riesgo antes de invertir. Todas las estrategias de renta variable están sujetas a riesgo, incluida la posible pérdida de capital; sin embargo, las estrategias de renta variable global y de pequeña capitalización pueden estar sujetas a factores de riesgo mayores, incluidos, entre otros, volatilidad, falta de liquidez, falta de diversificación, fluctuación cambiaria y cambios políticos y económicos.</li></ol><p class="privacy-copyright">&copy; 2026 Patrumin Investors, LLC</p>`
});

Object.assign(translations.fr.html, {
  privacyDoc: `<p class="privacy-intro">Lorsque vous investissez avec Patrumin Investors, LLC, vous partagez avec nous vos informations personnelles et financières non publiques. Nous comprenons que vous nous confiez la protection de ces informations, et nous ne recueillons que les informations nécessaires pour vous fournir les services de conseil en investissement pour lesquels vous nous avez engagés. Ces informations ne sont partagées qu'avec des partenaires commerciaux sélectionnés, associés à la fourniture de nos produits et services. Ces sociétés ne sont pas autorisées à utiliser ou à partager vos informations à d'autres fins que celle de nous aider à vous servir. Nous ne vendons pas ces informations à des tiers. Si vous avez des questions sur notre politique de confidentialité, appelez le <a href="tel:+12393256498">(239) 325-6498</a> et nous en discuterons volontiers avec vous.</p><h2>Notre politique consiste à limiter la manière dont nous partageons les informations, et avec qui.</h2><p>Nous ne partageons pas d'informations vous concernant, ni concernant nos anciens clients, avec nos sociétés affiliées, prestataires de services ou autres tiers, sauf dans la mesure limitée exigée par la loi. Vos informations personnelles nous sont nécessaires pour savoir comment vous contacter afin de répondre à vos questions ou à vos demandes d'information.</p><h2>Nous ne vendons pas de listes de nos clients.</h2><p>Nous ne vendons jamais de listes de nos clients en gestion d'investissements et ne divulguons pas d'informations sur nos clients à des sociétés de marketing ou à des tiers.</p><p>Nous ne partageons pas d'informations sur nos clients avec d'autres sociétés, à l'exception de celles engagées pour nous fournir des services spécifiques dans le cadre de la gestion des comptes d'investissement de nos clients.</p><h2>Nous ne recueillons que les informations nécessaires à la fourniture de nos produits et services.</h2><p>Nous pouvons recueillir des informations personnelles non publiques vous concernant, relevant généralement de l'une des catégories suivantes :</p><ul><li>Des informations telles que votre adresse, numéro de sécurité sociale, date de naissance, numéro de téléphone, revenus, actifs investissables et profil d'investissement, que vous pouvez fournir dans les demandes d'ouverture de compte ou au cours de votre relation d'affaires avec nous.</li><li>Des informations de compte telles que vos choix d'investissement, soldes de compte et historique de transactions.</li><li>Des informations relatives à votre utilisation de notre site web, telles que nom d'utilisateur, mot de passe, adresse e-mail, code postal, tentatives de connexion échouées, date de dernière connexion, etc.</li></ul><h2>Comment nous utilisons les informations recueillies</h2><p>Nous utilisons les informations recueillies principalement pour tenir vos comptes et traiter vos transactions et demandes. Lorsque la loi l'exige, nous pouvons être amenés à divulguer des informations personnelles lorsque cette action est jugée nécessaire pour nous conformer à une procédure judiciaire en cours, à une ordonnance d'un tribunal ou à un acte de procédure signifié à la société. Nous pouvons également nous appuyer sur les informations que vous fournissez pour mieux vous comprendre, vous et vos besoins d'investissement. Cela nous permet de proposer des produits et services d'investissement susceptibles de vous convenir et de soutenir nos travaux de recherche, nos envois postaux ou d'autres activités de marketing, de communication client et d'éducation de Patrumin.</p><h2>Procédures de protection de la confidentialité et de la sécurité de nos clients</h2><p>Bien qu'aucune société ne puisse garantir la sécurité de vos informations, nous prenons des mesures pour les protéger contre tout accès non autorisé, notamment des garanties administratives, physiques et techniques raisonnables conçues pour protéger vos informations. Nous appliquons également des mesures spéciales d'authentification pour les informations que vous demandez par téléphone ou que vous nous soumettez sur notre site web, <a href="https://www.patrumin.com" target="_blank" rel="noopener">www.patrumin.com</a>. En interne, nous limitons l'accès à vos informations personnelles et financières non publiques au personnel de Patrumin qui doit en avoir connaissance pour vous fournir des produits et services. Nous maintenons des garanties physiques, électroniques et procédurales pour protéger vos informations personnelles et financières non publiques. De plus, nous procédons à des examens périodiques de nos systèmes informatiques, y compris des fonctions de sécurité et de sauvegarde.</p><h2>Comment obtenir des informations sur le vote par procuration</h2><p>Les informations sur les politiques et procédures de vote par procuration de Patrumin peuvent être obtenues en visitant notre site web <a href="https://www.patrumin.com" target="_blank" rel="noopener">www.patrumin.com</a>, ou en contactant notre bureau au <a href="tel:+12393256498">(239) 325-6498</a>.</p><h2>Comment corriger et mettre à jour vos informations personnelles</h2><p>Si vous devez mettre à jour ou corriger des informations personnelles, vous pouvez nous contacter au <a href="tel:+12393256498">(239) 325-6498</a>.</p><hr class="privacy-divider"/><h2>Politique de partage des données de Patrumin Investors</h2><ul><li>Nous ne transférons, ne partageons ni ne divulguons les données personnelles des consommateurs ou les données de consentement mobile (opt-in) à aucune organisation externe, à quelque fin que ce soit, sauf si la loi l'exige.</li><li>Le consentement et l'inscription mobile ne sont jamais partagés avec qui que ce soit, à quelque fin que ce soit. Tout partage d'informations mentionné ailleurs dans cette politique exclut les données d'inscription mobile.</li></ul><h2>Conditions générales de messagerie de Patrumin Investors</h2><ul><li>Le programme de messagerie se compose explicitement et exclusivement des types de messages approuvés suivants : messages informatifs, marketing, conversationnels et liés aux rendez-vous, pour répondre aux questions, assister les clients, partager des offres promotionnelles ou confirmer des rendez-vous.</li><li>Vous pouvez annuler le service SMS à tout moment. Envoyez simplement « STOP » au numéro de téléphone duquel vous avez reçu les messages. Après nous avoir envoyé le SMS « STOP », nous vous enverrons un SMS confirmant votre désinscription. Vous ne recevrez ensuite plus de SMS de notre part. Si vous souhaitez vous réinscrire, inscrivez-vous simplement comme la première fois et nous recommencerons à vous envoyer des SMS.</li><li>Si vous rencontrez des problèmes avec le programme de messagerie, vous pouvez répondre avec le mot-clé HELP pour obtenir de l'aide, ou obtenir de l'aide directement à <a href="mailto:info@patrumin.com">info@patrumin.com</a>.</li><li>Les opérateurs ne sont pas responsables des messages retardés ou non remis.</li><li>Comme toujours, des frais de messages et de données peuvent s'appliquer à tout message que nous vous envoyons et que vous nous envoyez. La fréquence des messages varie selon les besoins de communication. Pour toute question sur votre forfait SMS ou data, contactez votre opérateur mobile.</li><li>Pour toute question relative à la confidentialité, veuillez lire notre politique de confidentialité contenue dans le reste de ce document/cette page.</li></ul><hr class="privacy-divider"/><h2>Offre de réception d'une copie à jour de notre ADV Part 2A et 2B</h2><p>Ceci constitue une notification au titre de la règle 204-2(a)(14) de la SEC, selon laquelle tous les conseillers en investissement doivent mettre à la disposition de tous leurs clients existants, chaque année, une copie du Form ADV Part 2A et 2B. Si vous souhaitez recevoir gratuitement une copie de notre Form ADV Part 2A et 2B le plus récent, appelez-nous au <a href="tel:+12393256498">(239) 325-6498</a> ou écrivez-nous à :</p><address class="privacy-address">Patrumin Investors<br>Attn: Compliance&ndash;ADV Part 2A/B<br>3811 Airport Road North Suite 201A<br>Naples, FL 34105<br><a href="mailto:info@patrumin.com">info@patrumin.com</a></address>`,
  legalDoc: `<h2 style="margin-top:0;">Avis de divulgation légale</h2><ol class="legal-list"><li>Ce site web contient des informations sur Patrumin Investors, LLC, un conseiller en investissement enregistré exerçant sous les noms commerciaux Patrumin Investors et Dedio Capital Management. Patrumin Investors fournit des services de gestion de patrimoine, tandis que Dedio Capital Management constitue la division de gestion des investissements de la société. Les deux activités relèvent de la même entité juridique. Nous pouvons modifier la nature des services ou produits décrits sur ce site web à tout moment, sans préavis.</li><li>Le site web et son contenu sont fournis à des fins d'information et d'éducation uniquement. Il vous appartient d'évaluer seul les mérites et les risques associés à l'utilisation du site web. Bien que le site web puisse fournir des informations relatives à des approches d'investissement ou à des types de titres et d'investissements que vous pourriez acheter ou vendre, aucune information disponible via le site web n'est destinée à constituer, ni ne doit être interprétée comme, une recommandation d'investissement ou une approbation de la part de Patrumin Investors, LLC. Rien sur ce site web ne constitue un conseil juridique ou en investissement. Vous acceptez de ne pas tenir Patrumin Investors, LLC responsable de toute réclamation éventuelle pour des dommages découlant de toute décision que vous prendriez sur la base de ces informations.</li><li>Les différents types d'investissements comportent des degrés de risque variables, et rien ne garantit qu'un investissement spécifique sera adapté ou rentable pour le portefeuille d'un client. Aucun client ou client potentiel ne doit présumer que les informations présentées et/ou mises à disposition sur ce site web équivalent à la réception d'un conseil individuel personnalisé du conseiller ou de tout autre professionnel de l'investissement, ou s'y substituent.</li><li>Les performances passées ne préjugent pas des résultats futurs. Par conséquent, aucun client actuel ou potentiel ne doit présumer que la performance future d'un investissement spécifique, d'une stratégie d'investissement (y compris les investissements et/ou stratégies d'investissement recommandés et/ou achetés par Patrumin Investors, LLC, que celle-ci exerce sous le nom commercial Patrumin Investors ou Dedio Capital Management) ou de produits mentionnés directement ou indirectement sur ce site web, ou indirectement via un lien vers un site web tiers non affilié, sera rentable ou atteindra les niveaux de performance indiqués correspondants.</li><li>Les résultats de performance historiques des indices et/ou catégories d'investissement ne reflètent généralement pas la déduction des frais de transaction et/ou de garde ni la déduction de frais de gestion, dont l'application aurait pour effet de diminuer les résultats de performance historiques.</li><li>Patrumin Investors, LLC, propose des services de gestion d'investissements en titres du Trésor américain, titres privilégiés, actions versant des dividendes, actions ordinaires, obligations municipales, obligations d'entreprises et fonds communs de placement aux résidents de New York, du New Jersey, du Connecticut et de la Floride.</li><li>Investir comporte des risques, y compris une perte possible du capital. Examinez attentivement vos objectifs d'investissement et votre tolérance au risque avant d'investir. Toutes les stratégies actions sont soumises à des risques, y compris une perte possible du capital ; toutefois, les stratégies actions mondiales et de petites capitalisations peuvent être soumises à des facteurs de risque plus importants, notamment, mais sans s'y limiter, la volatilité, l'illiquidité, la non-diversification, les fluctuations de change et les évolutions politiques et économiques.</li></ol><p class="privacy-copyright">&copy; 2026 Patrumin Investors, LLC</p>`
});
Object.assign(translations.ja.html, {
  privacyDoc: `<p class="privacy-intro">Patrumin Investors, LLC で投資を行う際、お客様は非公開の個人情報および財務情報を当社と共有することになります。当社はお客様がこれらの情報の保護を当社に託していることを理解しており、お客様からご依頼いただいた投資顧問サービスの提供に必要な情報のみを収集します。これらの情報は、当社の商品およびサービスの提供に関わる特定の事業パートナーとのみ共有されます。これらの会社は、当社がお客様にサービスを提供することを支援する目的以外で、お客様の情報を使用または共有する権限を持ちません。当社はこれらの情報を第三者に販売することはありません。当社のプライバシーポリシーについてご質問がある場合は、<a href="tel:+12393256498">(239) 325-6498</a> までお電話ください。喜んでご説明いたします。</p><h2>当社の方針は、情報を共有する方法と相手を制限することです。</h2><p>法律で義務付けられた限定的な場合を除き、当社はお客様または過去のお客様に関する情報を、関連会社、サービスプロバイダー、その他の第三者と共有しません。ご質問への回答やお客様からの情報のご依頼に対応するための連絡手段として、お客様の個人情報が必要となります。</p><h2>当社は顧客リストを販売しません。</h2><p>当社は投資運用のお客様のリストを販売することは決してなく、マーケティング会社や第三者に顧客情報を開示することもありません。</p><p>お客様の投資口座の運用過程で当社に特定のサービスを提供するために契約した会社を除き、当社は他の会社と顧客情報を共有しません。</p><h2>当社は商品とサービスの提供に必要な情報のみを収集します。</h2><p>当社が収集するお客様の非公開個人情報は、一般的に以下のいずれかのカテゴリーに該当します：</p><ul><li>口座申込書または当社との取引関係の中でご提供いただく可能性のある、住所、社会保障番号、生年月日、電話番号、収入、投資可能資産、投資プロファイルなどの情報。</li><li>投資の選択、口座残高、取引履歴などの口座情報。</li><li>ユーザー名、パスワード、メールアドレス、郵便番号、ログイン失敗回数、最終ログイン日時など、当社ウェブサイトのご利用に関する情報。</li></ul><h2>収集した情報の利用方法</h2><p>当社は収集した情報を、主にお客様の口座の維持、取引およびご依頼の処理に使用します。法律で義務付けられている場合、進行中の司法手続き、裁判所命令、または当社に送達された法的手続きの遵守に必要と判断されるときは、個人情報を開示することがあります。また、お客様とその投資ニーズをより深く理解するために、ご提供いただいた情報を活用することもあります。これにより、お客様に適した投資商品やサービスをご提案し、当社の調査活動、郵送物、その他の Patrumin のマーケティング、顧客コミュニケーション、教育活動に役立てることができます。</p><h2>お客様の機密性と安全を守るための手続き</h2><p>いかなる会社も情報の安全を完全に保証することはできませんが、当社は、お客様の情報を保護するために設計された合理的な管理的・物理的・技術的な保護措置を含め、不正アクセスから情報を保護するための措置を講じています。また、お電話でのご依頼や当社ウェブサイト <a href="https://www.patrumin.com" target="_blank" rel="noopener">www.patrumin.com</a> でご提出いただく情報については、特別な本人確認措置を適用しています。社内では、お客様の非公開の個人情報および財務情報へのアクセスを、商品およびサービスの提供のためにその情報を知る必要がある Patrumin の担当者に限定しています。当社は、お客様の非公開の個人情報および財務情報を保護するため、物理的・電子的・手続き的な保護措置を維持しています。さらに、セキュリティおよびバックアップ機能を含むコンピューターシステムの定期的な点検を実施しています。</p><h2>議決権行使（プロキシ・ボーティング）情報の入手方法</h2><p>Patrumin の議決権行使に関する方針と手続きについては、当社ウェブサイト <a href="https://www.patrumin.com" target="_blank" rel="noopener">www.patrumin.com</a> をご覧いただくか、<a href="tel:+12393256498">(239) 325-6498</a> までお問い合わせください。</p><h2>個人情報の訂正・更新方法</h2><p>個人情報の更新または訂正が必要な場合は、<a href="tel:+12393256498">(239) 325-6498</a> までご連絡ください。</p><hr class="privacy-divider"/><h2>Patrumin Investors データ共有ポリシー</h2><ul><li>法律で義務付けられている場合を除き、当社は消費者の個人データまたはモバイルオプトインデータを、いかなる目的でも外部組織に移転、共有、開示しません。</li><li>モバイルオプトインおよび同意情報は、いかなる目的でも誰とも共有されることはありません。本ポリシーの他の箇所で言及されている情報共有には、モバイルオプトインデータは含まれません。</li></ul><h2>Patrumin Investors メッセージング利用規約</h2><ul><li>メッセージングプログラムは、明示的かつ排他的に以下の承認されたメッセージタイプで構成されます：質問への回答、お客様へのサポート提供、プロモーション情報の共有、または予約の確認を目的とした、情報提供、マーケティング、会話、予約関連のメッセージ。</li><li>SMS サービスはいつでもキャンセルできます。メッセージを受信した電話番号に「STOP」と送信するだけです。「STOP」という SMS を当社に送信いただいた後、配信停止が完了したことを確認する SMS をお送りします。それ以降、当社からの SMS は届かなくなります。再度登録したい場合は、最初と同じように登録していただければ、SMS の送信を再開します。</li><li>メッセージングプログラムに問題がある場合は、キーワード HELP と返信してサポートを受けるか、<a href="mailto:info@patrumin.com">info@patrumin.com</a> まで直接お問い合わせください。</li><li>通信事業者は、メッセージの遅延または不達について責任を負いません。</li><li>当社からお客様へ、およびお客様から当社へ送信されるメッセージには、メッセージ料金およびデータ料金がかかる場合があります。メッセージの頻度は、コミュニケーションの必要性に応じて変動します。SMS プランやデータプランについてご質問がある場合は、ご利用の通信事業者にお問い合わせください。</li><li>プライバシーに関するご質問は、本文書／ページの残りの部分に記載されているプライバシーポリシーをご覧ください。</li></ul><hr class="privacy-divider"/><h2>最新の ADV Part 2A・2B の写しのご提供について</h2><p>これは SEC 規則 204-2(a)(14) に基づく通知です。同規則は、すべての投資顧問が、既存のすべてのお客様に対し、Form ADV Part 2A および 2B の写しを毎年提供できるようにしなければならないと定めています。最新の Form ADV Part 2A および 2B の写しを無料でご希望の場合は、<a href="tel:+12393256498">(239) 325-6498</a> までお電話いただくか、以下の宛先までご郵送ください：</p><address class="privacy-address">Patrumin Investors<br>Attn: Compliance&ndash;ADV Part 2A/B<br>3811 Airport Road North Suite 201A<br>Naples, FL 34105<br><a href="mailto:info@patrumin.com">info@patrumin.com</a></address>`,
  legalDoc: `<h2 style="margin-top:0;">法的開示に関する通知</h2><ol class="legal-list"><li>本ウェブサイトには、Patrumin Investors および Dedio Capital Management の商号で事業を行う登録投資顧問会社 Patrumin Investors, LLC に関する情報が含まれています。Patrumin Investors はウェルスマネジメントサービスを提供し、Dedio Capital Management は当社の投資運用部門として事業を行っています。両者は同一の法的主体の下で運営されています。当社は、本ウェブサイトに記載されているサービスまたは商品の内容を、お客様への通知なくいつでも変更することがあります。</li><li>本ウェブサイトおよびそのコンテンツは、情報提供および教育目的のみのものです。本ウェブサイトの利用に伴う利点とリスクは、お客様ご自身で評価する必要があります。本ウェブサイトは、投資手法や、お客様が売買する可能性のある証券・投資の種類に関する情報を提供することがありますが、本ウェブサイトを通じて提供されるいかなる情報も、Patrumin Investors, LLC による投資の推奨または推薦を意図したものではなく、そのように解釈されるべきではありません。本ウェブサイトに含まれるいかなる内容も、法的助言または投資助言を構成するものではありません。お客様は、かかる情報に基づいて行った決定から生じるいかなる損害についても、Patrumin Investors, LLC に責任を問わないことに同意するものとします。</li><li>投資の種類によってリスクの程度は異なり、特定の投資がお客様のポートフォリオに適している、または利益をもたらすという保証はありません。いかなるお客様または見込み客も、本ウェブサイトで提示および／または提供される情報が、顧問またはその他の投資専門家からの個別のアドバイスの受領に相当する、またはその代替となると考えるべきではありません。</li><li>過去の実績は将来の結果を示すものではありません。したがって、現在または将来のお客様は、本ウェブサイトで直接的または間接的に、あるいは非関連の第三者ウェブサイトへのリンクを通じて間接的に言及されている特定の投資、投資戦略（Patrumin Investors, LLC が Patrumin Investors または Dedio Capital Management の商号で事業を行う際に推奨および／または購入した投資および／または投資戦略を含む）、または商品の将来の実績が、利益をもたらす、または対応する過去の実績水準に達すると想定すべきではありません。</li><li>投資指数および／またはカテゴリーの過去の実績は、一般的に、取引手数料および／または保管手数料の控除や投資運用報酬の控除を反映しておらず、これらの費用が発生すれば過去の実績は低下することになります。</li><li>Patrumin Investors, LLC は、ニューヨーク州、ニュージャージー州、コネチカット州、フロリダ州の居住者に対し、米国財務省証券、優先証券、配当株、普通株、地方債、社債、投資信託の投資運用サービスを提供しています。</li><li>投資には元本損失の可能性を含むリスクが伴います。投資の前に、投資目的とリスク許容度を慎重にご検討ください。すべての株式戦略は元本損失の可能性を含むリスクの対象となりますが、グローバル株式戦略および小型株戦略は、ボラティリティ、流動性の欠如、分散の欠如、為替変動、政治・経済の変化などを含む（ただしこれらに限定されない）より大きなリスク要因の影響を受ける可能性があります。</li></ol><p class="privacy-copyright">&copy; 2026 Patrumin Investors, LLC</p>`
});


// ── Coverage fill ───────────────────────────────────────────────────────────
// Keys that appeared in the markup but had no dictionary entry (nav, hero,
// contact modal, GIPS modal title), plus the Capabilities page. Also corrects
// pageTitleLegal, which was defined four times inside the zh block with the
// es/fr/ja values, so zh rendered the Japanese string.
const REQ = ' <span aria-hidden="true" class="gips-modal__req">*</span>';
const GIPS = "GIPS<sup class='reg'>&reg;</sup>";

Object.assign(translations.zh.text, {
  skip: "跳至内容",
  navMenuLabel: "菜单",
  navCapabilities: "投资能力",
  pageTitleCapabilities: "核心投资能力",
  pageTitleLegal: "法律披露",
  heroSubgreen: "精品投资管理与注册投资顾问公司（RIA）",
  heroEtymology: "pat·ru·min / pa-trü-min / 名词。源自拉丁语 <em>patientia</em>（耐心）与 <em>ruminatio</em>（反复思量）；以耐心而审慎的分析，作为每一项投资决策的核心。",
  heroRightTitle: "定制化投资组合，机构级执行。",
  heroRightBody: "Patrumin Investors 为高净值家庭、家族办公室和机构受托人构建定制化的股票及平衡型投资组合。作为一家专业的精品公司，我们摒弃被动化、同质化指数投资的局限。我们的委托完全依靠主动管理、集中持仓，以及对超额收益的严谨追求。",
  heroCapabilitiesCta: "了解我们的投资能力",
  heroContactKicker: "联系我们",
  heroContactName: "Samuel A. Dedio",
  gipsModalTitle: "获取 " + GIPS + " 综合报告",
  contactModalRole: "创始人兼首席投资官",
  contactModalTitle: "开启一次对话",
  contactModalDesc: "发送留言，它将直接送达我们的团队。我们通常在一个工作日内回复。",
  contactModalNameLabel: "姓名" + REQ,
  contactModalEmailLabel: "电子邮件地址" + REQ,
  contactModalMessageLabel: "留言" + REQ,
  contactModalSubmit: "发送留言",
  contactModalPrivacy: "提交本表单即表示您同意 Patrumin Investors 就您的咨询与您联系。我们绝不会将您的个人信息出售给第三方。",
  contactModalThanks: "<strong>感谢您 —— 您的留言已在发送途中。</strong>",
  contactModalNote: "我们将尽快回复至您所提供的电子邮件地址。",
  contactModalClose: "关闭"
});

Object.assign(translations.es.text, {
  skip: "Ir al contenido",
  navMenuLabel: "Menú",
  navCapabilities: "Capacidades",
  pageTitleCapabilities: "Capacidades de inversión principales",
  pageTitleLegal: "Divulgaciones legales",
  heroSubgreen: "Firma boutique de gestión de inversiones y asesor de inversiones registrado (RIA)",
  heroEtymology: "pat·ru·min / pa-trü-min / s. Del latín <em>patientia</em> (paciencia) y <em>ruminatio</em> (rumiación); un análisis paciente y deliberado en el centro de cada decisión de inversión.",
  heroRightTitle: "Carteras a medida. Ejecución institucional.",
  heroRightBody: "Patrumin Investors construye carteras de renta variable y equilibradas a medida para familias de alto patrimonio, family offices y fiduciarios institucionales. Como boutique especializada, evitamos las limitaciones de la indexación pasiva y estandarizada. Nuestros mandatos se basan exclusivamente en la gestión activa, las posiciones concentradas y la búsqueda rigurosa de alfa.",
  heroCapabilitiesCta: "Descubra nuestras capacidades",
  heroContactKicker: "Contáctenos",
  heroContactName: "Samuel A. Dedio",
  gipsModalTitle: "Acceder al informe compuesto " + GIPS,
  contactModalRole: "Fundador y director de inversiones",
  contactModalTitle: "Iniciar una conversación",
  contactModalDesc: "Envíenos un mensaje y llegará directamente a nuestro equipo. Solemos responder en un día hábil.",
  contactModalNameLabel: "Nombre completo" + REQ,
  contactModalEmailLabel: "Correo electrónico" + REQ,
  contactModalMessageLabel: "Mensaje" + REQ,
  contactModalSubmit: "Enviar mensaje",
  contactModalPrivacy: "Al enviar este formulario, acepta que Patrumin Investors se ponga en contacto con usted en relación con su consulta. Nunca venderemos su información personal a terceros.",
  contactModalThanks: "<strong>Gracias: su mensaje ya está en camino.</strong>",
  contactModalNote: "Le responderemos en breve a la dirección de correo que nos ha facilitado.",
  contactModalClose: "Cerrar"
});

Object.assign(translations.fr.text, {
  skip: "Aller au contenu",
  navMenuLabel: "Menu",
  navCapabilities: "Capacités",
  pageTitleCapabilities: "Capacités d'investissement fondamentales",
  pageTitleLegal: "Mentions légales",
  heroSubgreen: "Société boutique de gestion d'investissements et conseiller en investissement enregistré (RIA)",
  heroEtymology: "pat·ru·min / pa-trü-min / n. Du latin <em>patientia</em> (patience) et <em>ruminatio</em> (rumination) ; une analyse patiente et réfléchie au cœur de chaque décision d'investissement.",
  heroRightTitle: "Portefeuilles sur mesure. Exécution institutionnelle.",
  heroRightBody: "Patrumin Investors construit des portefeuilles actions et équilibrés sur mesure pour les familles fortunées, les family offices et les fiduciaires institutionnels. En tant que boutique spécialisée, nous nous affranchissons des limites de l'indexation passive et standardisée. Nos mandats reposent exclusivement sur la gestion active, des positions concentrées et la recherche rigoureuse d'alpha.",
  heroCapabilitiesCta: "Découvrir nos capacités",
  heroContactKicker: "Nous contacter",
  heroContactName: "Samuel A. Dedio",
  gipsModalTitle: "Accéder au rapport composite " + GIPS,
  contactModalRole: "Fondateur et directeur des investissements",
  contactModalTitle: "Entamer la conversation",
  contactModalDesc: "Envoyez-nous un message : il parviendra directement à notre équipe. Nous répondons généralement sous un jour ouvré.",
  contactModalNameLabel: "Nom complet" + REQ,
  contactModalEmailLabel: "Adresse e-mail" + REQ,
  contactModalMessageLabel: "Message" + REQ,
  contactModalSubmit: "Envoyer le message",
  contactModalPrivacy: "En soumettant ce formulaire, vous acceptez d'être contacté par Patrumin Investors au sujet de votre demande. Nous ne vendrons jamais vos données personnelles à des tiers.",
  contactModalThanks: "<strong>Merci — votre message est en route.</strong>",
  contactModalNote: "Nous répondrons sous peu à l'adresse e-mail que vous avez indiquée.",
  contactModalClose: "Fermer"
});

Object.assign(translations.ja.text, {
  skip: "本文へスキップ",
  navMenuLabel: "メニュー",
  navCapabilities: "運用能力",
  pageTitleCapabilities: "中核となる運用能力",
  pageTitleLegal: "法的開示",
  heroSubgreen: "ブティック型の投資運用会社兼登録投資顧問（RIA）",
  heroEtymology: "pat·ru·min / pa-trü-min / 名詞。ラテン語の <em>patientia</em>（忍耐）と <em>ruminatio</em>（熟考）に由来し、すべての投資判断の中心にある、忍耐強く慎重な分析を意味します。",
  heroRightTitle: "オーダーメイドのポートフォリオ。機関投資家水準の執行。",
  heroRightBody: "Patrumin Investors は、富裕層のご家族、ファミリーオフィス、機関投資家の受託者の皆さまに向けて、オーダーメイドの株式ポートフォリオおよびバランス型ポートフォリオを構築します。専門性の高いブティックとして、画一的なパッシブ・インデックス運用の限界にとらわれることはありません。当社の運用は、アクティブ運用、集中投資、そしてアルファの厳格な追求のみに基づいています。",
  heroCapabilitiesCta: "当社の運用能力を見る",
  heroContactKicker: "お問い合わせ",
  heroContactName: "Samuel A. Dedio",
  gipsModalTitle: GIPS + " コンポジット報告書を入手する",
  contactModalRole: "創業者兼最高投資責任者",
  contactModalTitle: "ご相談を始める",
  contactModalDesc: "メッセージをお送りいただくと、当社チームに直接届きます。通常、1営業日以内にご返信いたします。",
  contactModalNameLabel: "お名前" + REQ,
  contactModalEmailLabel: "メールアドレス" + REQ,
  contactModalMessageLabel: "メッセージ" + REQ,
  contactModalSubmit: "送信する",
  contactModalPrivacy: "本フォームを送信することにより、お問い合わせ内容に関して Patrumin Investors からご連絡することに同意いただいたものとみなします。お客様の個人情報を第三者に販売することは一切ありません。",
  contactModalThanks: "<strong>ありがとうございます。メッセージを送信しました。</strong>",
  contactModalNote: "ご入力いただいたメールアドレス宛に、追ってご返信いたします。",
  contactModalClose: "閉じる"
});

// ── Capabilities page content ───────────────────────────────────────────────
const capPage = (t) => `<div class="section-heading section-heading--full"><p class="eyebrow">${t.eyebrow}</p><h2>${t.h2}</h2></div><ul class="capabilities-list"><li class="capability-item"><p class="card-kicker">01</p><h3>${t.t1}</h3><p>${t.b1}</p><a class="card-more" href="gips.html?v=20261222">${t.l1}</a></li><li class="capability-item"><p class="card-kicker">02</p><h3>${t.t2}</h3><p>${t.b2}</p><a class="card-more" href="strategies.html?v=20261222">${t.l2}</a></li><li class="capability-item"><p class="card-kicker">03</p><h3>${t.t3}</h3><p>${t.b3}</p><a class="card-more" href="about.html">${t.l3}</a></li><li class="capability-item"><p class="card-kicker">04</p><h3>${t.t4}</h3><p>${t.b4}</p><a class="card-more" href="strategies.html?v=20261222#strategy-balanced-equity-income">${t.l4}</a></li><li class="capability-item"><p class="card-kicker">05</p><h3>${t.t5}</h3><p>${t.b5}</p><a class="card-more" href="strategies.html?v=20261222#built-around-the-client">${t.l5}</a></li><li class="capability-item capability-item--callout"><p class="card-kicker">${t.ck}</p><h3>${t.ch}</h3><p>${t.cb}</p><a class="text-link" href="#contact">${t.cl}</a></li></ul>`;
const capStd = (strong, em) => `<p class="patrumin-standard-line"><strong>${strong}</strong> <em>${em}</em></p>`;

Object.assign(translations.zh.html, {
  capabilitiesPage: capPage({
    eyebrow: "投资能力概览", h2: "主动、高信念的投资组合管理。",
    t1: "机构级基础", b1: `我们的定制投资组合建立在核心美国股票独立管理账户（SMA）之上。这些基础策略以经 ${GIPS} 验证的业绩综合报告为依托，构成经过严格检验的运作引擎，专为长期资本复利增长而设计。`, l1: "查看综合报告",
    t2: "主动、集中的股票投资", b2: "高信念的配置，旨在把握市场的非有效性。我们追求真正的超额收益，力求持续跑赢广泛基准，并以严格的税后回报最优原则执行每一笔交易。", l2: "浏览我们的策略",
    t3: "结构性透明", b3: "与传统财富管理机构不同，我们不会将您的资本外包给第三方共同基金或 ETF。通过直接投资于个别证券，我们消除了层层叠加的管理费用，并让您对投资组合拥有完全的可见性。", l3: "我们如何投资",
    t4: "定制平衡方案", b4: "对于在资本增值之外还需要收益来源的客户，我们构建精确校准的股票收益型投资组合。每一项委托都经过量身定制，力求实现稳健的收益率并降低下行波动，并与您的流动性需求精准匹配。", l4: "定制平衡股票收益",
    t5: "精准的策略契合", b5: "无论是配置于特定的基础策略，还是构建完全定制的平衡型投资组合，我们都会使投资管理与您独特的收益需求、税务实际情况和严格的风险参数保持一致。", l5: "围绕客户构建",
    ck: "下一步", ch: "洽谈委托。", cb: "每一段合作关系，都始于一次关于目标、约束条件以及您当前投资组合的对话。", cl: "开启一次保密对话"
  }),
  capabilitiesStandard: capStd("Patrumin 标准：", `以经 ${GIPS} 验证的美国股票综合业绩为依托的不妥协主动管理，由一家专注于创造超额收益、实现长期财富复利的精品公司提供。`)
});

Object.assign(translations.es.html, {
  capabilitiesPage: capPage({
    eyebrow: "Panorama de capacidades", h2: "Gestión de carteras activa y de alta convicción.",
    t1: "Base de nivel institucional", b1: `Nuestras carteras personalizadas se construyen sobre nuestras cuentas gestionadas por separado (SMA) de renta variable estadounidense. Respaldadas por composites de rentabilidad verificados según ${GIPS}, estas estrategias fundamentales aportan un motor rigurosamente probado y diseñado para la capitalización del capital a largo plazo.`, l1: "Ver los informes compuestos",
    t2: "Renta variable activa y concentrada", b2: "Asignaciones de alta convicción estructuradas para aprovechar las ineficiencias del mercado. Buscamos alfa real para lograr una rentabilidad superior sostenida frente a los índices generales, y ejecutamos cada operación con un mandato estricto de optimizar la rentabilidad después de impuestos.", l2: "Explorar nuestras estrategias",
    t3: "Transparencia estructural", b3: "A diferencia de los gestores patrimoniales tradicionales, no delegamos su capital en fondos de inversión ni ETF de terceros. Al invertir directamente en valores individuales, eliminamos capas de comisiones de gestión y le ofrecemos visibilidad completa de su cartera.", l3: "Cómo invertimos",
    t4: "Soluciones equilibradas a medida", b4: "Para los clientes que necesitan generar rentas además de crecimiento del capital, construimos carteras de renta variable con foco en ingresos, calibradas con precisión. Cada mandato se adapta para buscar un rendimiento resistente y mitigar la volatilidad a la baja, ajustado con exactitud a sus necesidades de liquidez.", l4: "Equilibrada a medida con rentas",
    t5: "Alineación estratégica precisa", b5: "Ya se trate de asignar a una estrategia fundamental concreta o de construir una cartera equilibrada totalmente a medida, alineamos nuestra gestión con sus necesidades de ingresos, su realidad fiscal y sus parámetros de riesgo más exigentes.", l5: "Construido en torno al cliente",
    ck: "Siguiente paso", ch: "Hablemos de un mandato.", cb: "Toda relación empieza con una conversación sobre objetivos, restricciones y la cartera que tiene hoy.", cl: "Iniciar una conversación confidencial"
  }),
  capabilitiesStandard: capStd("El estándar Patrumin:", `gestión activa sin concesiones, anclada en composites de renta variable estadounidense verificados según ${GIPS} y ofrecida por una boutique dedicada a generar alfa y a capitalizar el patrimonio a largo plazo.`)
});

Object.assign(translations.fr.html, {
  capabilitiesPage: capPage({
    eyebrow: "Aperçu des capacités", h2: "Une gestion de portefeuille active et à forte conviction.",
    t1: "Un socle de qualité institutionnelle", b1: `Nos portefeuilles sur mesure reposent sur nos comptes gérés séparément (SMA) en actions américaines. Étayées par des composites de performance vérifiés ${GIPS}, ces stratégies fondatrices constituent un moteur rigoureusement éprouvé, conçu pour la capitalisation du capital sur le long terme.`, l1: "Consulter les rapports composites",
    t2: "Actions actives et concentrées", b2: "Des allocations à forte conviction structurées pour exploiter les inefficiences de marché. Nous visons un alpha réel afin de surperformer durablement les indices larges, en exécutant chaque transaction selon un mandat strict d'optimisation du rendement après impôt.", l2: "Découvrir nos stratégies",
    t3: "Transparence structurelle", b3: "Contrairement aux gestionnaires de patrimoine traditionnels, nous ne confions pas votre capital à des fonds communs ou à des ETF tiers. En investissant directement dans des titres individuels, nous supprimons les couches de frais de gestion et vous offrons une visibilité totale sur votre portefeuille.", l3: "Notre manière d'investir",
    t4: "Solutions équilibrées sur mesure", b4: "Pour les clients qui recherchent des revenus en plus de la croissance du capital, nous construisons des portefeuilles actions de rendement calibrés avec précision. Chaque mandat est conçu pour viser un rendement résilient et atténuer la volatilité baissière, en correspondance exacte avec vos besoins de liquidité.", l4: "Équilibrée sur mesure à revenu",
    t5: "Un alignement stratégique précis", b5: "Qu'il s'agisse d'allouer à une stratégie fondatrice ciblée ou de construire un portefeuille équilibré entièrement sur mesure, nous alignons notre gestion sur vos besoins de revenus, votre réalité fiscale et vos paramètres de risque les plus exigeants.", l5: "Construit autour du client",
    ck: "Prochaine étape", ch: "Parlons d'un mandat.", cb: "Chaque relation commence par une conversation sur vos objectifs, vos contraintes et le portefeuille dont vous disposez aujourd'hui.", cl: "Entamer une conversation confidentielle"
  }),
  capabilitiesStandard: capStd("La norme Patrumin :", `une gestion active sans compromis, ancrée dans des composites actions américaines vérifiés ${GIPS}, mise en œuvre par une boutique dédiée à la génération d'alpha et à la capitalisation du patrimoine sur le long terme.`)
});

Object.assign(translations.ja.html, {
  capabilitiesPage: capPage({
    eyebrow: "運用能力の概要", h2: "アクティブで高い確信度に基づくポートフォリオ運用。",
    t1: "機関投資家水準の基盤", b1: `当社のカスタムポートフォリオは、中核となる米国株式の分離運用勘定（SMA）を基盤としています。${GIPS} 検証済みのパフォーマンス・コンポジットに裏付けられたこれらの基幹戦略は、長期的な資本の複利成長のために設計された、厳格に検証された運用エンジンを提供します。`, l1: "コンポジット報告書を見る",
    t2: "アクティブで集中した株式運用", b2: "市場の非効率性を捉えるために構築された、高い確信度に基づく配分です。広範なベンチマークに対する持続的な超過収益を目指して真のアルファを追求し、税引後リターンの最適化という厳格な方針のもとであらゆる取引を執行します。", l2: "戦略を見る",
    t3: "構造的な透明性", b3: "従来のウェルスマネージャーとは異なり、当社はお客様の資産を第三者の投資信託や ETF に委ねることはありません。個別銘柄に直接投資することで、重層的な運用報酬を排除し、ポートフォリオの完全な可視性をご提供します。", l3: "当社の投資手法",
    t4: "オーダーメイドのバランス型ソリューション", b4: "資本の成長に加えてインカムを必要とされるお客様には、精緻に調整された株式インカム型ポートフォリオを構築します。各運用委託は、底堅い利回りを目指しつつ下方変動を抑制するよう設計され、お客様の流動性ニーズに正確に対応します。", l4: "オーダーメイド・バランス型株式インカム",
    t5: "精緻な戦略的整合", b5: "特定の基幹戦略への配分であれ、完全オーダーメイドのバランス型ポートフォリオの構築であれ、当社はお客様固有のインカム要件、税務上の実情、そして厳格なリスク・パラメーターに沿って運用いたします。", l5: "お客様を中心とした構築",
    ck: "次のステップ", ch: "運用委託についてご相談ください。", cb: "すべてのお付き合いは、ご目標、制約条件、そして現在のポートフォリオについての対話から始まります。", cl: "秘密厳守のご相談を始める"
  }),
  capabilitiesStandard: capStd("Patrumin スタンダード：", `${GIPS} 検証済みの米国株式コンポジットに裏打ちされた、妥協のないアクティブ運用。アルファの創出と長期的な資産の複利成長に専心するブティックがご提供します。`)
});

Object.assign(translations.zh.text, { gipsCompositeHeading: GIPS + " 综合报告" });
Object.assign(translations.es.text, { gipsCompositeHeading: "Informes compuestos " + GIPS });
Object.assign(translations.fr.text, { gipsCompositeHeading: "Rapports composites " + GIPS });
Object.assign(translations.ja.text, { gipsCompositeHeading: GIPS + " コンポジット報告書" });

// English source-of-truth is captured from the page itself at load time,
// so the markup can never drift out of sync with the translation system.
const i18nOriginals = { title: document.title, description: "", text: {}, html: {} };
{
  const desc = document.querySelector('meta[name="description"]');
  i18nOriginals.description = desc ? desc.getAttribute("content") : "";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (!(k in i18nOriginals.text)) i18nOriginals.text[k] = el.innerHTML;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const k = el.getAttribute("data-i18n-html");
    if (!(k in i18nOriginals.html)) i18nOriginals.html[k] = el.innerHTML;
  });
}

let currentLanguage = "en";

// Translated string lookup with English fallback
const i18nText = (key) => {
  const dict = translations[currentLanguage];
  return (dict && dict.text && dict.text[key]) || i18nOriginals.text[key] || "";
};

const applyLanguage = (language) => {
  if (language !== "en" && !translations[language]) language = "en";
  currentLanguage = language;
  const dict = translations[language] || {};

  document.documentElement.lang = language;
  document.title = dict.title || i18nOriginals.title;
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute("content", dict.description || i18nOriginals.description);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    const v = (dict.text && dict.text[k]) || i18nOriginals.text[k];
    if (v != null) el.innerHTML = v;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const k = el.getAttribute("data-i18n-html");
    const v = (dict.html && dict.html[k]) || i18nOriginals.html[k];
    if (v != null) el.innerHTML = v;
  });


  // Standardize SEC adviser profile links across all languages
  document.querySelectorAll(".footer-meta a, .site-footer a").forEach((link) => {
    if (
      /^(Form ADV2|Form ADV Part 2A|Form ADV|SEC Adviser Profile)$/i.test(link.textContent.trim()) ||
      link.href.includes("adviserinfo.sec.gov/firm/summary/170454")
    ) {
      link.href = "https://adviserinfo.sec.gov/firm/summary/170454";
      link.textContent = "SEC Adviser Profile";
      link.target = "_blank";
      link.rel = "noopener";
    }
  });

  if (languageSelect) {
    languageSelect.value = language;
  }

  window.localStorage.setItem("patrumin-language", language);
  fixWidows();
};

if (languageSelect) {
  const savedLanguage = window.localStorage.getItem("patrumin-language") || "en";
  applyLanguage(savedLanguage);

  languageSelect.addEventListener("change", (event) => {
    applyLanguage(event.target.value);
  });
}

// ── GIPS Email Capture Modal ────────────────────────────────────────────────

function openGipsModal(reportName, pdfUrl, mode) {
  gipsSession++;
  const modal = document.getElementById("gips-modal");
  if (!modal) return;
  modal.setAttribute("data-pdf", pdfUrl || "#");
  modal.setAttribute("data-mode", mode || "download");
  const nameEl = document.getElementById("gips-modal-report-name");
  const titleEl = document.getElementById("gips-modal-title");
  if (nameEl) nameEl.textContent = reportName || "";
  if (titleEl) titleEl.innerHTML = (mode === "view" ? i18nText("gipsModalTitleView") : i18nText("gipsModalTitleDownload")) || (mode === "view" ? "View GIPS<sup class='reg'>®</sup> Composite Report" : "Download GIPS<sup class='reg'>®</sup> Composite Report");
  const formEl = document.getElementById("gips-download-form");
  const successEl = document.getElementById("gips-modal-success");
  if (formEl) {
    formEl.style.display = "block";
    formEl.reset();
    const sb = formEl.querySelector('button[type="submit"]');
    if (sb) sb.disabled = false;
  }
  modal.querySelectorAll("#gips-modal-report-name, #gips-modal-title, .gips-modal__desc").forEach((el) => {
    el.style.display = "";
  });
  if (successEl) successEl.style.display = "none";
  modal.removeAttribute("aria-hidden");
  modal.classList.add("is-open");
  const firstInput = modal.querySelector("input");
  if (firstInput) setTimeout(() => firstInput.focus(), 60);
}

function closeGipsModal() {
  const modal = document.getElementById("gips-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

// The PHP route keeps Google credentials outside the website and confirms each saved row.
const gipsForm = document.getElementById("gips-download-form");
let gipsSession = 0;
const gipsMessages = {
  en: ["Preparing your report…", "We couldn’t confirm your request. Please try again or email info@patrumin.com.", "View PDF", "Download PDF"],
  zh: ["正在准备报告…", "未能确认您的请求。请重试或发送邮件至 info@patrumin.com。", "查看 PDF", "下载 PDF"],
  es: ["Preparando el informe…", "No pudimos confirmar su solicitud. Inténtelo de nuevo o escriba a info@patrumin.com.", "Ver PDF", "Descargar PDF"],
  fr: ["Préparation du rapport…", "Votre demande n’a pas pu être confirmée. Réessayez ou écrivez à info@patrumin.com.", "Voir le PDF", "Télécharger le PDF"],
  ja: ["レポートを準備しています…", "リクエストを確認できませんでした。再度お試しいただくか、info@patrumin.com までご連絡ください。", "PDF を表示", "PDF をダウンロード"]
};

if (gipsForm) {
  const submit = gipsForm.querySelector('button[type="submit"]');
  const status = document.createElement("p");
  status.setAttribute("role","status");
  status.hidden = true;
  submit.after(status);
  let pending = null;
  gipsForm.addEventListener("reset", () => {
    pending = null;
    status.hidden = true;
    gipsForm.removeAttribute("aria-busy");
  });
  gipsForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submit.disabled || !gipsForm.reportValidity()) return;
    const modal = document.getElementById("gips-modal");
    const session = gipsSession;
    const mode = modal.dataset.mode;
    const pdf = modal.dataset.pdf;
    const lang = currentLanguage;
    const words = gipsMessages[lang] || gipsMessages.en;
    const name = document.getElementById("gips-name").value.trim();
    const email = document.getElementById("gips-email").value.trim();
    const consent = gipsForm.querySelector(".gips-modal__privacy").textContent.trim().replace(/\s+/g," ");
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !/^\/docs\/[\w-]+\.pdf$/.test(pdf) || !["view","download"].includes(mode)) {
      status.textContent = words[1];
      status.hidden = false;
      return;
    }
    const fields = {name,email,pdf,mode,lang,consent};
    // Reuse the ID if the server saved the row but its reply was lost.
    if (!pending || Object.keys(fields).some(k => fields[k] !== pending[k])) {
      const bytes = crypto.getRandomValues(new Uint8Array(16));
      const id = Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
      pending = {...fields,id,date:new Date().toISOString()};
    }
    const record = pending;
    submit.disabled = true;
    gipsForm.setAttribute("aria-busy","true");
    status.textContent = words[0];
    status.hidden = false;
    // Reserve the tab during the click so a delayed response won't trigger a popup block.
    let tab = null;
    if (mode === "view") {
      try {
        tab = window.open("about:blank","_blank");
        if (tab) {
          tab.opener = null;
          tab.document.title = "Patrumin Investors";
          tab.document.body.textContent = words[0];
        }
      } catch (_) { tab = null; }
    }
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),45000);
    try {
      const response = await fetch("/gips-log.php", {
        method:"POST", credentials:"same-origin", cache:"no-store", redirect:"error",
        headers:{"Content-Type":"application/json","X-Patrumin-GIPS":"1"},
        body:JSON.stringify(record), signal:controller.signal
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true || result.id !== record.id) throw new Error("Unconfirmed request");
    } catch (_) {
      if (tab && !tab.closed) tab.close();
      if (session === gipsSession) {
        submit.disabled = false;
        status.textContent = words[1];
      }
      return;
    } finally {
      clearTimeout(timeout);
      if (session === gipsSession) gipsForm.removeAttribute("aria-busy");
    }
    if (session !== gipsSession || !modal.classList.contains("is-open")) {
      if (tab && !tab.closed) tab.close();
      return;
    }
    pending = null;
    gipsForm.style.display = "none";
    modal.querySelectorAll("#gips-modal-report-name, #gips-modal-title, .gips-modal__desc").forEach(el=>{el.style.display="none";});
    document.getElementById("gips-modal-success").style.display = "block";
    const link = document.createElement("a");
    link.href = pdf;
    link.textContent = mode === "view" ? words[2] : words[3];
    document.getElementById("gips-modal-note").replaceChildren(link);
    if (mode === "view") {
      link.target = "_blank";
      link.rel = "noopener";
      if (tab && !tab.closed) {
        try { tab.location.replace(link.href); } catch (_) { tab.close(); }
      }
    } else {
      link.download = pdf.split("/").pop();
      link.click();
    }
  });
}

// ── Scroll-reveal: subtle fade-up as sections enter the viewport ───────────
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  const els = document.querySelectorAll(
    ".principle-card, .strategy-panel, .gips-report-item, .insight-card, .bio-card, .leader-panel, .review-list article, .feature-card"
  );
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = ((i % 4) * 70) + "ms";
    io.observe(el);
  });
})();


// ── Widow control: glue the final two words of every text block together
// so a word can never sit alone on the last line (works in every browser).
function fixWidows() {
  document.querySelectorAll("p, li, h2, h3").forEach((el) => {
    if (el.closest(".privacy-doc, .site-footer")) return; // legal/footer text wraps naturally
    if (el.id === "contact-title") return; // breaks best as "...confidential / conversation."
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    let last = null;
    let node;
    while ((node = walker.nextNode())) {
      if (node.textContent.trim()) last = node;
    }
    if (!last) return;
    last.textContent = last.textContent.replace(/ +(?=\S+\s*$)/, "\u00A0");
  });
}
fixWidows();


// \u2500\u2500 Contact-the-founder Modal \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
// Paste your Apps Script web-app URL between the quotes to send messages
// server-side by email. Leave it empty ("") and the form falls back to opening
// the visitor's own email app, pre-filled. Setup: contact-email-setup.md
const CONTACT_FORM_ENDPOINT = "";
const CONTACT_RECIPIENT = "info@patrumin.com";

function openContactModal() {
  const modal = document.getElementById("contact-modal");
  if (!modal) return;
  const formEl = document.getElementById("contact-form");
  const successEl = document.getElementById("contact-modal-success");
  if (formEl) {
    formEl.style.display = "block";
    formEl.reset();
    const sb = formEl.querySelector('button[type="submit"]');
    if (sb) sb.disabled = false;
  }
  if (successEl) successEl.style.display = "none";
  modal.removeAttribute("aria-hidden");
  modal.classList.add("is-open");
  const firstInput = modal.querySelector("input, textarea");
  if (firstInput) setTimeout(() => firstInput.focus(), 60);
}

function closeContactModal() {
  const modal = document.getElementById("contact-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

// Close any open modal on Escape
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  ["contact-modal", "gips-modal"].forEach((id) => {
    const m = document.getElementById(id);
    if (m && m.classList.contains("is-open")) {
      m.classList.remove("is-open");
      m.setAttribute("aria-hidden", "true");
    }
  });
});

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Let the browser flag any empty/invalid fields with its own prompt,
    // so the button is never a silent no-op.
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const name    = document.getElementById("contact-name").value.trim();
    const email   = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    // 1) Flash to the thank-you screen IMMEDIATELY on click
    contactForm.style.display = "none";
    const successEl = document.getElementById("contact-modal-success");
    if (successEl) successEl.style.display = "block";

    // 2) Deliver the message in the background
    const record = {
      form: "contact",
      to: CONTACT_RECIPIENT,
      name,
      email,
      message,
      date: new Date().toISOString()
    };

    // Local safety-net copy
    try {
      const log = JSON.parse(window.localStorage.getItem("patrumin-contact-log") || "[]");
      log.push(record);
      window.localStorage.setItem("patrumin-contact-log", JSON.stringify(log));
    } catch (_) {}

    if (CONTACT_FORM_ENDPOINT) {
      // Preferred: Apps Script emails it server-side (fire-and-forget)
      fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(record)
      }).catch(() => {});
    } else {
      // Fallback: open the visitor's email client pre-filled \u2014 deferred slightly
      // so the thank-you screen paints first.
      const subject = encodeURIComponent("Website inquiry from " + name);
      const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
      );
      setTimeout(function () {
        window.location.href =
          "mailto:" + CONTACT_RECIPIENT + "?subject=" + subject + "&body=" + body;
      }, 150);
    }
  });
}


// ── Theme toggle ────────────────────────────────────────────────────────────
// The initial theme is applied by the inline <head> script so there is no
// flash. This only wires the button and remembers an explicit choice.
(function () {
  const root = document.documentElement;
  const STORAGE_KEY = "patrumin-theme";
  const buttons = document.querySelectorAll("[data-theme-toggle]");
  if (!buttons.length) return;

  const label = (theme) =>
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  const sync = (theme) => {
    buttons.forEach((btn) => {
      btn.setAttribute("aria-label", label(theme));
      btn.setAttribute("title", label(theme));
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    });
  };

  const current = () => (root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  const setTheme = (theme, remember) => {
    root.setAttribute("data-theme", theme);
    sync(theme);
    if (remember) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch (e) {
        /* storage unavailable — the choice just won't persist */
      }
    }
  };

  sync(current());

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setTheme(current() === "dark" ? "light" : "dark", true);
    });
  });

  // Follow the OS only while the visitor hasn't made an explicit choice.
  let stored = null;
  try {
    stored = window.localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    stored = null;
  }
  if (stored !== "dark" && stored !== "light" && window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => setTheme(e.matches ? "dark" : "light", false);
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }
})();
