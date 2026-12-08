// Week 5, Day 1: Kigali Market Data (array methods only, no for loops)
const products = [
  { id: 1, name: "Avocado", category: "fruit", price: 200, stock: 120, rating: 4.6 },
  { id: 2, name: "Mango", category: "fruit", price: 300, stock: 0, rating: 4.8 },
  { id: 3, name: "Irish potato", category: "vegetable", price: 600, stock: 300, rating: 4.1 },
  { id: 4, name: "Beans", category: "grain", price: 1200, stock: 80, rating: 4.4 },
  { id: 5, name: "Tomato", category: "vegetable", price: 800, stock: 45, rating: 3.9 },
  { id: 6, name: "Banana", category: "fruit", price: 150, stock: 200, rating: 4.2 },
  { id: 7, name: "Rice", category: "grain", price: 1500, stock: 0, rating: 4.0 },
  { id: 8, name: "Cabbage", category: "vegetable", price: 400, stock: 60, rating: 3.7 },
];

// Show an answer in the console and, in the browser, on the page
const show = (title, value) => {
  console.log(title, value);
  if (typeof document === "undefined") return;
  const item = document.createElement("li");
  const heading = document.createElement("h2");
  const output = document.createElement("pre");
  heading.textContent = title;
  output.textContent = typeof value === "string" ? value : JSON.stringify(value, null, 2);
  item.append(heading, output);
  document.querySelector("#answers").append(item);
};

// 1. Print every product name
products.forEach((p) => console.log(p.name));
show("1. Product names", products.map((p) => p.name).join("\n"));

// 2. Names in uppercase
show("2. Uppercase names", products.map((p) => p.name.toUpperCase()));

// 3. All fruits
show("3. Fruits", products.filter((p) => p.category === "fruit"));

// 4. Out of stock
show("4. Out of stock", products.filter((p) => p.stock === 0));

// 5. Product with id 5
show("5. Product with id 5", products.find((p) => p.id === 5));

// 6. Index of Beans
show("6. Index of Beans", products.findIndex((p) => p.name === "Beans"));

// 7. Any price over 1,400 RWF?
show("7. Any price over 1,400 RWF?", products.some((p) => p.price > 1400));

// 8. All ratings above 3.5?
show("8. All rated above 3.5?", products.every((p) => p.rating > 3.5));

// 9. Total stock
show("9. Total stock", products.reduce((sum, p) => sum + p.stock, 0));

// 10. Total stock value
show("10. Total stock value (RWF)", products.reduce((sum, p) => sum + p.price * p.stock, 0));

// 11. Average rating, 2 decimals
const average = products.reduce((sum, p) => sum + p.rating, 0) / products.length;
show("11. Average rating", Number(average.toFixed(2)));

// 12. Cheapest first, without mutating
show("12. Sorted by price", products.toSorted((a, b) => a.price - b.price).map((p) => `${p.name}: ${p.price}`));

// 13. Count per category
const counts = products.reduce((acc, p) => {
  acc[p.category] = (acc[p.category] ?? 0) + 1;
  return acc;
}, {});
show("13. Count per category", counts);
// Object.groupBy needs a recent browser or Node 21+
if (Object.groupBy) {
  show("13b. Grouped with Object.groupBy", Object.groupBy(products, (p) => p.category));
}

// 14. In-stock vegetables, A to Z
show("14. In-stock vegetables", products
  .filter((p) => p.category === "vegetable" && p.stock > 0)
  .map((p) => p.name)
  .toSorted((a, b) => a.localeCompare(b))
  .join(", "));

// 15. 10% discount, original unchanged
const discounted = products.map((p) => ({ ...p, price: Math.round(p.price * 0.9) }));
show("15. Discounted prices", discounted.map((p) => `${p.name}: ${p.price}`));
show("15. Original first price (unchanged)", products[0].price);

// Challenge: case-insensitive search
const searchProducts = (query) =>
  products.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));

console.log('Challenge: searchProducts("an")', searchProducts("an"));

if (typeof document !== "undefined") {
  const input = document.querySelector("#search");
  const results = document.querySelector("#results");
  const render = () => {
    const names = searchProducts(input.value).map((p) => `${p.name} (${p.price} RWF)`);
    results.textContent = names.join(", ") || "No product matches. Try another name.";
  };
  input.addEventListener("input", render);
  render();
}
