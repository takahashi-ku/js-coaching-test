const products = [
  { name: "りんご", price: 150, stock: 10 },
  { name: "バナナ", price: 80, stock: 0 },
  { name: "みかん", price: 100, stock: 25 },
  { name: "ぶどう", price: 400, stock: 5 },
  { name: "メロン", price: 1200, stock: 0 },
];

const inStockProducts = products.filter((product) => product.stock > 0);
const productNames = inStockProducts.map((product) => product.name);
const totalValue = inStockProducts.reduce((total, product) => {
  return total + product.price * product.stock;
}, 0);

console.log("在庫あり商品:", inStockProducts);
console.log("商品名一覧:", productNames);
console.log("在庫の合計金額:", totalValue);

// ここから画面表示用の処理
const listEl = document.getElementById("in-stock-list");
inStockProducts.forEach((product) => {
  const li = document.createElement("li");
  li.textContent = `${product.name}(在庫:${product.stock}個 / 単価:${product.price}円)`;
  listEl.appendChild(li);
});

document.getElementById("product-names").textContent = productNames.join("、");
document.getElementById("total-value").textContent = `${totalValue}円`;