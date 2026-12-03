const STORAGE_KEY = "shk_saved_recipes";

const FEATURED_RECIPES = [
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
  }
];

function setupNavigation() {
  const menuButton = document.querySelector("#menu-toggle");
  const primaryNav = document.querySelector("#primary-nav");

  if (!menuButton || !primaryNav) {
    return;
  }

  menuButton.addEventListener("click", () => {
    const isExpanded = primaryNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", `${isExpanded}`);
  });
}

function updateFooterYear() {
  const yearElement = document.querySelector("#current-year");
  if (yearElement) {
    const currentYear = new Date().getFullYear();
    yearElement.textContent = `${currentYear}`;
  }
}

function buildRecipeCardMarkup(recipe) {
  const ingredientsText = recipe.ingredients.join(", ");
  return `
    <article class="recipe-card">
      <img src="${recipe.image}" alt="${recipe.alt}" width="800" height="600" loading="lazy">
      <div class="recipe-card-body">
        <span class="recipe-badge">${recipe.categoryLabel}</span>
        <h3>${recipe.title}</h3>
        <div class="recipe-meta">
          <span><strong>Time:</strong> ${recipe.minutes} min</span>
          <span><strong>Servings:</strong> ${recipe.servings}</span>
        </div>
        <p class="recipe-summary">${recipe.summary}</p>
        <p class="recipe-ingredients"><strong>Key Ingredients:</strong> ${ingredientsText}</p>
      </div>
    </article>
  `;
}

function renderFeaturedHomeRecipes() {
  const featuredContainer = document.querySelector("#featured-recipes-list");
  if (!featuredContainer) {
    return;
  }

  const cardsHtml = FEATURED_RECIPES
    .slice(0, 3)
    .map((recipe) => buildRecipeCardMarkup(recipe))
    .join("");

  featuredContainer.innerHTML = `${cardsHtml}`;
}

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  updateFooterYear();
  renderFeaturedHomeRecipes();
});

function updateFooterDates() {
  const yearEl = document.querySelector("#currentyear");
  const modifiedEl = document.querySelector("#lastModified");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (modifiedEl) {
    modifiedEl.textContent = `Last Modification: ${document.lastModified}`;
  }
}

document.addEventListener("DOMContentLoaded", updateFooterDates);