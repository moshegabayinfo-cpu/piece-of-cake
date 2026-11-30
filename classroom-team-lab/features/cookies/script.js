const budgetInput = document.querySelector('#budget');
const ecoCheckbox = document.querySelector('#eco-only');
const showAllBtn = document.querySelector('#show-all-btn');
const products = document.querySelectorAll('.feature .product');
const result = document.querySelector('#result');
function filterByBudget() {
  const text = budgetInput.value.trim();
  const isEcoChecked = ecoCheckbox.checked;
  if (text !== '') {
    const parsedBudget = Number(text);
    if (isNaN(parsedBudget) || parsedBudget < 0) {
      result.textContent = 'מוצגים 0 מוצרים. אנא הזן תקציב תקין';
      for (const product of products) {
        product.hidden = true;
      }
      return;
    }
  }
  const budget = text === '' ? null : Number(text);
  let visible = 0;
  for (const product of products) {
    const price = Number(product.dataset.price);
    let shouldShow = true;
    if (budget !== null) {
      if (price > budget) {
        shouldShow = false;
      }
    }
    if (isEcoChecked) {
      const meetsEcoPrice = price <= 110;
      const meetsBudget = budget === null || price <= budget;
      if (!(meetsEcoPrice && meetsBudget)) {
        shouldShow = false;
      }
    }
    product.hidden = !shouldShow;
    if (shouldShow) {
      visible += 1;
    }
  }
  result.textContent = `מוצגים ${visible} מוצרים`;
  if (visible === 0 && text !== '' && Number(text) >= 0) {
    result.textContent = 'מוצגים 0 מוצרים. אין תוצאות מתאימות';
  }
}
budgetInput.addEventListener('input', filterByBudget);
ecoCheckbox.addEventListener('change', filterByBudget);
showAllBtn.addEventListener('click', () => {
  budgetInput.value = '';
  ecoCheckbox.checked = false;
  filterByBudget();
});
filterByBudget();
