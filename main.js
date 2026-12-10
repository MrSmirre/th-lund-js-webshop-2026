const productContainer = document.getElementById("product-container");
const categoryFilter = document.getElementById("filter-products");
const sortFilter = document.getElementById("sort-products");
const cartProducts = document.getElementById("cart-products");
const cartTotal = document.getElementById("cart-total");
const OrderBtn = document.getElementById("order-btn");
const clearCartBtn = document.getElementById("clear-cart-btn");

let products = [];
let cart = [];

const getProducts = async () => {
  try {
    const response = await fetch(`https://dummyjson.com/products`);
    if (!response.ok)
      throw new Error(`HTTP ${response.status}: Failed to load JSON`);
    const rawJson = await response.json();
    const rawProducts = rawJson.products;

    return rawProducts.map((p) => ({
      title: p.title,
      category: p.category,
      price: p.price,
      image: p.thumbnail,
    }));
  } catch (err) {
    console.error("Error: ", err.message);
    return [];
  }
};

const getCartTotal = (cart) => {
  let total = 0;
  cart.forEach((p) => {
    total += p.price * p.amount;
  });
  return total;
};

const addToCart = (productTitle) => {
  const product = products.find((p) => p.title === productTitle);

  if (product) {
    const checkProduct = cart.find((p) => p.title === product.title);
    if (checkProduct) {
      checkProduct.amount += 1;
    } else {
      cart.push({ title: product.title, price: product.price, amount: 1 });
    }
    renderCart();
  }
};

const createCartRow = (product) => {
  const listItem = document.createElement("li");
  listItem.classname = "cart-item";

  listItem.innerHTML = `
        <div class="product-title">${product.title}</div>
        <div class="product-price">${product.price}</div>
        <div class="product-price">${product.amount}</div>
        <button onclick="addToCart('${product.title}')" id="item-add">+</button>
        <button onclick="reduceCartItem('${product.title}')" id="item-reduce">-</button>
        <button onclick="deleteCartItem('${product.title}')" id="item-delete">🗑️</button>
    `;
  return listItem;
};

const reduceCartItem = (productTitle) => {
  const product = cart.find((p) => p.title === productTitle);
  if (product && product.amount > 0) {
    product.amount -= 1;
  }
  if (product.amount === 0) {
    deleteCartItem(productTitle);
  }
  renderCart();
};

const deleteCartItem = (productTitle) => {
  const productIndex = cart.findIndex(
    (product) => product.title === productTitle,
  );

  if (productIndex > -1) {
    cart.splice(productIndex, 1);
  }
  renderCart();
};

const renderCart = () => {
  cartProducts.innerHTML = "";
  cart.forEach((product) => cartProducts.appendChild(createCartRow(product)));
  cartTotal.textContent =
    "Total: " + Math.round(getCartTotal(cart) * 100) / 100;
};

const clearCartProducts = () => {
  cart = [];
  renderCart();
};

const createProductcard = (product) => {
  const card = document.createElement("div");
  card.classname = "product-card";

  card.innerHTML = `
        <img class="product-image" src="${product.image}" alt="${product.title}">
        <div class="product-title">${product.title}</div>
        <div class="product-price">${product.price}</div>
        <div class="product-category">${product.category}</div>
        <button onclick="addToCart('${product.title}')" class="product-btn">Add to cart</button>
    `;
  return card;
};

const renderProducts = (productsArr) => {
  productContainer.innerHTML = "";
  productsArr.forEach((product) =>
    productContainer.appendChild(createProductcard(product)),
  );
};

const updatedProductcards = (products) => {
  updatedList = products.filter((product) => {
    if (
      categoryFilter.value === product.category ||
      categoryFilter.value === "all"
    )
      return true;
  });
  if (sortFilter.value === "low-high") {
    updatedList.sort((a, b) => a.price - b.price);
  } else if (sortFilter.value === "high-low") {
    updatedList.sort((a, b) => b.price - a.price);
  }

  renderProducts(updatedList);
};

(async () => {
  products = await getProducts();
  renderProducts(products);
  categoryFilter.addEventListener("change", () => {
    updatedProductcards(products);
  });
  sortFilter.addEventListener("change", () => {
    updatedProductcards(products);
  });
})();

OrderBtn.addEventListener("click", () => {
  if (cart.length > 0) {
    alert(
      "You have purchased " +
        cart.length +
        " products for the total amount of " +
        Math.round(getCartTotal(cart) * 100) / 100 +
        " Kr",
    );
    clearCartProducts();
  } else {
    alert("You dont have anything to purchase!");
  }
});
clearCartBtn.addEventListener("click", clearCartProducts);
