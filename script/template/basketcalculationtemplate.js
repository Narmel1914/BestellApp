function sumOrder(ID) {
    return /*html*/ ` 
        <div class=calculation-top>
                  <table class="basket-table">
                        <thead>
                            <tr>
                                <th class="sub-total-basket">Subtotal</th>
                                <td id="amount-by-price-without-fee-${ID}"></td>
                            </tr>
                            <tr>
                                <th class="delivery-fee">Delivery fee</th>
                                 <td id ="delivery-fee-basket-${ID}"> 4.99€</td>
                            </tr>
                      </thead>
                    </table> 
                    <table class="basket-table-Total">
                        <thead>  
                            <tr>
                                <th class="Total">Total</th>
                                <td id="amount-by-price-with-fee-${ID}"></td>
                            </tr>
                      </thead>
                    </table> 
                      
        </div>
                
        <div class="calculation-bottom" onclick="submitPayment(${ID})">
            <div class="buy-now-wrapper">
                    <div class="buy-now">
                <span class="submit-label">Buy now</span>
            </div>
            <div class="confirm-order">
                <button id="confirm-order-${ID}" class="submit-payement" type="button" ></button>
            </div>
            </div>
        </div>
   `;

}


function submitPayment(ID) {

    numberItemIntoBasket(ID);
    console.log("numberItemIntoBasket: ", numberItemIntoBasket)
    const total = document.getElementById("amount-by-price-with-fee-" + ID);
    //console.log('total:', total.textContent);
    if (total.textContent === null) return;
    getInfoDialog(ID);
}


function getInfoDialog(ID) {
    const dialog = document.getElementById("payment-dialog");
    if (dialog === null) return;

    dialog.innerHTML = renderDialogueTemplate(ID);

    const confirmBtn = document.getElementById("dialog-confirm-" + ID);
    if (confirmBtn === null) return;

    confirmBtn.addEventListener("click", function () {
        closeConfirmationDialog(ID);
    });
    dialog.showModal();
}


function closeConfirmationDialog(ID) {
    const dialog = document.getElementById("payment-dialog");
    dialog.close();
}

function numberItemIntoBasket(ID) {
    let item_burger_1 = document.getElementById("amount-black-burger-to-basket-" + ID);
    let item_burger_2 = document.getElementById("amount-meat-burger-to-basket-" + ID);
    let item_burger_3 = document.getElementById("amount-red-burger-to-basket-" + ID);
    let item_burger_4 = document.getElementById("amount-chicken-burger-to-basket-" + ID);

    let item_pizza_1 = document.getElementById("amount-margheritta-pizza-to-basket-" + ID);
    let item_pizza_2 = document.getElementById("amount-chorizo-pizza-to-basket-" + ID);
    let item_pizza_3 = document.getElementById("amount-funghi-pizza-to-basket-" + ID);
    let item_pizza_4 = document.getElementById("amount-quattro-pizza-to-basket-" + ID);

    let item_salad_1 = document.getElementById("amount-warm-salad-to-basket-" + ID);
    let item_salad_2 = document.getElementById("amount-mini-salad-to-basket-" + ID);
    let item_salad_3 = document.getElementById("amount-food-salad-to-basket-" + ID);
    let item_salad_4 = document.getElementById("amount-tofu-salad-to-basket-" + ID);


    let amountItem = document.getElementById("amount-items-into-basket");


    //const amount = item_burger_1 ? Number(item_burger_1.textContent) : 0 ;
    //amountItem.innerHTML = /*html*/ `${amount}`;

    const valeurs = [item_burger_1, item_burger_2, item_burger_3, item_burger_4,
        item_pizza_1, item_pizza_2, item_pizza_3, item_pizza_4, item_salad_1,
        item_salad_2, item_salad_3, item_salad_3
    ];
    const total = valeurs.reduce(
        (somme, element) => somme + (element ? Number(element.textContent) : 0), 0
    );

    amountItem.innerHTML = /*html*/ `${total}`;

}






