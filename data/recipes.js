
// Array of objects of all recipes, if none are found in localStorage then we inject this and build on-to it from there.

const recipes = [
  {
    "id": 1,
    "title": "Crispy Grilled Feta on Garlic Bread",
    "about": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eleifend dignissim elit, at condimentum enim efficitur nec. Cras blandit erat interdum ex fringilla finibus. Quisque dapibus eros ut sem pellentesque sodales. Suspendisse aliquet lorem non dui lacinia, vel cursus augue varius. Mauris sit amet laoreet mi. Nullam eu nibh vitae sem accumsan vulputate. Aliquam in tortor feugiat, suscipit nisl at, varius velit. Quisque quis lacinia diam. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Etiam lectus velit, interdum a pellentesque sed, vulputate at ante.",
    "author": {
      "name": "Kayleigh",
      "avatar_url": "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=761&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    "stars": 4,
    "reviews": [
      { "poster": "James", "poster_image_url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "content": "Absolutely loved this!", "postedAt": "3 Days Ago" },
    ],
    "postedAt": "Last Week",
    "ingredients": ["Feta cheese", "Garlic bread", "Olive oil", "Basil", "Tomatoes"],
    "instructions": ["Preheat grill", "Brush bread with olive oil", "Top with feta", "Grill until golden"],
    "time": "1 hour 15 minutes",
    "price": "£££",
    "flags": [{label: 'Vegeterian', style: 'color: green', icon: 'psychiatry'}, {label: 'Mildly Healthy', style: 'color: lightgreen', icon: 'nutrition'}],
    "gallery": ["https://images.unsplash.com/photo-1761344788266-5f6957aeea33?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?q=80&w=1196&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    "color": "#AED9A8"
  },
  {
    "id": 2,
    "title": "Pepperoni Pizza",
    "about": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eleifend dignissim elit, at condimentum enim efficitur nec. Cras blandit erat interdum ex fringilla finibus. Quisque dapibus eros ut sem pellentesque sodales. Suspendisse aliquet lorem non dui lacinia, vel cursus augue varius. Mauris sit amet laoreet mi. Nullam eu nibh vitae sem accumsan vulputate. Aliquam in tortor feugiat, suscipit nisl at, varius velit. Quisque quis lacinia diam. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Etiam lectus velit, interdum a pellentesque sed, vulputate at ante.",
    "author": {
      "name": "Felena",
      "avatar_url": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    "stars": 5,
    "reviews": [
      { "poster": "Tom", "poster_image_url": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "content": "Best pizza I've made at home.", "postedAt": "Today" }
    ],
    "postedAt": "Today",
    "ingredients": ["Pizza dough", "Tomato sauce", "Mozzarella", "Pepperoni", "Oregano"],
    "instructions": ["Roll out dough", "Spread sauce", "Add toppings", "Bake at 220°C for 15 minutes"],
    "time": "45 minutes",
    "price": "££",
    "flags": [],
    "gallery": ["https://images.unsplash.com/photo-1506354666786-959d6d497f1a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    "color": "#EFBABA"
  },
  {
    "id": 3,
    "title": "Chicken Noodle Soup",
    "about": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eleifend dignissim elit, at condimentum enim efficitur nec. Cras blandit erat interdum ex fringilla finibus. Quisque dapibus eros ut sem pellentesque sodales. Suspendisse aliquet lorem non dui lacinia, vel cursus augue varius. Mauris sit amet laoreet mi. Nullam eu nibh vitae sem accumsan vulputate. Aliquam in tortor feugiat, suscipit nisl at, varius velit. Quisque quis lacinia diam. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Etiam lectus velit, interdum a pellentesque sed, vulputate at ante.",
    "author": {
      "name": "Marcus",
      "avatar_url": "https://images.unsplash.com/photo-1705645930353-0e335311ef20?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    "stars": 4,
    "reviews": [
      { "poster": "Priya", "poster_image_url": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "content": "So comforting on a cold day.", "postedAt": "2 Days Ago" }
    ],
    "postedAt": "3 Days Ago",
    "ingredients": ["Chicken breast", "Noodles", "Carrots", "Celery", "Chicken stock", "Garlic"],
    "instructions": ["Boil stock", "Add chicken and vegetables", "Simmer for 30 minutes", "Add noodles and cook"],
    "time": "50 minutes",
    "price": "££",
    "flags": [],
    "gallery": ["https://images.unsplash.com/photo-1664337873053-840ea51d271d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    "color": "#A8D6D9"
  },
  {
    "id": 4,
    "title": "Avocado Toast",
    "about": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eleifend dignissim elit, at condimentum enim efficitur nec. Cras blandit erat interdum ex fringilla finibus. Quisque dapibus eros ut sem pellentesque sodales. Suspendisse aliquet lorem non dui lacinia, vel cursus augue varius. Mauris sit amet laoreet mi. Nullam eu nibh vitae sem accumsan vulputate. Aliquam in tortor feugiat, suscipit nisl at, varius velit. Quisque quis lacinia diam. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Etiam lectus velit, interdum a pellentesque sed, vulputate at ante.",
    "author": {
      "name": "Sophie",
      "avatar_url": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    "stars": 5,
    "reviews": [
      { "poster": "Alex", "poster_image_url": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", "content": "This was good", "postedAt": "Yesterday" }
    ],
    "postedAt": "Yesterday",
    "ingredients": ["Avocado", "Toast", "Lemon juice", "Salt", "Chilli flakes"],
    "instructions": ["Make toast", "Mash avocado with lemon and salt", "Spread on toast", "Top with chilli flakes"],
    "time": "10 minutes",
    "price": "£",
    "flags": [{label: 'Vegeterian', style: 'color: green', icon: 'psychiatry'}, {label: 'Very Healthy', style: 'color: lightgreen', icon: 'nutrition'}],
    "gallery": ["https://images.unsplash.com/photo-1650092194571-d3c1534562be?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
    "color": "#D9C5A8"
  }
]

function getRecipes() {

  const stored = localStorage.getItem('recipes');
  return stored ? JSON.parse(stored) : recipes;

}

function addRecipe(recipe) {

  const all = getRecipes();
  recipe.id = Date.now(); 
  all.push(recipe);
  localStorage.setItem('recipes', JSON.stringify(all));

}



