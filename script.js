document.addEventListener("DOMContentLoaded", async function () {
  const searchTerms = ["margarita", "lemon", "vodka", "a", "gin", "Alcoholic", "Cocktail"];

  async function fetchDrinks(query) {
    const row = document.querySelector(".row");
    row.innerHTML = `<div class="col-12 text-center mt-4"><div class="spinner-border" role="status"></div></div>`;

    try {
      let requests = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`);
      let response = await requests.json();

      row.innerHTML = "";

      if (!response.drinks) {
        row.innerHTML = `<div class="col-12 text-center mt-4"><p class="text-muted">Hech narsa topilmadi: "<strong>${query}</strong>"</p></div>`;
        return;
      }

      response.drinks.forEach(drink => {
        let div = document.createElement("div");
        div.classList.add("col-3", "mt-2");
        div.innerHTML = `
          <div class="card" style="width: 18rem;">
            <img src='${drink.strDrinkThumb}' class="card-img-top" alt="${drink.strDrink}">
            <div class="card-body">
              <h5 class="card-title">${drink.strDrink}</h5>
            </div>
          </div>
        `;
        row.append(div);
      });
    } catch (err) {
      document.querySelector(".row").innerHTML = `<div class="col-12 text-center mt-4"><p class="text-danger">Xatolik yuz berdi.</p></div>`;
    }
  }

  async function fetchAllDrinks() {
    const row = document.querySelector(".row");
    row.innerHTML = `<div class="col-12 text-center mt-4"><div class="spinner-border" role="status"></div></div>`;

    const searchTerms = ["margarita", "lemon", "vodka", "a", "gin", "Alcoholic", "Cocktail"];
    const allDrinks = new Map();

    const results = await Promise.all(
      searchTerms.map(term =>
        fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(term)}`)
          .then(r => r.json())
          .catch(() => ({ drinks: [] }))
      )
    );

    results.forEach(response => {
      if (response.drinks) {
        response.drinks.forEach(drink => {
          allDrinks.set(drink.idDrink, drink); 
        });
      }
    });

    row.innerHTML = "";
    allDrinks.forEach(drink => {
      let div = document.createElement("div");
      div.classList.add("col-3", "mt-2");
      div.innerHTML = `
        <div class="card" style="width: 18rem;">
          <img src='${drink.strDrinkThumb}' class="card-img-top" alt="${drink.strDrink}">
          <div class="card-body">
            <h5 class="card-title">${drink.strDrink}</h5>
          </div>
        </div>
      `;
      row.append(div);
    });
  }

  fetchAllDrinks();

  document.getElementById("searchBtn").addEventListener("click", function () {
    const query = document.getElementById("searchInput").value.trim();
    if (query) fetchDrinks(query);
  });

  const quickBtns = document.querySelectorAll(".quick-search");
  quickBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      document.getElementById("searchInput").value = this.dataset.term;
      fetchDrinks(this.dataset.term);
    });
  });
});