const products = [
  {
    id: 1,
    name: "Bluetooth Headphones",
    price: 799,
    image: "https://via.placeholder.com/200",
  },
  {
    id: 2,
    name: "Wireless Mouse",
    price: 499,
    image: "https://via.placeholder.com/200",
  },
  {
    id: 3,
    name: "Smartphone",
    price: 11999,
    image: "https://via.placeholder.com/200",
  },
  {
    id: 4,
    name: "Laptop",
    price: 44999,
    image: "https://via.placeholder.com/200",
  },
  {
    id: 5,
    name: "Backpack",
    price: 999,
    image: "https://via.placeholder.com/200",
  },
  {
    id: 6,
    name: "Smartwatch",
    price: 2499,
    image: "https://via.placeholder.com/200",
  },
];

function renderProducts() {
  const productList = document.getElementById("product-list");
  products.forEach((p) => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";
    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${p.image}" class="card-img-top" alt="${p.name}" />
        <div class="card-body d-flex flex-column justify-content-between">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text">₹${p.price}</p>
          <div class="d-flex gap-2">
            <button class="btn btn-warning w-100" onclick='addToCart(${JSON.stringify(
              p
            )})'>Add to Cart</button>
            <button class="btn btn-success w-100" onclick='buyNowSingle(${JSON.stringify(
              p
            )})'>Buy Now</button>
          </div>
        </div>
      </div>
    `;
    productList.appendChild(col);
  });
}

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

//  redirect to buynow.html
function buyNowSingle(product) {
  localStorage.setItem("buynow", JSON.stringify([product]));
  window.location.href = "buynow.html";
}


function prepareBuyNow() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  localStorage.setItem("buynow", JSON.stringify(cart));
  window.location.href = "buynow.html";
}

window.onload = renderProducts;

//  Place order logic stays the same
function placeOrder(productName, price, quantity) {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  const newOrder = {
    items: [
      {
        name: productName,
        price: price,
        quantity: quantity,
      },
    ],
    total: price * quantity,
    date: new Date().toLocaleString(),
  };

  orders.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(orders));

  alert("✅ Order placed!");
  window.location.href = "orders.html"; // Redirect to order  page
}

