
let allRecipes = getRecipes();
let filtered = [...allRecipes];

// call functions from components.js referenced in earlier script tag to render recipe cards, dynamically build grid

async function render() {

  renderRecipeCards(filtered, 'recipe-grid');
  filtered.length > 1 ? document.getElementById('results-count').textContent = `${filtered.length} Results` : document.getElementById('results-count').textContent = `No Results`

}

function search() {

  const query = document.getElementById('search-input').value.toLowerCase();
  filtered = allRecipes.filter(r =>
    r.title.toLowerCase().includes(query) ||
    r.author.name.toLowerCase().includes(query)
  );
  renderRecipeCards(filtered, 'recipe-grid');
  document.getElementById('results-count').textContent = `${filtered.length} Results`;

}

function toggleSort() {

  filtered = [...filtered].reverse();
  renderRecipeCards(filtered, 'recipe-grid');

}

function toggleFilter() {

  const vegOnly = filtered = allRecipes.filter(r => r.flags.some(f => f.label === 'Vegetarian'));
  filtered = vegOnly
    ? allRecipes.filter(r => r.flags.some(f => f.label === 'Vegetarian'))
    : [...allRecipes];
  renderRecipeCards(filtered, 'recipe-grid');

}

const cuisines = ['🇬🇧','🇪🇸','🇮🇹','🇮🇳','🇵🇰','🇫🇷','🇭🇺','🇷🇴','🇧🇬','🇨🇳','🇹🇭','🇯🇵','🇲🇽','🇻🇳','🇺🇸','🇨🇦','🇧🇩','🇲🇾','🇸🇬','🇰🇷','🇵🇹','🇳🇬'];

document.getElementById('cuisine-flags').innerHTML = cuisines.map(f =>
  `<span style="cursor:pointer">${f}</span>`
).join('');

const links = [
  { label: 'Top 100 Most Viewed Recipes', color: '#FBF6CF', href: '#' },
  { label: '2025 Challenge Winners',      color: '#DAE9BF', href: '#' },
  { label: 'Best of China Recipes',       color: '#C5EBE5', href: '#' },
  { label: 'Budget Favourites',           color: '#EBDBC5', href: '#' },
];

document.getElementById('sidebar-links').innerHTML = links.map(l => `

  <a href="${l.href}" class="sidebar-link" style="background: ${l.color}">
    ${l.label}
    <span class="material-symbols-rounded" style="font-size: 18px;">arrow_forward</span>
  </a>
  
`).join('');

document.getElementById('search-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') search();
});

render()

