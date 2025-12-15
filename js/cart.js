// js/cart.js

// --- Global Cart Functions ---

/**
 * Loads the cart array from localStorage.
 * Initializes an empty array if no cart data is found.
 * @returns {Array<Object>} The cart array.
 */
function getCart() {
  // FIXED: Standardized to 'coffeeCart' key
  const cartJson = localStorage.getItem('coffeeCart');
  return cartJson ? JSON.parse(cartJson) : [];
}

/**
 * Saves the current cart array back to localStorage.
 * @param {Array<Object>} cart The cart array to save.
 */
function saveCart(cart) {
  localStorage.setItem('coffeeCart', JSON.stringify(cart));
}

// --- Index Page Logic (Adding Items) ---

/**
 * Handles adding a product to the cart.
 * If the product exists, it increments the quantity; otherwise, it adds a new item.
 * @param {string} name Product name.
 * @param {number} price Product price.
 * @param {string} image Product image URL. // ADDED image parameter
 */
function addToCart(name, price, image) {
  let cart = getCart();
  const existingItemIndex = cart.findIndex(item => item.name === name);

  if (existingItemIndex > -1) {
    // Item already exists, just increase quantity
    cart[existingItemIndex].quantity += 1;
  } else {
    // Add new item
    const newItem = {
      name: name,
      price: parseFloat(price),
      quantity: 1,
      image: image // ADDED image storage
    };
    cart.push(newItem);
  }

  saveCart(cart);
  alert(`${name} added to cart!`);
}

// Event listeners for "Add to cart" buttons on the index page
document.addEventListener('DOMContentLoaded', () => {
  const addToCartButtons = document.querySelectorAll('.addToCart');

  addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      // Find the product box ancestor
      const box = e.target.closest('.box');
      if (!box) return;

      const name = e.target.getAttribute('data-product-name');
      const price = e.target.getAttribute('data-product-price');
      // NEW: Get the image URL from the img element inside the box
      const image = box.querySelector('img') ? box.querySelector('img').getAttribute('src') : 'img/default.png'; 
      
      if (name && price && image) {
        // Updated call to pass image
        addToCart(name, price, image); 
      }
    });
  });
});

// --- Cart Page Logic (Displaying and Removing Items) ---

/**
 * Renders the cart items on the cart.html page.
 */
function renderCart() {
  const cartItemsContainer = document.getElementById('cartItems');
  const totalPriceElement = document.getElementById('total-price');
  if (!cartItemsContainer || !totalPriceElement) return; // Only run on cart.html

  let cart = getCart();
  cartItemsContainer.innerHTML = ''; // Clear existing list
  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<li>Your cart is empty. <a href="index.html#products">Start shopping!</a></li>';
    totalPriceElement.textContent = '0.00';
    document.getElementById('checkout-btn').style.display = 'none';
    return;
  }

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    const listItem = document.createElement('li');
    // FIXED: Included an <img> tag using the stored item.image
    listItem.innerHTML = `
      <div class="cart-item-info">
        <img src="${item.image}" alt="${item.name}" class="cart-product-img">
        <div class="cart-item-details">
          <strong>${item.name}</strong> 
          <span>$${item.price.toFixed(2)} x ${item.quantity} = $${subtotal.toFixed(2)}</span>
        </div>
      </div>
      <button class="remove-from-cart" data-index="${index}"><i class='bx bx-trash'></i> Remove</button>
    `;
    cartItemsContainer.appendChild(listItem);
  });

  // Display total
  totalPriceElement.textContent = total.toFixed(2);
  document.getElementById('checkout-btn').style.display = 'block';

  // Add listeners for remove buttons
  document.querySelectorAll('.remove-from-cart').forEach(button => {
    button.addEventListener('click', (e) => {
      const index = parseInt(e.currentTarget.getAttribute('data-index'));
      removeItem(index);
    });
  });
}

/**
 * Removes an item from the cart based on its index.
 * @param {number} index The index of the item in the cart array.
 */
function removeItem(index) {
  let cart = getCart();
  if (index >= 0 && index < cart.length) {
    cart.splice(index, 1); // Remove 1 item at the given index
    saveCart(cart);
    renderCart(); // Re-render the cart after removal
  }
}

// Function to handle the checkout process
function checkout() {
    let cart = getCart();
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Checkout successful! Your total is $${total.toFixed(2)}. This is a demo checkout.`);
    
    // Clear the cart after "checkout"
    localStorage.removeItem('coffeeCart');
    renderCart();
}

// Initialize cart functionality on the cart page
if (document.getElementById('cartItems')) {
  document.addEventListener('DOMContentLoaded', renderCart);
  
  const checkoutButton = document.getElementById('checkout-btn');
  if (checkoutButton) {
      checkoutButton.addEventListener('click', checkout);
  }
}