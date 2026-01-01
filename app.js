// Step 1: Store multiple products in an array
let products = [
  { name: "oil", price: 500 },
  { name: "sugar", price: 120 },
  { name: "rice", price: 250 },
  { name: "flour", price: 180 }
];

// Step 2: Apply 10% discount only to "oil"
for (let i = 0; i < products.length; i++) {
  if (products[i].name.toLowerCase() === "oil") {
    let discount = products[i].price * 0.10;
    products[i].price = products[i].price - discount;
  }
}

// Step 3: Display updated product prices
console.log("Updated Product Prices:");
for (let product of products) {
  console.log(product.name + " : Rs " + product.price);
}
// Product array
let products = [
  { name: "oil", price: 500 },
  { name: "sugar", price: 120 },
  { name: "rice", price: 250 },
  { name: "flour", price: 180 }
];

// Display products
function displayProducts() {
  let list = document.getElementById("productList");
  list.innerHTML = "";

  products.forEach(product => {
    let li = document.createElement("li");
    li.textContent = `${product.name} : Rs ${product.price}`;
    list.appendChild(li);
  });
}

// Apply 10% discount only to oil
function applyDiscount() {
  products.forEach(product => {
    if (product.name === "oil") {
      product.price = product.price - (product.price * 0.10);
    }
  });
  displayProducts();
}

// Initial display
displayProducts();
