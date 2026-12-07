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
        image: p.thumbnail
    }));
  } catch (err) {
    console.error("Error: ", err.message);
    return [];
  }
};

(async() => {
    const products = await getProducts()
    console.log(products);
})()





