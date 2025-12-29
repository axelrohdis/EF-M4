document.addEventListener("DOMContentLoaded", () => {
  const ingredientesES_EN = {
    pollo: "chicken",
    carne: "beef",
    cerdo: "pork",
    pescado: "fish",
    arroz: "rice",
    pasta: "pasta",
    papa: "potato",
    papas: "potato",
    tomate: "tomato",
    cebolla: "onion",
    ajo: "garlic",
    queso: "cheese",
    huevo: "egg",
  };

  const searchInput = document.getElementById("search-input");
  const searchButton = document.getElementById("search-button");
  const resultsContainer = document.getElementById("results-container");
  const resultsTitle = document.getElementById("results-title");

  searchButton.addEventListener("click", () => {
    buscarRecetas();
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      buscarRecetas();
    }
  });

  const buscarRecetas = async () => {
    try {
      const inputUsuario = searchInput.value.trim().toLowerCase();
      if (!inputUsuario) return;

      const ingrediente = ingredientesES_EN[inputUsuario] || inputUsuario;

      resultsContainer.innerHTML = `
      <div class="col-12 text-center mt-4">
        <div class="spinner-border" role="status"></div>
        <p class="mt-2">Buscando recetas...</p>
      </div>
      `;

      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingrediente}`
      );

      const data = await response.json();
      console.log("Resultado API:", data);

      resultsTitle.classList.remove("d-none");
      resultsContainer.innerHTML = "";

      if (!data.meals) {
        resultsContainer.innerHTML = `
          <div class="col-12">
            <p class="text-center mt-4">
              Lo sentimos, no se encontraron recetas. Intenta con otro ingrediente.
            </p>
          </div>
        `;
        return;
      }

      data.meals.forEach(({ strMeal, strMealThumb }) => {
        const cardHTML = `
          <div class="col-lg-4 col-md-6 col-12 mb-4">
            <div class="card h-100">
              <img src="${strMealThumb}" class="card-img-top" alt="${strMeal}">
              <div class="card-body">
                <h5 class="card-title text-center">${strMeal}</h5>
                <div class="text-center">
                  <a href="#" class="btn btn-secondary">VER RECETA</a>
                </div>
              </div>
            </div>
          </div>
        `;
        resultsContainer.insertAdjacentHTML("beforeend", cardHTML);
      });
    } catch (error) {
      console.error("Error en la búsqueda:", error);
    }
  };
  searchButton.addEventListener("click", buscarRecetas);
});
