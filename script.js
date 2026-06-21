let food = document.querySelector('.food');

let italian = document.querySelector('#italian');
let canadian = document.querySelector('#canadian');
let china = document.querySelector('#china');
let thai = document.querySelector('#thai');
let british = document.querySelector('#british');
let russian = document.querySelector('#russian');


let recipe;
const fetchData = async (area) => {
    const api = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    let data = await api.json();

    recipe = data.meals;
    showData(recipe);

}
let searchRecipe = () => {
    let input = document.querySelector('#search-bar');
    input.addEventListener('keydown', async (e) => {
        if (e.key === "Enter") {
            let inputValue = input.value;
            const api = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputValue}`);
            let data = await api.json();

            recipe = data.meals;
            showData(recipe);
        };
    });

};
searchRecipe();

let showData = (recipe) => {
    food.innerHTML = recipe.map((meal) => `
    <div style="text-align:center">
        <div>
            <img src=${meal.strMealThumb} />
            
        </div>
            <h6 style="margin:10px" > ${meal.strMeal} </h6 >
    </div>
    
    `)
        .join("")

}
fetchData("italian");
italian.addEventListener('click', () => {
    fetchData("italian");
})

canadian.addEventListener('click', () => {
    fetchData('canadian');

})
china.addEventListener('click', () => {
    fetchData('china');

})
thai.addEventListener('click', () => {
    fetchData('thai');

})
british.addEventListener('click', () => {
    fetchData('british');

})
russian.addEventListener('click', () => {
    fetchData('russian');

})

// canadian , russian ,thai , british , italian ,



