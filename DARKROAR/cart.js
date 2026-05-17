function addToCart(name, price, image, size, description, quantity = 1) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    name: name,
    price: Number(price),
    image: image,
    size: size,
    description: description,
    quantity: quantity
  });

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

function buyNow(name, price) {
    const phone = "917276156768"; // your number

    const message = `🛍️ *New Order - Dark Roar*
    
Product: ${name}
Price: ₹${price}

I want to place this order.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}

function clearCart() {
    localStorage.removeItem("cart");
    location.reload();
}
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById("cart-count");
  if (el) el.innerText = count;
}

updateCartCount();