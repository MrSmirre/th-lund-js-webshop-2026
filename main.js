const productContainer = document.getElementById("product-container");
const categoryFilter = document.getElementById("filter-products");
const sortFilter = document.getElementById("sort-products")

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
  const products = await getProducts();
  renderProducts(products);
  categoryFilter.addEventListener("change", () => {
    updatedProductcards(products);
  });
  sortFilter.addEventListener("change", () => {
    updatedProductcards(products);
  });
})();

