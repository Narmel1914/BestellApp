function getOrderBurger(ID) {
    document.getElementById('empty-basket-text-display').style.display = 'none';

    if (ID === 0) {
        getBurgertoBasket(ID);
        increaseOrderBurgerBasket(ID, 'black-burger');
    }
    else if (ID === 1) {
        getMeatBurgertoBasket(ID);
        increaseOrderBurgerBasket(ID, 'meat-burger');
    }
    else if (ID === 2) {
        getRedBurgertoBasket(ID);
        increaseOrderBurgerBasket(ID, 'red-burger');
    }
    else if (ID === 3) {
        getBigChickenBurgertoBasket(ID);
        increaseOrderBurgerBasket(ID, 'chicken-burger');
    }
}