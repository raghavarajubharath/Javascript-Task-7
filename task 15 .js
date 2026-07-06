
fetch("https://fakestoreapi.com/products")
  .then((response) => response.json())
  .then((products) => {
    // 1. Print all product titles.
    console.log("---- All Product Titles ----");
    products.forEach((product) => console.log(product.title));

    // 2. Print only prices.
    console.log("\n---- All Product Prices ----");
    products.forEach((product) => console.log(product.price));

    // 3. Print products costing more than ₹100.
    // (Note: fakestoreapi prices are in USD; treated here as plain numbers.)
    console.log("\n---- Products Costing More Than 100 ----");
    let expensiveProducts = products.filter((product) => product.price > 100);
    expensiveProducts.forEach((product) =>
      console.log(`${product.title} - ${product.price}`)
    );

    // 4. Count total products.
    console.log("\n---- Total Products ----");
    console.log("Total Products:", products.length);

    // 5. Print category names (unique).
    console.log("\n---- Category Names ----");
    let categories = products.map((product) => product.category);
    let uniqueCategories = [...new Set(categories)];
    uniqueCategories.forEach((category) => console.log(category));
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });