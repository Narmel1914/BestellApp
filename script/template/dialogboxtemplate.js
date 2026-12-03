function renderDialogueTemplate(ID) {
  return /*html*/`
      <div class="dialog-content" id="dialog-content">
            <div class="dialog-actions">
              <button
                type="button"
                class="dialog-btn-confirm"
                id="dialog-confirm-${ID}"
              >
                X
              </button>
               <!-- <button type="button" class="btn_close" id="btn_close" aria-label="Close">x</button> -->
              <div class="logo-car-confirmed-text">
                <div class="img-car-order">
                  <img
                    src="../assets/icons/bestellung-car.png"
                    alt="bestellung-car.png"
                  />
                </div>
                <div class="confirmed-text">
                  <h3>Order confirmed !</h3>
                  <h4>Your food is on the way!</h4>
                </div>
              </div>
            </div>
          </div>
    
    `;
} 