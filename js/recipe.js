
// Get recipe ID from search param and then lookup using data in recipes.js or localStorage 

let allRecipes = getRecipes();

const params = new URLSearchParams(window.location.search);
let recipe = parseInt(params.get('id'))
recipe = allRecipes.find(r => r.id == recipe)

console.log('s', recipe)

document.getElementById('name').textContent = recipe.title   

document.getElementById('author').textContent = 'Posted by' + ' ' + recipe.author.name     
document.getElementById('author_avatar').src = recipe.author.avatar_url    
document.getElementById('postedAt').src = recipe.postedAt    

document.getElementById('pricey').textContent = recipe.price   
document.getElementById('flags').innerHTML = recipe.flags.map(f => `<span style="display: flex; gap: 8px; background: var(--color-purple-dark); color: white; border-radius: 29px; padding: 10px 16px; font-size: 16px; font-weight: 600; align-items: center;">${f.label} <span class="material-symbols-rounded" style="${f.style}">${f.icon}</span></span>`).join('')

document.getElementById('name').textContent = recipe.title   
document.getElementById('stars').textContent = recipe.stars + ' ' + 'Stars'   
document.getElementById('postedAt').textContent = recipe.postedAt   
document.getElementById('gallery').innerHTML = recipe.gallery
  .map(img => `<img src=${img} width="250" height="180" style="border-radius: 29px;"/>`)
  .join('');

document.getElementById('reviews').innerHTML = recipe.reviews
  .map(review => `
    
    <div>

        <div style="display: flex; margin-top: 16px; font-size: 16px; align-items: center; gap: 8px;">
            <img src=${review.poster_image_url} width="32px" height="32px" style="border-radius: 29px;"/>
            <span>${review.poster}</span>
            <span>•</span>
            <span>${review.postedAt}</span>
        </div>

        <p>${review.content}</p>

    </div>

    `)
  .join('');

document.getElementById('about').textContent = recipe.about

document.getElementById('ingredients_count').textContent = recipe.ingredients.length

document.getElementById('ingredients').innerHTML = recipe.ingredients
  .map(item => `<li style="color: var(--color-purple-light)">${item}</li>`)
  .join('');

document.getElementById('instructions').innerHTML = recipe.instructions
  .map((item, index) => `
    <li style="display: flex; padding: 0; gap: 8px; align-items: center">
        <div style="width: 32px; height: 32px; background-color: var(--color-purple-light); border: 2.5px solid var(--color-purple-dark); border-radius: 29px; display: flex; justify-content: center; align-items: center;">${index + 1}</div> 
        <p>${item}</p>
    </li>`)
    .join('');

document.getElementById('time').textContent = recipe.time



