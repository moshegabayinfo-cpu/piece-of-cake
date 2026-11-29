
const budgetInput = document.querySelector('#budget');
const searchInput = document.querySelector('#search');
const clearButton = document.querySelector('#clear-search');
const products = document.querySelectorAll('.product');
const result = document.querySelector('#result');

function updateProducts() {
  const text = budgetInput.value.trim();
  const searchText = searchInput.value.trim().toLowerCase();
  const budget = Number(text);


  if (text !== '' && (!Number.isFinite(budget) || budget < 0)) {
    result.textContent = 'נא להזין תקציב תקין שאינו שלילי';

    products.forEach(product => {
      product.hidden = true;
    });

    const oldMessage = document.querySelector('.no-results');
    if (oldMessage) {
      oldMessage.remove();
    }

    return;
  }

  let visible = 0;

  for (const product of products) {
    const price = Number(product.dataset.price);
    const name = product.dataset.name.toLowerCase();

    const matchesName = name.includes(searchText);
    const matchesBudget = text === '' || price <= budget;

    const shouldShow = matchesName && matchesBudget;

    product.hidden = !shouldShow;

    if (shouldShow) {
      visible += 1;
    }
  }

  let noResults = document.querySelector('.no-results');

  if (visible === 0) {
    if (!noResults) {
      noResults = document.createElement('p');
      noResults.className = 'no-results';
      result.after(noResults);
    }

    noResults.textContent = 'לא נמצאו עוגות מתאימות';
  } else if (noResults) {
    noResults.remove();
  }

  result.textContent = `מוצגים ${visible} מוצרים`;
}

budgetInput.addEventListener('input', updateProducts);
searchInput.addEventListener('input', updateProducts);

clearButton.addEventListener('click', () => {
  searchInput.value = '';
  budgetInput.value = '';
  updateProducts();
});

updateProducts();
