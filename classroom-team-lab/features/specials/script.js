const budgetInput = document.querySelector('#budget');
const products = document.querySelectorAll('.product');
const result = document.querySelector('#result');

function filterByBudget() {
  const text = budgetInput.value.trim();
  const budget = Number(text);
  let visible = 0;

  for (const product of products) {
    const price = Number(product.dataset.price);

    // משימת JavaScript: החליפו true בתנאי המציג מוצר שהמחיר שלו עד התקציב.
    // כשהשדה ריק — כל המוצרים צריכים להופיע.
    const shouldShow = text === "" || price <= budget;
    product.hidden = !shouldShow;
    if (shouldShow) {
      visible += 1;
    }
  }

  result.textContent = `מוצגים ${visible} מוצרים`;
}

budgetInput.addEventListener('input', filterByBudget);
