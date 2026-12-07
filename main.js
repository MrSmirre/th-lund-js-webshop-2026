const productContainer = document.getElementById("product-container");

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


const createProductcard = (product) => {
  const card = document.createElement("div");
  card.classname = "product-card";

  card.innerHTML = `
        <img class="product-image" src="${product.image}" alt="${product.title}">
        <div class="product-title">${product.title}</div>
        <div class="product-price">${product.price}</div>
        <div class="product-category">${product.category}</div>
    `;
  return card;
};

const renderProducts = (productsArr) => {
  productsArr.forEach((product) =>
    productContainer.appendChild(createProductcard(product)),
  );
};

(async () => {
  const products = await getProducts();
  renderProducts(products)
})();

