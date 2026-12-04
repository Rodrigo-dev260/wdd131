const BASE_RECIPES = [
  {
    id: "penne-alla-emiliana",
    title: "Penne alla Emiliana",
    category: "pasta",
    categoryLabel: "Pasta & Mains",
    minutes: 35,
    servings: 4,
    ingredients: [
      "Penne pasta",
      "Pink shrimp",
      "Dry white wine",
      "Dried porcini mushrooms",
      "Heavy cream",
      "Grated Parmesan cheese"
    ],
    summary: "Sauté pink shrimp in dry white wine, fold in rehydrated porcini mushrooms, heavy cream, and al dente penne, then bake in a clay dish topped with grated Parmesan until golden.",
    image: "images/penne-emiliana.webp",
    alt: "Baked penne alla Emiliana in a rustic clay dish topped with golden melted Parmesan",
    source: "Kitchen Classic"
  },
  {
    id: "pasta-puttanesca",
    title: "Linguini alla Puttanesca",
    category: "pasta",
    categoryLabel: "Pasta & Mains",
    minutes: 25,
    servings: 4,
    image: "images/pasta-puttanesca.webp",
    alt: "Bowl of linguini alla puttanesca with tomato sauce, black olives, capers, and fresh parsley",
    summary: "A bright, savory tomato sauce simmered with garlic, black olives, capers, and herbs tossed with al dente linguini.",
    ingredients: ["Linguini pasta", "Crushed tomatoes", "Black olives", "Capers", "Garlic", "Olive oil", "Fresh parsley"]
  },
  {
    id: "white-bean-feijoada",
    title: "Hearty White Bean Stew",
    category: "comfort",
    categoryLabel: "Comfort Bowls",
    minutes: 45,
    servings: 6,
    image: "images/white-bean-feijoada.webp",
    alt: "Rustic bowl of white bean stew with greens and crusty bread on a wooden dining table",
    summary: "Slow-simmered white beans with bay leaf, garlic, greens, and savory aromatics served with crusty bread.",
    ingredients: ["White beans", "Bay leaves", "Garlic", "Onion", "Kale or collard greens", "Smoked sausage", "Olive oil"]
  },
  {
    id: "herb-roasted-chicken",
    title: "Rosemary Herb Chicken & Vegetables",
    category: "quick",
    categoryLabel: "Quick Meals",
    minutes: 30,
    servings: 3,
    image: "images/herb-roasted-chicken.webp",
    alt: "Sliced herb-roasted chicken fillet served alongside roasted zucchini and red onion",
    summary: "Juicy pan-and-oven chicken seasoned with rosemary, black pepper, and olive oil paired with tender roasted vegetables.",
    ingredients: ["Chicken breast fillet", "Fresh rosemary", "Zucchini", "Red onion", "Olive oil", "Garlic powder", "Sea salt"]
  },
  {
    id: "garlic-herb-spaghetti",
    title: "Garlic Olive Oil & Parsley Spaghetti",
    category: "pasta",
    categoryLabel: "Pasta & Mains",
    minutes: 18,
    servings: 2,
    image: "images/hero-kitchen.webp",
    alt: "Freshly prepared pasta with herbs, olive oil, and cherry tomatoes on a wooden kitchen table",
    summary: "A fast pantry classic combining toasted sliced garlic, extra-virgin olive oil, cherry tomatoes, and fresh basil.",
    ingredients: ["Spaghetti", "Extra-virgin olive oil", "Garlic cloves", "Cherry tomatoes", "Fresh basil", "Parmesan cheese"]
  },
  {
    id: "skillet-chicken-medley",
    title: "15-Minute Skillet Vegetable & Chicken Bowl",
    category: "quick",
    categoryLabel: "Quick Meals",
    minutes: 15,
    servings: 2,
    image: "images/herb-roasted-chicken.webp",
    alt: "Herb-seasoned chicken slices with sautéed zucchini and red onions",
    summary: "Quick-seared diced chicken breast tossed with tender zucchini, sweet onions, and cracked black pepper.",
    ingredients: ["Diced chicken breast", "Zucchini", "Red onion", "Olive oil", "Black pepper", "Sea salt"]
  },
  {
    id: "country-bean-bread-bowl",
    title: "Country Bean & Greens Supper",
    category: "comfort",
    categoryLabel: "Comfort Bowls",
    minutes: 40,
    servings: 4,
    image: "images/white-bean-feijoada.webp",
    alt: "Warm white bean and greens stew served with sliced artisan bread",
    summary: "Comforting bowl of creamy white beans and wilted greens finished with garlic oil and served warm.",
    ingredients: ["Cooked white beans", "Vegetable broth", "Garlic", "Leafy greens", "Bay leaf", "Crusty bread"]
  }
];

function getStoredRecipes() {
  const rawData = localStorage.getItem("shk_saved_recipes");
  if (!rawData) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawData);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getAllRecipes() {
  const userRecipes = getStoredRecipes();
  return [...userRecipes, ...BASE_RECIPES];
}

function createCatalogCardMarkup(recipe, index) {
  const ingredientList = Array.isArray(recipe.ingredients)
    ? recipe.ingredients.join(", ")
    : `${recipe.ingredients}`;

  const communityTag = recipe.isUserSubmitted ? ` &bull; Community Saved` : ``;
  const categoryLabel = recipe.categoryLabel || recipe.category || "Pasta & Mains";
  const imageAlt = recipe.alt || recipe.title || "Recipe image";
  const prepMinutes = recipe.minutes ?? recipe.time ?? recipe.prepTime ?? 35;
  const servingCount = recipe.servings ?? 4;

  const loadingAttributes = index === 0
    ? `fetchpriority="high"`
    : `loading="lazy" decoding="async"`;

  return `
    <article class="recipe-card">
      <img src="${recipe.image}" alt="${imageAlt}" width="600" height="448" ${loadingAttributes}>
      <div class="recipe-card-body">
        <span class="recipe-badge">${categoryLabel}${communityTag}</span>
        <h2>${recipe.title}</h2>
        <p class="recipe-details"><strong>Time:</strong> ${prepMinutes} min <strong>Servings:</strong> ${servingCount}</p>
        <p>${recipe.summary}</p>
        <p class="recipe-ingredients"><strong>Key Ingredients:</strong> ${ingredientList}</p>
      </div>
    </article>
  `;
}

function renderCatalog(category) {
  const container = document.querySelector("#recipes-container");
  const countElement = document.querySelector("#recipe-count");

  if (!container || !countElement) {
    return;
  }

  const allRecipes = getAllRecipes();
  const filteredRecipes = category === "all"
    ? allRecipes
    : allRecipes.filter((recipe) => recipe.category === category);

  if (filteredRecipes.length === 0) {
    countElement.textContent = `Showing 0 recipes in this category.`;
    container.innerHTML = `<p>No recipes found for this category yet.</p>`;
    return;
  }

  const pluralLabel = filteredRecipes.length === 1 ? `recipe` : `recipes`;
  countElement.textContent = `Showing ${filteredRecipes.length} ${pluralLabel}.`;
  container.innerHTML = `${filteredRecipes.map((item, index) => createCatalogCardMarkup(item, index)).join("")}`;
}

function setupCategoryFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  if (filterButtons.length === 0) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.dataset.category || "all";
      renderCatalog(selectedCategory);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupCategoryFilters();
  renderCatalog("all");
});