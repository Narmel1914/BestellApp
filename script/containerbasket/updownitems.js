
function calculationItem(ID) {

    const subtotal = subtotalGlobal();
    const total = totalGlobal();
    const subtotalFormate = formatPrice(subtotal);
    const totalFormate = formatPrice(total);


    const calculBasket = document.getElementById("calculation-basket");
    if (calculBasket !== null) {
        calculBasket.innerHTML = sumOrder(ID);
    }

    const subtotal_order = document.getElementById("amount-by-price-without-fee-" + ID);
    if (subtotal_order !== null) {
        subtotal_order.textContent = subtotalFormate;
    }

    const total_order = document.getElementById("amount-by-price-with-fee-" + ID);
    if (total_order !== null) {
        total_order.textContent = totalFormate;
    }

    const confirmBtn = document.getElementById("confirm-order-" + ID);
    if (confirmBtn !== null) {
        const totalForButton = totalFormate.replace(/\s*€/, "€");
        confirmBtn.textContent = `(${totalForButton})`;
    }

    numberItemIntoBasket(ID);
}

function increaseOrderBurgerBasket(ID, productType) {

    /* ---------- BURGER ---------- */
    const burgerTypes = ['black-burger', 'meat-burger', 'red-burger', 'chicken-burger'];
    if (ID >= 0 && ID < burger_sandwiches.length) {

        if (productType === burgerTypes[ID]) {

            const check = document.getElementById('add-' + productType + '-' + ID);

            if (check !== null) {
                const quantity_order = document.getElementById("amount-" + productType + "-to-basket-" + ID);
                let amount_burger = Number(quantity_order.textContent) + 1;

                quantity_order.textContent = amount_burger;

                burger_sandwiches[ID].amount = amount_burger;

                const total_order = document.getElementById("total-amount-order-burger-" + ID);
                if (total_order !== null) {
                    total_order.innerHTML = /*html*/ `${amount_burger}`;
                }
            }
        }
    }

    calculationItem(ID);

}

function increaseOrderPizzaBasket(ID, productType) {

    const pizzaTypes = ['margheritta-pizza', 'chorizo-pizza', 'funghi-pizza', 'quattro-pizza'];
    /* ---------- PIZZA ---------- */
    if (ID >= 0 && ID < pizza_30cm.length) {
        if (productType === pizzaTypes[ID]) {
            const check = document.getElementById('add-' + productType + '-' + ID);

            if (check !== null) {
                const quantity_order = document.getElementById("amount-" + productType + "-to-basket-" + ID);
                let amount_pizza = Number(quantity_order.textContent) + 1;

                quantity_order.textContent = amount_pizza;

                pizza_30cm[ID].amount = amount_pizza;

                const total_order = document.getElementById("total-amount-order-pizza-" + ID);
                if (total_order !== null) {
                    total_order.innerHTML = /*html*/ `${amount_pizza}`;
                }
            }
        }
    }
    calculationItem(ID);
}

function increaseOrderSaladBasket(ID, productType) {

    const saladTypes = ['warm-salad', 'mini-salad', 'food-salad', 'tofu-salad'];

    /* ---------- salad ---------- */
    if (ID >= 0 && ID < salad.length) {


        if (productType === saladTypes[ID]) {

            const check = document.getElementById('add-' + productType + '-' + ID);

            if (check !== null) {
                const quantity_order = document.getElementById("amount-" + productType + "-to-basket-" + ID);
                let amount = Number(quantity_order.textContent) + 1;

                quantity_order.textContent = amount;

                salad[ID].amount = amount;

                const total_order = document.getElementById("total-amount-order-salad-" + ID);
                if (total_order !== null) {
                    total_order.innerHTML = /*html*/ `${amount}`;
                }
            }
        }
    }

    calculationItem(ID);
}



function decreaseOrderBurgertoBasket(ID, productType) {

    const burgerTypes = ['black-burger', 'meat-burger', 'red-burger', 'chicken-burger'];

    for (let i = 0; i < burgerTypes.length; i++) {

        if (productType === burgerTypes[i]) {

            const check = document.getElementById('remove-' + productType + '-' + ID);

            if (check !== null) {
                const quantity_order = document.getElementById("amount-" + productType + "-to-basket-" + ID);
                let amount = Number(quantity_order.textContent);
                if (amount > 0) {
                    amount = amount - 1;
                    quantity_order.textContent = amount;

                    burger_sandwiches[ID].amount = amount;

                    const total_order = document.getElementById("total-amount-order-burger-" + ID);
                    if (total_order !== null) {
                        total_order.innerHTML = /*html*/ `${amount}`;
                    }

                    if (amount === 0) {
                        const box = quantity_order.closest('.burger-categorie-basket');
                        if (box !== null) {
                            box.remove();
                        }
                    }
                }
            }
            break;
        }
    }
    calculationItem(ID);
}



function decreaseOrderPizzatoBasket(ID, productType) {

    const pizzaTypes = ['margheritta-pizza', 'chorizo-pizza', 'funghi-pizza', 'quattro-pizza'];

    for (let i = 0; i < pizzaTypes.length; i++) {

        if (productType === pizzaTypes[i]) {

            const check = document.getElementById('remove-' + productType + '-' + ID);

            if (check !== null) {
                const quantity_order = document.getElementById("amount-" + productType + "-to-basket-" + ID);
                let amount = Number(quantity_order.textContent);
                if (amount > 0) {
                    amount = amount - 1;
                    quantity_order.textContent = amount;

                    pizza_30cm[ID].amount = amount;

                    const total_order = document.getElementById("total-amount-order-pizza-" + ID);
                    if (total_order !== null) {
                        total_order.innerHTML = /*html*/ `${amount}`;
                    }

                    if (amount === 0) {
                        const box = quantity_order.closest('.pizza-categorie-basket');
                        if (box !== null) {
                            box.remove();
                        }
                    }
                }
            }
            break;
        }
    }
    calculationItem(ID);
}



function decreaseOrderSaladtoBasket(ID, productType) {

    const saladTypes = ['warm-salad', 'mini-salad', 'food-salad', 'tofu-salad'];
    for (let i = 0; i < salad.length; i++) {

        if (productType === saladTypes[i]) {

            const check = document.getElementById('remove-' + productType + '-' + ID);

            if (check !== null) {
                const quantity_order = document.getElementById("amount-" + productType + "-to-basket-" + ID);
                let amount = Number(quantity_order.textContent);
                if (amount > 0) {
                    amount = amount - 1;
                    quantity_order.textContent = amount;


                    salad[ID].amount = amount;

                    const total_order = document.getElementById("total-amount-order-salad-" + ID);
                    if (total_order !== null) {
                        total_order.innerHTML = /*html*/ `${amount}`;
                    }

                    if (amount === 0) {
                        const box = quantity_order.closest('.salad-categorie-basket');
                        if (box !== null) {
                            box.remove();
                        }
                    }
                }
            }
            break;
        }
    }

    calculationItem(ID);

}



function removeBasketfromIcons(event) {

    const basketContent = document.getElementById("basket-link");
    event.preventDefault();
    basketContent.style.display = "flex";
    //basketContent.classList.toggle("basket-link");

    const badge = document.getElementById("amount-items-into-basket");
    badge.textContent = "";

}
