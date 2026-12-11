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


    console.log("numberItemIntoBasket: ", numberItemIntoBasket)
    const total = document.getElementById("amount-by-price-with-fee-" + ID);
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
    const basketClose = document.getElementById("basket-link");
    basketClose.style.display = 'none';



    for (let i = 0; i < burger_sandwiches.length; i++) {
        burger_sandwiches[i].amount = 0;
    }
    for (let i = 0; i < pizza_30cm.length; i++) {
        pizza_30cm[i].amount = 0;
    }
    for (let i = 0; i < salad.length; i++) {
        salad[i].amount = 0;
    }


    const basketItems = document.getElementById("sum-all-categorie");
    if (basketItems !== null) {
        basketItems.innerHTML = "";
    }

    const calculation = document.getElementById("calculation-basket");
    if (calculation !== null) {
        calculation.innerHTML = "";
    }


    numberItemIntoBasket(ID);


    const emptyMessage = document.getElementById("empty-basket-text-display");
    if (emptyMessage !== null) {
        emptyMessage.style.display = "flex";
    }


    const priceZone = document.querySelector(".amound-price-basket");
    if (priceZone !== null) {
        priceZone.style.display = "none";
    }
}



function numberItemIntoBasket(ID) {

    let amountItem = document.getElementById("amount-items-into-basket");

    let totalBurgers = 0;
    for (let i = 0; i < burger_sandwiches.length; i++) {
        totalBurgers = totalBurgers + burger_sandwiches[i].amount;
    }

    let totalPizzas = 0;
    for (let i = 0; i < pizza_30cm.length; i++) {
        totalPizzas = totalPizzas + pizza_30cm[i].amount;
    }

    let totalSalads = 0;
    for (let i = 0; i < salad.length; i++) {
        totalSalads = totalSalads + salad[i].amount;
    }

    const total = totalBurgers + totalPizzas + totalSalads;
    if (amountItem !== null) {
        amountItem.innerHTML = `${total}`;
    }

}






