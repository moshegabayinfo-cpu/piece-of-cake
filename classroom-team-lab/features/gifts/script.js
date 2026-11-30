
const budgetInput = document.querySelector('#budget');
const products = document.querySelectorAll('.product');
const result = document.querySelector('#result');

const giftSelect = document.querySelector('#gift-select');
const quantityInput = document.querySelector('#gift-quantity');
const quantityError = document.querySelector('#quantity-error');

const wrapping = document.querySelector('#wrapping');
const greeting = document.querySelector('#greeting');

const previewName = document.querySelector('#preview-name');
const previewGreeting = document.querySelector('#preview-greeting');
const previewSubtotal = document.querySelector('#preview-subtotal');
const previewWrapping = document.querySelector('#preview-wrapping');
const previewPrice = document.querySelector('#preview-price');

const charCount = document.querySelector('#char-count');

function clearPrices() {
  previewSubtotal.textContent = '';
  previewWrapping.textContent = '';
  previewPrice.textContent = '';
}

function updateDisplay() {
  const text = budgetInput.value.trim();
  const budget = Number(text);

  const invalidBudget =
    text !== '' &&
    (budgetInput.validity.badInput ||
      !Number.isFinite(budget) ||
      budget < 0);

  if (invalidBudget) {
    products.forEach(product => product.hidden = true);
    result.textContent = 'מוצגים 0 מוצרים - תקציב לא תקין';
  } else {
    let visible = 0;

    for (const product of products) {
      const price = Number(product.dataset.price);
      const shouldShow = text === '' || price <= budget;

      product.hidden = !shouldShow;

      if (shouldShow) {
        visible++;
      }
    }

    result.textContent = `מוצגים ${visible} מוצרים`;
  }

  const message = greeting.value.slice(0, 40);
  greeting.value = message;

  previewGreeting.textContent = message.trim() || 'ללא ברכה';
  charCount.textContent = `${message.length}/40`;

  // Selected gift
  const selected = giftSelect.selectedOptions[0];

  if (!selected || selected.value === '') {
    previewName.textContent = 'המארז אינו זמין';
    quantityError.textContent = '';
    clearPrices();
    return;
  }

  previewName.textContent = selected.textContent.trim();

  
  if (invalidBudget) {
    quantityError.textContent = 'תקציב לא תקין';
    clearPrices();
    return;
  }

  // Quantity that i added 
  const quantityText = quantityInput.value.trim();
  const quantity = Number(quantityText);

  const invalidQuantity =
    quantityText === '' ||
    quantityInput.validity.badInput ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 10;

  if (invalidQuantity) {
    quantityError.textContent =
      'Enter a whole quantity from 1 to 10';
    clearPrices();
    return;
  }

  quantityError.textContent = '';

  
  const price = Number(selected.dataset.price);

  if (!Number.isFinite(price)) {
    previewName.textContent = 'המארז אינו זמין';
    clearPrices();
    return;
  }

  
  const subtotal = price * quantity;
  const wrappingCharge = wrapping.checked ? 15 * quantity : 0;
  const total = subtotal + wrappingCharge;

  previewSubtotal.textContent = `${subtotal} ₪`;
  previewWrapping.textContent = `${wrappingCharge} ₪`;
  previewPrice.textContent = `${total} ₪`;
}


budgetInput.addEventListener('input', updateDisplay);
giftSelect.addEventListener('change', updateDisplay);
quantityInput.addEventListener('input', updateDisplay);
wrapping.addEventListener('change', updateDisplay);
greeting.addEventListener('input', updateDisplay);


updateDisplay();
