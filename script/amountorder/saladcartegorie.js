
function getOrderSalad(ID) {
    document.getElementById('empty-basket-text-display').style.display = 'none';

    if (ID === 0) {
        getWarmBeefootBasket(ID);
        increaseOrderSaladBasket(ID, 'warm-salad');
    }

    else if (ID === 1) {
        getMiniGreentoBasket(ID)
        increaseOrdersaladBasket(ID, 'mini-salad');
    }
    else if (ID === 2) {
        getSaladSeeFoodtoBasket(ID)
        increaseOrderSaladBasket(ID, 'food-salad');
    }
    else if (ID === 3) {
        getVeganSaladTofutoBasket(ID)
        increaseOrderSaladBasket(ID, 'tofu-salad');

    }

}
