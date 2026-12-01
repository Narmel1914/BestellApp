
function getOrderPizza(ID) {
    document.getElementById('empty-basket-text-display').style.display = 'none';
    if (ID === 0) {
        getMagherittatoBasket(ID);
        increaseOrderPizzaBasket(ID, 'margheritta-pizza');
    }

    else if (ID === 1) {
        getChorizotoBasket(ID)
        increaseOrderPizzaBasket(ID, 'chorizo-pizza');
    }
    else if (ID === 2) {
        getFunghitoBasket(ID);
        increaseOrderPizzaBasket(ID, 'funghi-pizza');
    }
    else if (ID === 3) {
        getQuattrotoBasket(ID);
        increaseOrderPizzaBasket(ID, 'quattro-pizza');

    }

}

