
const budgetInput = document.querySelector('#budget');
const products = document.querySelectorAll('.product');
const result = document.querySelector('#result');

const giftSelect = document.querySelector('#gift-select');
const wrapping = document.querySelector('#wrapping');
const greeting = document.querySelector('#greeting');

const previewName = document.querySelector('#preview-name');
const previewGreeting = document.querySelector('#preview-greeting');
const previewPrice = document.querySelector('#preview-price');
const charCount = document.querySelector('#char-count');

function updateDisplay() {
  const text = budgetInput.value.trim();
  const budget = Number(text);

  if (text !== '' && (isNaN(budget) || budget < 0)) {
    products.forEach(product => product.hidden = true);
    result.textContent = 'מוצגים 0 מוצרים - תקציב לא תקין';
    previewPrice.textContent = 'תקציב לא תקין';
    return;
  }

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

  const selected = giftSelect.selectedOptions[0];
  const price = Number(selected.dataset.price);
  const message = greeting.value.slice(0, 40);

  greeting.value = message;

  let total = price;

  if (wrapping.checked) {
    total += 15;
  }

  previewName.textContent = selected.textContent;
  previewGreeting.textContent = message.trim() || 'ללא ברכה';
  previewPrice.textContent = `${total} ₪`;
  charCount.textContent = `${message.length}/40`;
}

budgetInput.addEventListener('input', updateDisplay);
giftSelect.addEventListener('change', updateDisplay);
wrapping.addEventListener('change', updateDisplay);
greeting.addEventListener('input', updateDisplay);

updateDisplay();
