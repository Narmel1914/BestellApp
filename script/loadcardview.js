
creatCarviewBurger(burger_sandwiches);


function creatCarviewBurger(obj) {
    for (let j = 0; j < obj.length; j++) {
        const elt = obj[j];
        const burger_catalogue = document.getElementById("menu-burger");
        burger_catalogue.innerHTML += /*html*/ `
                        ${renderBurgerTemplate(elt, j)}          
            `;

    }

}


creatCarviewPizza(pizza_30cm);


function creatCarviewPizza(obj) {

    for (let j = 0; j < obj.length; j++) {
        const elt = obj[j];
        const pizza_catalogue = document.getElementById("menu-pizza");
        pizza_catalogue.innerHTML += /*html*/ `
                       
                        ${renderPizzaTemplate(elt, j)}                 
            `;
    }

}


creatCarviewSalad(salad);


function creatCarviewSalad(obj) {

    for (let j = 0; j < obj.length; j++) {
        const elt = obj[j];
        const salad_catalogue = document.getElementById("menu-salad");
        salad_catalogue.innerHTML += /*html*/ `
                       
                        ${renderSaladTemplate(elt, j)}
                         
            `;
    }

}

