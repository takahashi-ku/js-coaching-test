const products = [
  { name: "りんご", price: 150, stock: 10 },
  { name: "バナナ", price: 80, stock: 0 },
  { name: "みかん", price: 100, stock: 25 },
  { name: "ぶどう", price: 400, stock: 5 },
  { name: "メロン", price: 1200, stock: 0 },
];

// 1. 在庫がある商品だけ抽出
const inStockProducts = products.filter((product) => product.stock > 0);

// 2. 商品名だけの配列を作る
const productNames = inStockProducts.map((product) => product.name);

// 3. 在庫の合計金額を計算する
const totalValue = inStockProducts.reduce((total, product) => {
  return total + product.price * product.stock;
}, 0);

console.log("在庫あり商品:", inStockProducts);
console.log("商品名一覧:", productNames);
console.log("在庫の合計金額:", totalValue);