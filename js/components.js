
// Reusabale components for navbar and recipe cards using HTML templating, create functions that can be re-used on every page where needed and reads information from previous scripts and js for recipe info

function renderNavbar() {
  document.getElementById('navbar').innerHTML = `
    <style>
      nav {
        display: flex;
        margin: 0;
        padding: 0;
        background: var(--color-purple-light);
        justify-content: space-between;
        align-items: center;
        padding: 10px 16px;
        border-radius: 29px;
        margin: 24px 16px;
        position: relative;
      }
      #logo {
        display: flex;
        align-items: center;
        gap: 8px;
        color: var(--color-purple-dark);
        font-size: 36px;
        text-decoration: none;
      }
      .nav-button {
        display: flex;
        align-items: center;
        gap: 8px;
        background: var(--color-purple-dark);
        padding: 12px 16px;
        border-radius: 29px;
        color: var(--color-purple-light);
        text-decoration: none;
      }
      .nav-button:hover {
        background: color-mix(in srgb, var(--color-purple-dark) 50%, transparent);
      }
      .label { font-weight: 600; }
      #navigation {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 10px;
      }
      #hamburger {
        display: none;
        background: var(--color-purple-dark);
        color: var(--color-purple-light);
        border: none;
        border-radius: 12px;
        width: 44px;
        height: 44px;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      #mobile-menu {
        display: none;
        flex-direction: column;
        gap: 8px;
        background: var(--color-purple-light);
        border-radius: 16px;
        padding: 12px;
        position: absolute;
        top: calc(100% + 8px);
        left: 16px;
        right: 16px;
        z-index: 100;
        box-shadow: 0 4px 24px rgba(0,0,0,0.1);
      }
      #mobile-menu.open { display: flex; }
      #mobile-menu .nav-button { justify-content: flex-start; }

      @media (max-width: 768px) {
        #navigation { display: none; }
        #hamburger { display: flex; }
      }
    </style>

    <nav>
      <a id='logo' href='index.html'>
        <img src="public/assets/logo.svg" alt="Fork and Knife Logo in Dark Purple" width="32" height="36" />
        <span class='nerko-one-regular'>StudentSpoon</span>
      </a>

      <div id='navigation'>
        <a class='nav-button' href='index.html'>
          <span class='material-symbols-rounded'>explore</span>
          <span class='label'>Explore</span>
        </a>
        <a class='nav-button' href='challenges.html'>
          <span class='material-symbols-rounded'>trophy</span>
          <span class='label'>Challenges</span>
        </a>
        <a class='nav-button' href='add-recipe.html'>
          <span class='material-symbols-rounded'>add</span>
          <span class='label'>Add Recipe</span>
        </a>
      </div>

      <button id='hamburger' onclick="document.getElementById('mobile-menu').classList.toggle('open')">
        <span class='material-symbols-rounded'>menu</span>
      </button>

      <div id='mobile-menu'>
        <a class='nav-button' href='index.html'>
          <span class='material-symbols-rounded'>explore</span>
          <span class='label'>Explore</span>
        </a>
        <a class='nav-button' href='challenges.html'>
          <span class='material-symbols-rounded'>trophy</span>
          <span class='label'>Challenges</span>
        </a>
        <a class='nav-button' href='add-recipe.html'>
          <span class='material-symbols-rounded'>add</span>
          <span class='label'>Add Recipe</span>
        </a>
      </div>
    </nav>
  `;

  // close menu when clicking outside
  document.addEventListener('click', function(e) {
    const menu = document.getElementById('mobile-menu');
    const hamburger = document.getElementById('hamburger');
    if (menu && hamburger && !menu.contains(e.target) && !hamburger.contains(e.target)) {
      menu.classList.remove('open');
    }
  });
}

renderNavbar();

function RecipeCard(recipe) {

  return `
    <a href="recipe.html?id=${recipe.id}" class="recipe-card" style="background: ${recipe.color}; border-radius: 29px; overflow: hidden; cursor: pointer; text-decoration: none; display: block; position: relative; padding: 24px 20px;">
      
    <div>

        <h2 style="font-size: 24px; font-weight: 700; margin: 0 0 0.5rem; color: var(--color-text);">${recipe.title}</h2>

        <div style="display: flex; align-items: center; font-weight: 500; font-size: 12px; color: var(--color-text-muted); margin-top: 16px; margin-bottom: 16px; flex-wrap: wrap; justify-content: space-between;">
          
          <div style="display: flex; gap: 8px; align-items: center;">
            
            <img src=${recipe.author.avatar_url} width=32px height=32px style="border-radius: 100px"/>
            
            <span>Posted by ${recipe.author.name}</span>
            <span> · </span>
            <span>${recipe.postedAt}</span>

          </div>
            
          <div style="display: flex; gap: 8px;">
            
            <span><span class="material-symbols-rounded" style="font-size: 16px; vertical-align: middle;">soup_kitchen</span> ${recipe.ingredients.length} ingredients</span>
            <span><span class="material-symbols-rounded" style="font-size: 16px; vertical-align: middle;">avg_pace</span> ${recipe.time}</span>
            
          </div>
        
        </div>

      </div>

      ${recipe.gallery.length > 0
        ? `<img src="${recipe.gallery[0]}" alt="${recipe.title}" style="width: 100%; height: 300px; object-fit: cover; display: block; border-radius: 29px;" />`
        : `<div style="width: 100%; height: 200px; background: rgba(0,0,0,0.08);"></div>`
      }

      <div style="position: absolute; bottom: 40px; left: 32px; right: 32px; display: flex; justify-content: space-between; align-items: flex-end;">
        
        <div style="display: flex; gap: 8px; flex-wrap: wrap; items-align: center;">
          <span style="display: flex; gap: 8px; background: var(--color-purple-dark); color: white; border-radius: 29px; padding: 10px 16px; font-size: 16px; font-weight: 600; align-items: center;">Pricey<span style="color: gold;">${recipe.price}</span></span>
          ${recipe.flags.map(f => `<span style="display: flex; gap: 8px; background: var(--color-purple-dark); color: white; border-radius: 29px; padding: 10px 16px; font-size: 16px; font-weight: 600; align-items: center;">${f.label} <span class="material-symbols-rounded" style="${f.style}">${f.icon}</span></span>`).join('')}
        </div>

        <div style="background: var(--color-purple-dark); color: white; gap: 8px; border-radius: 12px; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center;">
          <span class="material-symbols-rounded" style="font-size: 24px;">arrow_outward</span>
        </div>

      </div>

    </a>

  `;

}

function renderRecipeCards(recipes, containerId) {

  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = recipes.map(RecipeCard).join('');

}







