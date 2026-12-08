let cartCount = 0;
const countDisplay = document.getElementById('cartCount');
const toast = document.getElementById('toast');
let toastTimer;

document.querySelectorAll('.add-button').forEach(button => {
  button.addEventListener('click', () => {
    cartCount++;
    countDisplay.textContent = cartCount;
    toast.textContent = `${button.dataset.name} added to your cart`;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
  });
});

document.getElementById('cartButton').addEventListener('click', () => {
  toast.textContent = cartCount === 0
    ? 'Your cart is empty.'
    : `You have ${cartCount} item(s) in your cart.`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
});

document.getElementById('sortSelect').addEventListener('change', event => {
  const grid = document.getElementById('productGrid');
  const cards = [...grid.querySelectorAll('.product-card')];
  if (event.target.value === 'low') cards.sort((a,b) => Number(a.dataset.price) - Number(b.dataset.price));
  else if (event.target.value === 'high') cards.sort((a,b) => Number(b.dataset.price) - Number(a.dataset.price));
  else cards.sort((a,b) => Number(a.dataset.price) - Number(b.dataset.price));
  cards.forEach(card => grid.appendChild(card));
});
