// After (constをletに変えるだけ)
let products = [
  { name: "りんご", price: 150, stock: 10 },
  { name: "バナナ", price: 80, stock: 0 },
  { name: "みかん", price: 100, stock: 25 },
  { name: "ぶどう", price: 400, stock: 5 },
  { name: "メロン", price: 1200, stock: 0 },
];

// 商品リストを画面に描画する関数
const renderProducts = (list) => {
  const listEl = document.getElementById("product-list");
  listEl.innerHTML = "";
  list.forEach((product) => {
    const li = document.createElement("li");
    li.textContent = `${product.name}(在庫:${product.stock}個 / 単価:${product.price}円)`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "削除";
    deleteBtn.addEventListener("click", () => {
      products = products.filter((p) => p.name !== product.name);
      renderProducts(products);
    });
    li.appendChild(deleteBtn);

    listEl.appendChild(li);
  });
};

// ボタンのイベント設定
document.getElementById("btn-all").addEventListener("click", () => {
  renderProducts(products);
});

document.getElementById("btn-in-stock").addEventListener("click", () => {
  const inStockProducts = products.filter((product) => product.stock > 0);
  renderProducts(inStockProducts);
});

document.getElementById("btn-out-of-stock").addEventListener("click", () => {
  const outOfStockProducts = products.filter((product) => product.stock === 0);
  renderProducts(outOfStockProducts);
});

document.getElementById("btn-add").addEventListener("click", () => {
  const name = document.getElementById("input-name").value;
  const price = Number(document.getElementById("input-price").value);
  const stock = Number(document.getElementById("input-stock").value);

  products.push({ name, price, stock });

  renderProducts(products);

  document.getElementById("input-name").value = "";
  document.getElementById("input-price").value = "";
  document.getElementById("input-stock").value = "";
});

// 初期表示(ページを開いた時点で全件表示)
renderProducts(products);