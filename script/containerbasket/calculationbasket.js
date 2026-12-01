


const DELIVERY_FEE = 4.99;

function getBurgerPrice(ID) {
    return burger_sandwiches[ID].price;
}

function getPizzaPrice(ID) {
    return pizza_30cm[ID].price;
}

function getsaladPrice(ID) {
    return salad[ID].price;
}


function subtotalBurgers() {
    let total = 0;
    for (let i = 0; i < burger_sandwiches.length; i++) {
        total = total + (burger_sandwiches[i].price * burger_sandwiches[i].amount);
    }
    return total;
}

function subtotalPizzas() {
    let total = 0;
    for (let i = 0; i < pizza_30cm.length; i++) {
        total = total + (pizza_30cm[i].price * pizza_30cm[i].amount);
    }
    return total;
}

function subtotalsalads() {
    let total = 0;
    for (let i = 0; i < salad.length; i++) {
        total = total + (salad[i].price * salad[i].amount);
    }
    return total;
}


function subtotalGlobal() {
    return subtotalBurgers() + subtotalPizzas() + subtotalsalads();
}

function totalGlobal() {
    const subtotal = subtotalGlobal();
    if (subtotal === 0) {
        return 0;
    }
    return subtotal + DELIVERY_FEE;
}

function formatPrice(number) {
    return number.toFixed(2).replace(".", ",") + " €";
}

