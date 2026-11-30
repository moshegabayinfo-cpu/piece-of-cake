const budgetInput = document.querySelector('#budget');
const products = document.querySelectorAll('#products .product');
const result = document.querySelector('#result');
const message = document.querySelector('#filter-message');
const firstCake = document.querySelector('#first-cake');
const secondCake = document.querySelector('#second-cake');
const comparison = document.querySelector('#comparison');
const firstInfo = document.querySelector('#first-info');
const secondInfo = document.querySelector('#second-info');
const output = document.querySelector('#compare-output');

function readBudget() {
  const text = budgetInput.value.trim();
  const amount = text === '' ? null : Number(text);
  const invalid = budgetInput.validity.badInput ||
    (amount !== null && (!Number.isFinite(amount) || amount < 0));
  return { amount, invalid };
}

function updateCatalog({ amount, invalid }) {
  if (invalid) {
    for (const product of products) product.hidden = true;
    result.textContent = 'מוצגים 0 מוצרים';
    message.textContent = 'הזיני תקציב תקין, בגובה 0 ומעלה.';
    message.hidden = false;
    return [];
  }

  const visible = [];
  for (const product of products) {
    const price = Number(product.dataset.price);
    const fitsBudget = amount === null || price <= amount;
    const shouldShow = fitsBudget;
    product.hidden = !shouldShow;
    if (shouldShow) visible.push(product);
  }

  result.textContent = `מוצגים ${visible.length} מוצרים`;
  message.textContent = visible.length ? '' : 'אין מוצרים שמתאימים לתקציב.';
  message.hidden = visible.length > 0;
  return visible;
}

const amountFormatter = new Intl.NumberFormat('he-IL', {
  useGrouping: false,
  maximumFractionDigits: 2,
});

function money(amount) {
  return amountFormatter.format(amount) + ' ₪';
}

function renderOutput(element, text, isError = false) {
  element.textContent = text;
  element.classList.toggle('is-error', isError);
}

function updateDetails(invalidBudget) {
  const first = firstCake.selectedOptions[0];
  const second = secondCake.selectedOptions[0];
  comparison.hidden = true;
  output.classList.remove('duplicate-choice');

  if (invalidBudget) {
    renderOutput(output, 'תקני את התקציב כדי לחזור להשוואה.', true);
    return;
  }
  if (!first?.value || !second?.value) {
    renderOutput(output, 'אין מספיק עוגות להשוואה.');
    return;
  }
  if (first.value === second.value) {
    output.classList.add('duplicate-choice');
    renderOutput(output, 'בחרי שתי עוגות שונות');
    return;
  }

  const firstPrice = Number(first.dataset.price);
  const secondPrice = Number(second.dataset.price);
  const difference = Math.abs(firstPrice - secondPrice);
  firstInfo.textContent = `${first.dataset.name}: ${money(firstPrice)}`;
  secondInfo.textContent = `${second.dataset.name}: ${money(secondPrice)}`;
  comparison.hidden = false;

  if (difference === 0) {
    renderOutput(output, 'המחיר זהה');
  } else {
    const cheaper = firstPrice < secondPrice ? first : second;
    renderOutput(output, `${cheaper.dataset.name} זולה יותר ב־${money(difference)}`);
  }
}

function update() {
  const state = readBudget();
  updateCatalog(state);
  updateDetails(state.invalid);
}

budgetInput.addEventListener('input', update);
firstCake.addEventListener('change', update);
secondCake.addEventListener('change', update);
update();