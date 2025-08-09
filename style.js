// Select the total price element
const totalPriceElement = document.querySelector(".total");

// Animate total price change
function animateTotalPrice(oldValue, newValue) {
  const duration = 300; // animation time in ms
  const steps = 20; // how smooth the animation is
  const increment = (newValue - oldValue) / steps;
  let current = oldValue;
  let count = 0;

  const timer = setInterval(() => {
    current += increment;
    count++;
    totalPriceElement.textContent = `${Math.round(current)} $`;
    if (count >= steps) {
      totalPriceElement.textContent = `${newValue} $`;
      clearInterval(timer);
    }
  }, duration / steps);
}

// Function to update the total price
function updateTotal() {
  let total = 0;
  document.querySelectorAll(".card-body").forEach((product) => {
    const price = parseInt(product.querySelector(".unit-price").textContent);
    const quantity = parseInt(product.querySelector(".quantity").textContent);
    total += price * quantity;
  });

  const oldTotal = parseInt(totalPriceElement.textContent);
  animateTotalPrice(oldTotal, total);
}

// Add event listeners for all products
document.querySelectorAll(".card-body").forEach((product) => {
  const plusBtn = product.querySelector(".fa-plus-circle");
  const minusBtn = product.querySelector(".fa-minus-circle");
  const quantityElement = product.querySelector(".quantity");
  const deleteBtn = product.querySelector(".fa-trash-alt");
  const heartBtn = product.querySelector(".fa-heart");

  // Increase quantity
  plusBtn.addEventListener("click", () => {
    quantityElement.textContent = parseInt(quantityElement.textContent) + 1;
    updateTotal();
  });

  // Decrease quantity
  minusBtn.addEventListener("click", () => {
    let currentQuantity = parseInt(quantityElement.textContent);
    if (currentQuantity > 0) {
      quantityElement.textContent = currentQuantity - 1;
      updateTotal();
    }
  });

  // Delete product with fade-out animation
  deleteBtn.addEventListener("click", () => {
    product.classList.add("fade-out");
    setTimeout(() => {
      product.remove();
      updateTotal();
    }, 500);
  });

  // Like button toggle with pop animation
  heartBtn.addEventListener("click", () => {
    heartBtn.classList.add("pop");
    heartBtn.style.color = heartBtn.style.color === "red" ? "black" : "red";
    setTimeout(() => {
      heartBtn.classList.remove("pop");
    }, 300);
  });
});
