let favourites = [];

function quickSearch(query) {
  document.getElementById("searchInput").value = query;
  searchRecipe();
}

async function searchRecipe() {
  let input = document.getElementById("searchInput").value;

  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${input}`);
  let data = await response.json();

  if (data.meals === null) {
    document.getElementById("results").innerHTML = `
      <p style="color:red; font-size:18px;">❌ No recipes found! Try another name.</p>
    `;
  } else {
    displayRecipes(data.meals);
  }
}

function displayRecipes(meals) {
  let results = document.getElementById("results");
  results.innerHTML = "";

  meals.forEach(meal => {
    let isFav = favourites.find(f => f.id === meal.idMeal);
    results.innerHTML += `
      <div class="card">
        <button class="fav-btn" onclick="toggleFav('${meal.idMeal}', this, '${meal.strMeal}', '${meal.strMealThumb}', '${meal.strCategory}')">${isFav ? '❤️' : '🤍'}</button>
        <img src="${meal.strMealThumb}">
        <div class="card-body">
          <h2>${meal.strMeal}</h2>
          <p>${meal.strCategory}</p>
          <button onclick="showDetails('${meal.idMeal}')">View Details</button>
        </div>
      </div>
    `;
  });
}

function toggleFav(id, btn, name, thumb, category) {
  if (favourites.find(f => f.id === id)) {
    favourites = favourites.filter(f => f.id !== id);
    btn.textContent = '🤍';
  } else {
    favourites.push({ id, name, thumb, category });
    btn.textContent = '❤️';
  }
  renderFavourites();
}

function renderFavourites() {
  let favSection = document.getElementById("fav-section");
  let favResults = document.getElementById("fav-results");

  if (favourites.length === 0) {
    favSection.style.display = "none";
    return;
  }

  favSection.style.display = "block";
  favResults.innerHTML = "";

  favourites.forEach(meal => {
    favResults.innerHTML += `
      <div class="card">
        <img src="${meal.thumb}">
        <div class="card-body">
          <h2>${meal.name}</h2>
          <p>${meal.category}</p>
          <button onclick="showDetails('${meal.id}')">View Details</button>
        </div>
      </div>
    `;
  });
}

function showDetails(id) {
  fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(res => res.json())
    .then(data => {
      let meal = data.meals[0];

      document.getElementById("modal-img").src = meal.strMealThumb;
      document.getElementById("modal-name").textContent = meal.strMeal;
      document.getElementById("modal-category").textContent = "📂 " + meal.strCategory + " · " + meal.strArea;
      document.getElementById("modal-instructions").textContent = meal.strInstructions;

      let ytBtn = document.getElementById("modal-youtube");
      if (meal.strYoutube) {
        ytBtn.href = meal.strYoutube;
        ytBtn.style.display = "inline-block";
      } else {
        ytBtn.style.display = "none";
      }

      document.getElementById("modal").style.display = "flex";
    });
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

document.getElementById("searchInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter") searchRecipe();
});