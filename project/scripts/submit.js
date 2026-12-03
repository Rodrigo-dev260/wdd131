const RECIPE_STORAGE_KEY = "shk_saved_recipes";

const CATEGORY_LABELS = {
  pasta: "Pasta & Mains",
  comfort: "Comfort Bowls",
  quick: "Quick Meals"
};

const CATEGORY_IMAGES = {
  pasta: "images/pasta-puttanesca.webp",
  comfort: "images/white-bean-feijoada.webp",
  quick: "images/herb-roasted-chicken.webp"
};

function loadSavedRecipes() {
  const raw = localStorage.getItem(RECIPE_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRecipeToStorage(newRecipe) {
  const existing = loadSavedRecipes();
  const updated = [newRecipe, ...existing];
  localStorage.setItem(RECIPE_STORAGE_KEY, JSON.stringify(updated));
}

function renderSavedRecipesList() {
  const listContainer = document.querySelector("#saved-recipes-list");
  if (!listContainer) {
    return;
  }

  const savedRecipes = loadSavedRecipes();

  if (savedRecipes.length === 0) {
    listContainer.innerHTML = `<p>No custom recipes saved yet. Use the form to add your first dish.</p>`;
    return;
  }

  const itemsMarkup = savedRecipes
    .map((recipe) => `
      <article class="saved-item">
        <h3>${recipe.title}</h3>
        <p>${recipe.categoryLabel} &bull; ${recipe.minutes} min &bull; ${recipe.servings} servings</p>
      </article>
    `)
    .join("");

  listContainer.innerHTML = `${itemsMarkup}`;
}

function showFeedbackMessage(message, type) {
  const feedbackBox = document.querySelector("#form-feedback");
  if (!feedbackBox) {
    return;
  }

  feedbackBox.className = `form-feedback ${type}`;
  feedbackBox.textContent = `${message}`;
}

function handleRecipeFormSubmit(event) {
  event.preventDefault();

  const titleInput = document.querySelector("#recipe-title");
  const categorySelect = document.querySelector("#recipe-category");
  const minutesInput = document.querySelector("#prep-minutes");
  const servingsInput = document.querySelector("#servings-count");
  const ingredientsInput = document.querySelector("#recipe-ingredients");
  const notesInput = document.querySelector("#recipe-notes");
  const confirmCheckbox = document.querySelector("#confirm-original");

  const title = titleInput.value.trim();
  const category = categorySelect.value;
  const minutes = Number(minutesInput.value);
  const servings = Number(servingsInput.value);
  const rawIngredients = ingredientsInput.value.trim();
  const summary = notesInput.value.trim();

  if (!title || !category || !rawIngredients || !summary) {
    showFeedbackMessage(`Please complete all required text and category fields before saving.`, `error`);
    return;
  }

  if (Number.isNaN(minutes) || minutes < 5 || minutes > 240) {
    showFeedbackMessage(`Please enter a valid preparation time between 5 and 240 minutes.`, `error`);
    return;
  }

  if (Number.isNaN(servings) || servings < 1 || servings > 20) {
    showFeedbackMessage(`Please enter a valid serving count between 1 and 20.`, `error`);
    return;
  }

  if (!confirmCheckbox.checked) {
    showFeedbackMessage(`Please check the confirmation box before saving your recipe.`, `error`);
    return;
  }

  const ingredientsArray = rawIngredients
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  const newRecipe = {
    id: `custom-${Date.now()}`,
    title,
    category,
    categoryLabel: CATEGORY_LABELS[category] || `Home Recipe`,
    minutes,
    servings,
    image: CATEGORY_IMAGES[category] || `images/hero-kitchen.webp`,
    alt: `${title} prepared for Simple Home Kitchen`,
    summary,
    ingredients: ingredientsArray,
    isUserSubmitted: true
  };

  saveRecipeToStorage(newRecipe);
  renderSavedRecipesList();
  event.target.reset();
  showFeedbackMessage(`"${title}" was saved to your browser and added to the Recipes page!`, `success`);
}

document.addEventListener("DOMContentLoaded", () => {
  const recipeForm = document.querySelector("#recipe-form");
  if (recipeForm) {
    recipeForm.addEventListener("submit", handleRecipeFormSubmit);
  }
  renderSavedRecipesList();
});