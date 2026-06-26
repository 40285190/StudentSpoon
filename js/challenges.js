
// 2 objects that store information for each tab/pill on challenges.html, switching them changes active URL search param which then dynamically injects different js.

let allRecipes = getRecipes();

const challenges = [

    {
        id: 1,
        name: 'StudentSpoon Awards',
        about: 'The StudentSpoon Awards is an annual site-wide competition that showcases the best recipes across StudentSpoon.',
        submissions_count: 103,
        days_left: 10,
        featured_submissions: [0, 2],

    },
    {
        id: 2,
        name: 'Special Awards',
        about: 'The Special Awards are a bi-weekly site-wide competition that showcases the most unique recipes across StudentSpoon.',
        submissions_count: 79,
        days_left: 13,
        featured_submissions: [3, 4],

    }

]

const params = new URLSearchParams(window.location.search);
let challenge = parseInt(params.get('challenge')) || 1
challenge = challenges.find(c => c.id == challenge)

document.getElementById('about').textContent = challenge.about
document.getElementById('submissions_count').textContent = `${challenge.submissions_count} submissions`
document.getElementById('countdown').textContent = `${challenge.days_left} days left`
document.getElementById('recipe-grid').innerHTML = allRecipes.slice(challenge.featured_submissions[0], challenge.featured_submissions[1]).map(RecipeCard).join('');


