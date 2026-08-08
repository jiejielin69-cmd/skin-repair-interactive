/* global gsap */

const layers = [
  {
    id: "film",
    order: "01",
    name: "皮脂膜",
    english: "surface film",
    signal: "防护",
    tone: "#d9b67b",
    toneSoft: "rgba(217, 182, 123, 0.24)",
    diagnosis:
      "皮脂膜受损，肌肤表面的保护性脂质减少，水分更容易蒸发，触感先从紧绷开始。",
    symptoms: ["干燥", "缺水", "紧绷"],
    focus: "补充油脂、缓解紧绷，再用润泽质地把水分留在肌肤表面。",
    products: [
      { image: "image8.png", name: "按摩霜 / 洁面", role: "温和清洁与柔润" },
      { image: "image7.jpeg", name: "精华油", role: "补充脂质" },
      { image: "image9.png", name: "润泽修护霜", role: "锁水成膜" },
    ],
  },
  {
    id: "corneum",
    order: "02",
    name: "角质层",
    english: "stratum corneum",
    signal: "锁水",
    tone: "#edb98b",
    toneSoft: "rgba(237, 185, 139, 0.24)",
    diagnosis:
      "角质层排列松散，屏障像一面出现缝隙的墙：水分不稳，外界刺激更容易进入。",
    symptoms: ["干燥", "脱皮", "局部毛孔粗大", "敏感"],
    focus: "先安抚与补水，再用霜体强化角质层的锁水与耐受力。",
    products: [
      { image: "image16.png", name: "爽肤水", role: "补水舒缓" },
      { image: "image17.png", name: "按摩霜", role: "柔润角质" },
      { image: "image15.png", name: "颜乳霜 / 多效修护霜", role: "强化屏障" },
    ],
  },
  {
    id: "granular",
    order: "03",
    name: "颗粒层",
    english: "granular layer",
    signal: "透亮",
    tone: "#b9c78a",
    toneSoft: "rgba(185, 199, 138, 0.24)",
    diagnosis:
      "颗粒层状态不佳时，肌肤的光线折射变得不均匀，肤色看起来暗哑、缺少通透感。",
    symptoms: ["面部暗哑", "无光泽", "肤色不均", "色素沉着"],
    focus: "把补水作为底层准备，再用精华集中改善暗哑与肤色不均。",
    products: [
      { image: "image27.png", name: "爽肤水", role: "润泽打底" },
      { image: "image26.png", name: "石斛精华", role: "提亮匀色" },
    ],
  },
  {
    id: "spinous",
    order: "04",
    name: "有棘层",
    english: "spinous layer",
    signal: "稳定",
    tone: "#d99882",
    toneSoft: "rgba(217, 152, 130, 0.24)",
    diagnosis:
      "有棘层的细胞连接与防御状态下降，肌肤容易出现炎症信号，色泽和弹性一起变得不稳定。",
    symptoms: ["暗沉", "长斑", "弹性下降", "红血丝", "丘疹", "过敏"],
    focus: "先稳定敏感与泛红，再用精华和面霜做持续的修护支持。",
    products: [
      { image: "image35.png", name: "修护精华", role: "稳定泛红" },
      { image: "image34.png", name: "爽肤水", role: "舒缓补水" },
      { image: "image31.png", name: "石斛面霜", role: "巩固修护" },
    ],
  },
  {
    id: "basal",
    order: "05",
    name: "基底层",
    english: "basal layer",
    signal: "更新",
    tone: "#a98ca5",
    toneSoft: "rgba(169, 140, 165, 0.24)",
    diagnosis:
      "基底层更新节奏变慢，水油失衡、松弛与色斑等问题会同时显现，肌肤恢复需要更长的周期。",
    symptoms: ["干燥", "松弛", "毛孔粗大", "外油内干", "长斑"],
    focus: "补水后建立持续修护节奏，让面膜与精华承担周期性更新支持。",
    products: [
      { image: "image39.png", name: "爽肤水", role: "平衡水分" },
      { image: "image38.jpeg", name: "石斛面膜", role: "密集滋养" },
      { image: "image40.png", name: "修护精华", role: "支持更新" },
    ],
  },
  {
    id: "dermis",
    order: "06",
    name: "真皮层",
    english: "dermis",
    signal: "支撑",
    tone: "#c87d81",
    toneSoft: "rgba(200, 125, 129, 0.24)",
    diagnosis:
      "真皮层的胶原与弹性支撑减弱，真性皱纹、松弛下垂等衰老迹象会从轮廓和纹理上被看见。",
    symptoms: ["真性皱纹", "松弛下垂", "衰老迹象"],
    focus: "以补水打底，叠加高阶抗老组合，持续关注轮廓支撑与纹理表现。",
    products: [
      { image: "image47.png", name: "爽肤水", role: "润泽打底" },
      { image: "image46-small-king.png", name: "小王者", role: "夜间重建霜" },
      { image: "image46-great-king.png", name: "大王者", role: "活力焕颜霜" },
    ],
  },
];

const root = document.documentElement;
const layerButtons = Array.from(document.querySelectorAll("[data-layer]"));
const panel = document.querySelector("[data-testid='detail-panel']");
const symptomList = document.querySelector("[data-testid='symptom-list']");
const productList = document.querySelector("[data-testid='product-list']");
const title = document.querySelector("[data-layer-title]");
const english = document.querySelector("[data-layer-english]");
const number = document.querySelector("[data-layer-number]");
const diagnosis = document.querySelector("[data-layer-diagnosis]");
const focus = document.querySelector("[data-layer-focus]");
const currentIndex = document.querySelector("[data-current-index]");
const panelState = document.querySelector("[data-panel-state]");
const previousButton = document.querySelector("[data-nav='prev']");
const nextButton = document.querySelector("[data-nav='next']");

let activeIndex = 0;
let transitionTimeline = null;
let fallbackTimer = null;
const prefersReducedMotion = window.matchMedia
  ? window.matchMedia("(prefers-reduced-motion: reduce)")
  : { matches: false };

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;",
    };
    return entities[character];
  });
}

function renderSymptoms(layer) {
  symptomList.innerHTML = layer.symptoms
    .map((symptom) => `<span class="symptom-tag">${escapeHtml(symptom)}</span>`)
    .join("");
}

function renderProducts(layer) {
  productList.innerHTML = layer.products
    .map(
      (product, index) => `
        <article class="product-card" data-product-card style="--product-index: ${index}">
          <div class="product-visual">
            <span class="product-step">${String(index + 1).padStart(2, "0")}</span>
            <img src="assets/${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
          </div>
          <div class="product-meta">
            <strong title="${escapeHtml(product.name)}">${escapeHtml(product.name)}</strong>
            <span title="${escapeHtml(product.role)}">${escapeHtml(product.role)}</span>
          </div>
        </article>
      `,
    )
    .join("");
}

function resetAnimatedStyles(elements) {
  elements.forEach((element) => {
    element.style.opacity = "";
    element.style.transform = "";
    element.style.visibility = "";
  });
}

function animatePanel() {
  const animatedElements = Array.from(panel.querySelectorAll("[data-animate]"));
  const cards = Array.from(panel.querySelectorAll("[data-product-card]"));
  const reduceMotion = prefersReducedMotion.matches;
  const canAnimate = window.gsap && !reduceMotion;

  if (transitionTimeline) {
    transitionTimeline.kill();
    transitionTimeline = null;
  }
  if (fallbackTimer) {
    window.clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }
  panel.classList.remove("is-switching");

  if (!canAnimate) {
    resetAnimatedStyles(animatedElements.concat(cards));
    if (reduceMotion) {
      panel.setAttribute("aria-busy", "false");
      return;
    }

    // Keep the interaction animated when the runtime blocks GSAP.
    void panel.offsetWidth;
    panel.classList.add("is-switching");
    panel.setAttribute("aria-busy", "true");
    fallbackTimer = window.setTimeout(() => {
      panel.classList.remove("is-switching");
      panel.setAttribute("aria-busy", "false");
      fallbackTimer = null;
    }, 760);
    return;
  }

  panel.setAttribute("aria-busy", "true");
  transitionTimeline = window.gsap.timeline({
    defaults: { ease: "power3.out" },
    onComplete: () => {
      panel.setAttribute("aria-busy", "false");
      resetAnimatedStyles(animatedElements.concat(cards));
    },
  });
  transitionTimeline.fromTo(
    animatedElements,
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, duration: 0.34, stagger: 0.045 },
  );
  transitionTimeline.fromTo(
    cards,
    { opacity: 0, y: 15 },
    { opacity: 1, y: 0, duration: 0.38, stagger: 0.065 },
    "-=0.16",
  );
}

function updateNavigation() {
  previousButton.disabled = layers.length < 2;
  nextButton.disabled = layers.length < 2;
  previousButton.setAttribute("aria-label", `上一层：${layers[(activeIndex - 1 + layers.length) % layers.length].name}`);
  nextButton.setAttribute("aria-label", `下一层：${layers[(activeIndex + 1) % layers.length].name}`);
}

function indexFromHash() {
  const hashId = window.location.hash.slice(1).toLowerCase();
  const index = layers.findIndex((layer) => layer.id === hashId);
  return index === -1 ? 0 : index;
}

function selectLayer(index, { focusButton = false, animate = true } = {}) {
  const nextIndex = (index + layers.length) % layers.length;
  const layer = layers[nextIndex];
  activeIndex = nextIndex;

  layerButtons.forEach((button) => {
    const isActive = button.dataset.layer === layer.id;
    button.setAttribute("aria-pressed", String(isActive));
    button.classList.toggle("is-active", isActive);
    if (isActive && focusButton) button.focus({ preventScroll: true });
  });

  root.style.setProperty("--active-tone", layer.tone);
  root.style.setProperty("--active-tone-soft", layer.toneSoft);
  panelState.textContent = `${layer.name} · 当前层`;
  number.textContent = layer.order;
  title.textContent = layer.name;
  english.textContent = layer.english;
  diagnosis.textContent = layer.diagnosis;
  focus.textContent = layer.focus;
  currentIndex.textContent = layer.order;
  renderSymptoms(layer);
  renderProducts(layer);
  updateNavigation();
  if (window.location.hash !== `#${layer.id}`) {
    window.history.replaceState(null, "", `#${layer.id}`);
  }
  if (animate) {
    animatePanel();
  } else {
    resetAnimatedStyles(Array.from(panel.querySelectorAll("[data-animate], [data-product-card]")));
    panel.setAttribute("aria-busy", "false");
  }
}

layerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const index = layers.findIndex((layer) => layer.id === button.dataset.layer);
    if (index !== -1) selectLayer(index);
  });
});

previousButton.addEventListener("click", () => selectLayer(activeIndex - 1, { focusButton: true }));
nextButton.addEventListener("click", () => selectLayer(activeIndex + 1, { focusButton: true }));

document.addEventListener("keydown", (event) => {
  const target = event.target;
  if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    selectLayer(activeIndex - 1, { focusButton: true });
  }
  if (event.key === "ArrowRight") {
    event.preventDefault();
    selectLayer(activeIndex + 1, { focusButton: true });
  }
});

if (typeof prefersReducedMotion.addEventListener === "function") {
  prefersReducedMotion.addEventListener("change", () => animatePanel());
}

// The first layer is ready for a presenter to explain as soon as the page opens.
selectLayer(indexFromHash(), { animate: false });

window.addEventListener("hashchange", () => {
  const nextIndex = indexFromHash();
  if (nextIndex !== activeIndex) selectLayer(nextIndex, { animate: false });
});

window.skinRepairLayers = layers;
window.selectSkinLayer = selectLayer;
