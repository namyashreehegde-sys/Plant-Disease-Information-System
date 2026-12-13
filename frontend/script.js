const FALLBACK_DISEASES = [
  {
    id: "late-blight",
    name: "Late Blight",
    pathogen: "Phytophthora infestans (Oomycete)",
    category: "Vegetables",
    crops: ["Tomato", "Potato"],
    severity: "High",
    summary: "Rapidly spreading water-mold infection capable of destroying entire tomato and potato fields within days under cool, wet conditions.",
    symptoms: [
      "Irregular, water-soaked pale green to dark brown lesions on leaf tips and margins",
      "White, cottony fungal growth on the underside of leaves during humid mornings",
      "Dark brown, firm, greasy-looking blotches on tomato fruits and sunken tuber rot in potatoes",
      "Rapid blackening and collapse of stems and foliage"
    ],
    prevention: [
      "Plant certified disease-free seed tubers and blight-resistant tomato varieties",
      "Avoid overhead irrigation; water at the soil line early in the day",
      "Space plants widely and stake tomatoes to improve canopy airflow",
      "Apply preventative copper or mancozeb-based fungicides before prolonged wet weather",
      "Destroy volunteer potato/tomato plants and cull piles promptly"
    ],
    conditions: "Cool temperatures (10°C–20°C) combined with high relative humidity (>90%), fog, or frequent rainfall."
  },
  {
    id: "early-blight",
    name: "Early Blight",
    pathogen: "Alternaria solani (Fungus)",
    category: "Vegetables",
    crops: ["Tomato", "Potato", "Eggplant"],
    severity: "Moderate",
    summary: "Common foliar fungal disease characterized by concentric target-like rings on older lower leaves, leading to premature defoliation and sunscald.",
    symptoms: [
      "Dark brown circular spots with distinct concentric rings ('bull's-eye' pattern) on older leaves",
      "Yellowing (chlorosis) surrounding leaf lesions that progresses upward through the canopy",
      "Dark, leathery sunken spots near the stem end of ripening tomato fruits",
      "Girdling dark lesions on seedling stems ('collar rot')"
    ],
    prevention: [
      "Practice a 3-year crop rotation away from solanaceous crops",
      "Apply organic mulch around plant bases to block soil-borne spore splash",
      "Prune lower leaves up to 30 cm from the ground once plants are established",
      "Maintain adequate potassium and nitrogen nutrition to avoid plant stress"
    ],
    conditions: "Warm temperatures (24°C–29°C) alternating with heavy dew, rain, or high humidity."
  },
  {
    id: "downy-mildew-cucurbits",
    name: "Cucurbit Downy Mildew",
    pathogen: "Pseudoperonospora cubensis (Oomycete)",
    category: "Vegetables",
    crops: ["Cucumber", "Pumpkin", "Squash", "Melon"],
    severity: "High",
    summary: "Destructive foliar disease of cucurbits causing angular yellow leaf spots bounded by leaf veins and rapid vine collapse.",
    symptoms: [
      "Angular yellow (chlorotic) spots restricted by small leaf veins on the upper surface",
      "Purplish-gray to dark spore masses on leaf undersides under high humidity",
      "Lesions turn necrotic brown and curl upward, giving leaves a scorched appearance",
      "Stunted fruit development and poor sugar accumulation due to leaf loss"
    ],
    prevention: [
      "Select downy mildew-resistant cucumber and melon cultivars",
      "Use drip irrigation and trellising to keep foliage dry",
      "Monitor regional disease forecast alerts and apply protectant fungicides early",
      "Remove and dispose of heavily infected vines away from compost piles"
    ],
    conditions: "Moderate temperatures (15°C–22°C) with overnight dew or prolonged leaf wetness."
  },
  {
    id: "bacterial-leaf-spot",
    name: "Bacterial Leaf Spot",
    pathogen: "Xanthomonas campestris pv. vesicatoria (Bacterium)",
    category: "Vegetables",
    crops: ["Bell Pepper", "Chili", "Tomato"],
    severity: "Moderate",
    summary: "Seed-borne and splash-dispersed bacterial infection causing water-soaked leaf lesions and raised, scabby spots on fruits.",
    symptoms: [
      "Small, water-soaked circular spots on leaves that turn dark brown to black",
      "Shot-hole appearance when dead centers of leaf spots drop out",
      "Raised, rough, corky scabs on pepper and tomato fruits reducing marketability",
      "Severe premature leaf drop exposing fruits to sunscald"
    ],
    prevention: [
      "Use pathogen-free certified seeds or hot-water seed treatment",
      "Avoid working in fields when foliage is wet to prevent mechanical spread",
      "Sanitize stakes, trays, and pruning tools between seasons",
      "Apply fixed copper sprays combined with biological bactericides at early symptom onset"
    ],
    conditions: "Warm, humid weather (25°C–30°C) with wind-driven rain or overhead sprinkler irrigation."
  },
  {
    id: "rice-blast",
    name: "Rice Blast",
    pathogen: "Magnaporthe oryzae (Fungus)",
    category: "Cereals",
    crops: ["Rice"],
    severity: "High",
    summary: "One of the most damaging fungal diseases of rice worldwide, capable of infecting leaves, nodes, and panicle necks.",
    symptoms: [
      "Diamond- or spindle-shaped lesions with gray-white centers and reddish-brown margins on leaves",
      "Dark brown to black rotting at the stem nodes causing stalks to break",
      "Neck blast: grayish-brown lesion at the panicle base causing empty, white chalky grains ('whiteheads')",
      "Stunted seedling growth and patchy field dieback"
    ],
    prevention: [
      "Cultivate locally adapted blast-resistant rice varieties",
      "Avoid excessive nitrogen fertilizer; apply nitrogen in split doses",
      "Maintain continuous shallow flooding rather than allowing soil to dry out repeatedly",
      "Treat seeds with systemic fungicides and destroy infected rice stubble after harvest"
    ],
    conditions: "High relative humidity (>90%), prolonged dew, cloudy skies, and moderate temperatures (20°C–28°C)."
  },
  {
    id: "wheat-leaf-rust",
    name: "Wheat Leaf Rust",
    pathogen: "Puccinia triticina (Fungus)",
    category: "Cereals",
    crops: ["Wheat", "Barley"],
    severity: "High",
    summary: "Airborne fungal rust producing thousands of orange-brown pustules on wheat leaves, draining plant nutrients and reducing grain weight.",
    symptoms: [
      "Small, round-to-oval orange-brown pustules (uredinia) scattered primarily on upper leaf surfaces",
      "Rust-colored powder rubs off easily onto fingers when leaves are touched",
      "Premature yellowing and drying of flag leaves during grain filling",
      "Shriveled kernels and lower test weight at harvest"
    ],
    prevention: [
      "Plant genetically resistant wheat cultivars with durable adult-plant resistance",
      "Eliminate volunteer wheat and grassy weeds that serve as green bridges between seasons",
      "Adjust sowing dates to avoid peak spore arrival during critical flag-leaf stages",
      "Apply triazole or strobilurin fungicides if rust appears on the flag leaf before flowering"
    ],
    conditions: "Mild temperatures (15°C–22°C) with frequent night dew or light rain."
  },
  {
    id: "northern-corn-leaf-blight",
    name: "Northern Corn Leaf Blight",
    pathogen: "Exserohilum turcicum (Fungus)",
    category: "Cereals",
    crops: ["Maize", "Sweet Corn"],
    severity: "Moderate",
    summary: "Fungal foliar disease of maize producing distinctive long, cigar-shaped gray-green lesions that reduce photosynthetic capacity.",
    symptoms: [
      "Long, elliptical ('cigar-shaped') gray-green to tan lesions measuring 2.5 to 15 cm on leaves",
      "Lesions start on lower leaves and progress upward toward the ear leaf",
      "Dark olive-green fungal sporulation visible on lesion surfaces in humid weather",
      "Premature plant death and increased susceptibility to stalk rot"
    ],
    prevention: [
      "Select maize hybrids carrying Ht resistance genes",
      "Rotate maize with non-host crops such as soybeans, pulses, or small grains",
      "Manage surface crop residue through conservation tillage or shredding to accelerate decomposition",
      "Scout fields prior to tasseling and apply foliar fungicides if lesions reach the ear leaf"
    ],
    conditions: "Moderate temperatures (18°C–27°C) and extended periods (6+ hours) of leaf wetness."
  },
  {
    id: "sorghum-anthracnose",
    name: "Sorghum Anthracnose",
    pathogen: "Colletotrichum sublineola (Fungus)",
    category: "Cereals",
    crops: ["Sorghum", "Millet"],
    severity: "Moderate",
    summary: "Fungal disease affecting foliage, stalks, and panicles of sorghum, leading to lodging and poor grain development.",
    symptoms: [
      "Small circular to elliptical spots with tan centers and red, purple, or brown borders on leaves",
      "Tiny black fungal fruiting bodies (acervuli) visible in the center of older lesions",
      "Reddish discoloration inside split stalks ('red rot') causing stalk breakage",
      "Infected panicles produce small, lightweight, discolored seeds"
    ],
    prevention: [
      "Use resistant sorghum hybrids and certified clean seed",
      "Rotate sorghum with legumes or broadleaf crops for at least 2 years",
      "Control wild johnsongrass weeds near field borders that harbor the pathogen",
      "Maintain balanced soil fertility and harvest promptly once physiological maturity is reached"
    ],
    conditions: "Warm, humid weather (25°C–30°C) with frequent rainstorms that splash spores upward."
  },
  {
    id: "apple-scab",
    name: "Apple Scab",
    pathogen: "Venturia inaequalis (Fungus)",
    category: "Fruits",
    crops: ["Apple", "Crabapple"],
    severity: "High",
    summary: "Primary fungal threat in temperate apple orchards, causing olive-brown velvety spots on leaves and corky, cracked blemishes on fruit.",
    symptoms: [
      "Olive-green to dark brown velvety spots on young leaves and flower sepals",
      "Puckering, curling, and premature dropping of heavily infected foliage",
      "Dark, circular, scabby lesions on apples that crack and deform fruit as it enlarges",
      "Reduced fruit storage life due to secondary rot entry through skin cracks"
    ],
    prevention: [
      "Plant scab-resistant apple varieties (e.g., Liberty, Enterprise, Freedom)",
      "Rake and shred or compost fallen leaves in autumn to eliminate overwintering spores",
      "Prune trees annually to open the canopy for sunlight penetration and rapid drying",
      "Apply preventative sulfur or bio-fungicides from green-tip through petal fall"
    ],
    conditions: "Cool, rainy spring weather (12°C–20°C) during bud break and early leaf expansion."
  },
  {
    id: "citrus-canker",
    name: "Citrus Canker",
    pathogen: "Xanthomonas citri subsp. citri (Bacterium)",
    category: "Fruits",
    crops: ["Orange", "Lemon", "Lime", "Grapefruit"],
    severity: "High",
    summary: "Highly contagious bacterial disease causing raised corky lesions surrounded by bright yellow halos on citrus leaves, twigs, and fruits.",
    symptoms: [
      "Raised, tan-to-brown corky pustules surrounded by a distinct yellow chlorotic halo on leaves",
      "Crater-like scabby lesions on fruit rinds that cause premature fruit drop",
      "Twig dieback and reduced tree vigor in severe infections",
      "Lesions are visible on both upper and lower leaf surfaces"
    ],
    prevention: [
      "Source certified disease-free nursery trees and enforce strict orchard quarantine",
      "Install windbreaks around orchards to reduce wind-driven rain and leaf abrasion",
      "Control citrus leafminer larvae, whose feeding galleries facilitate bacterial entry",
      "Apply protective copper bactericide sprays during young flush and early fruit development"
    ],
    conditions: "Warm temperatures (20°C–35°C) paired with wind-driven rainstorms."
  },
  {
    id: "powdery-mildew-grape",
    name: "Grapevine Powdery Mildew",
    pathogen: "Erysiphe necator (Fungus)",
    category: "Fruits",
    crops: ["Grape", "Strawberry"],
    severity: "Moderate",
    summary: "Superficial white powdery fungal growth coating leaves, shoots, and berries, causing berry splitting and off-flavors.",
    symptoms: [
      "White-to-gray dusty fungal patches on upper and lower leaf surfaces and green shoots",
      "Curling and stunting of young developing leaves",
      "Web-like russeting scars on berry skins and cracking of maturing grapes",
      "Musty odor from infected fruit clusters"
    ],
    prevention: [
      "Train vines and remove excess basal leaves to expose fruit clusters to sunlight and airflow",
      "Avoid excessive nitrogen fertilization that promotes dense, shaded canopies",
      "Apply wettable sulfur, potassium bicarbonate, or horticultural neem oil at early shoot growth",
      "Inspect shaded interior canopy leaves weekly during warm, dry spells"
    ],
    conditions: "Warm, dry days (20°C–27°C) with high night humidity; unlike most fungi, it does not require free water on leaves."
  },
  {
    id: "mango-anthracnose",
    name: "Mango Anthracnose",
    pathogen: "Colletotrichum gloeosporioides (Fungus)",
    category: "Fruits",
    crops: ["Mango", "Papaya", "Banana"],
    severity: "Moderate",
    summary: "Major pre- and post-harvest fungal disease causing blossom blight, leaf spots, and sunken black decay on ripening fruits.",
    symptoms: [
      "Small dark brown to black spots on young leaves that coalesce into irregular dead patches",
      "Blackening and shedding of flowers and panicles ('blossom blight') reducing fruit set",
      "Sunken, dark brown-to-black circular lesions on ripening fruits with pinkish spore masses",
      "Teardrop-shaped black streaks down the fruit skin from spore-laden rainwater"
    ],
    prevention: [
      "Prune dead twigs and thin dense orchard canopies after harvest",
      "Avoid planting mango orchards in high-rainfall valleys without protective spray schedules",
      "Apply copper oxychloride or biological Bacillus subtilis sprays during flowering and fruit set",
      "Use post-harvest hot-water dipping (52°C for 5 minutes) to prevent storage rot"
    ],
    conditions: "Warm temperatures (24°C–30°C) combined with frequent rain, fog, or heavy dew during flowering."
  }
];

document.addEventListener("DOMContentLoaded", async () => {
  const diseaseGrid = document.getElementById("diseaseGrid");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const resultsCounter = document.getElementById("resultsCounter");
  const emptyState = document.getElementById("emptyState");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const totalDiseasesCount = document.getElementById("totalDiseasesCount");
  const apiStatusBadge = document.getElementById("apiStatusBadge");

  // Navigation elements
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const footerFilterLinks = document.querySelectorAll("[data-footer-filter]");

  // Modal elements
  const diseaseModal = document.getElementById("diseaseModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalBadges = document.getElementById("modalBadges");
  const modalTitle = document.getElementById("modalTitle");
  const modalPathogen = document.getElementById("modalPathogen");
  const modalOverview = document.getElementById("modalOverview");
  const modalSymptoms = document.getElementById("modalSymptoms");
  const modalPrevention = document.getElementById("modalPrevention");
  const modalConditions = document.getElementById("modalConditions");

  let diseasesData = [];
  let activeCategory = "All";
  let searchQuery = "";

  // Load diseases from Backend API with automatic offline fallback
  async function loadDiseases() {
    try {
      const response = await fetch("http://127.0.0.1:5000/api/diseases");
      if (!response.ok) throw new Error("Backend not reachable");
      diseasesData = await response.json();
      if (apiStatusBadge) {
        apiStatusBadge.textContent = "● Backend API Connected";
      }
    } catch (err) {
      diseasesData = FALLBACK_DISEASES;
      if (apiStatusBadge) {
        apiStatusBadge.textContent = "● Standalone Mode";
      }
    }

    if (totalDiseasesCount) {
      totalDiseasesCount.textContent = `${diseasesData.length}`;
    }
    renderDiseases();
  }

  // Mobile Navigation Toggle
  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    hamburgerBtn.classList.toggle("open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      navMenu.classList.remove("active");
      hamburgerBtn.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Render Disease Cards
  function renderDiseases() {
    const query = searchQuery.trim().toLowerCase();

    const filtered = diseasesData.filter((disease) => {
      const matchesCategory =
        activeCategory === "All" || disease.category === activeCategory;

      const matchesSearch =
        !query ||
        disease.name.toLowerCase().includes(query) ||
        disease.pathogen.toLowerCase().includes(query) ||
        disease.category.toLowerCase().includes(query) ||
        disease.crops.some((crop) => crop.toLowerCase().includes(query)) ||
        disease.symptoms.some((sym) => sym.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });

    diseaseGrid.innerHTML = "";

    if (filtered.length === 0) {
      emptyState.classList.remove("hidden");
      resultsCounter.textContent = "Showing 0 diseases";
      return;
    }

    emptyState.classList.add("hidden");
    const categoryLabel =
      activeCategory === "All" ? "all crop categories" : activeCategory;
    resultsCounter.textContent = `Showing ${filtered.length} ${
      filtered.length === 1 ? "disease" : "diseases"
    } in ${categoryLabel}`;

    filtered.forEach((disease) => {
      const card = document.createElement("article");
      card.className = "disease-card";

      const cropsHtml = disease.crops
        .map((crop) => `<span class="crop-tag">${crop}</span>`)
        .join("");

      card.innerHTML = `
        <div>
          <div class="card-header-row">
            <span class="category-pill">${disease.category}</span>
            <span class="severity-badge severity-${disease.severity}">${disease.severity} Risk</span>
          </div>
          <h3 class="disease-title">${disease.name}</h3>
          <p class="pathogen-name">${disease.pathogen}</p>
          <div class="crops-affected">${cropsHtml}</div>
          <p class="card-summary">${disease.summary}</p>
          <div class="card-preview-box">
            <strong>Primary Symptom:</strong>
            <p>${disease.symptoms[0]}</p>
          </div>
        </div>
        <button type="button" class="btn btn-outline card-btn" data-id="${disease.id}">
          View Symptoms &amp; Prevention
        </button>
      `;

      card.querySelector(".card-btn").addEventListener("click", () => {
        openDiseaseModal(disease);
      });

      diseaseGrid.appendChild(card);
    });
  }

  function setActiveCategory(category) {
    activeCategory = category;
    filterButtons.forEach((btn) => {
      const isSelected = btn.dataset.category === category;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });
    renderDiseases();
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveCategory(btn.dataset.category);
    });
  });

  footerFilterLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActiveCategory(link.dataset.footerFilter);
    });
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", searchQuery.length === 0);
    renderDiseases();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    searchInput.focus();
    renderDiseases();
  });

  resetFiltersBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    setActiveCategory("All");
  });

  function openDiseaseModal(disease) {
    modalBadges.innerHTML = `
      <span class="category-pill">${disease.category}</span>
      <span class="severity-badge severity-${disease.severity}">${disease.severity} Risk</span>
      ${disease.crops.map((c) => `<span class="crop-tag">${c}</span>`).join("")}
    `;
    modalTitle.textContent = disease.name;
    modalPathogen.textContent = `Causal Agent: ${disease.pathogen}`;
    modalOverview.textContent = disease.summary;

    modalSymptoms.innerHTML = disease.symptoms
      .map((item) => `<li>${item}</li>`)
      .join("");

    modalPrevention.innerHTML = disease.prevention
      .map((item) => `<li>${item}</li>`)
      .join("");

    modalConditions.textContent = disease.conditions;

    diseaseModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeDiseaseModal() {
    diseaseModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  closeModalBtn.addEventListener("click", closeDiseaseModal);

  diseaseModal.addEventListener("click", (e) => {
    if (e.target === diseaseModal) {
      closeDiseaseModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !diseaseModal.classList.contains("hidden")) {
      closeDiseaseModal();
    }
  });

  await loadDiseases();
});
