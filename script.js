
let products = JSON.parse(
  localStorage.getItem("inventoryProducts") || "[]"
);

const form = document.getElementById("productForm");
const productList = document.getElementById("productList");
const search = document.getElementById("search");

function saveProducts() {
  localStorage.setItem(
    "inventoryProducts",
    JSON.stringify(products)
  );
}

function displayProducts() {
  const keyword = search.value.toLowerCase();

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(keyword) ||
    product.category.toLowerCase().includes(keyword)
  );

  productList.innerHTML = "";

  document.getElementById("emptyMessage").style.display =
    filtered.length ? "none" : "block";

  filtered.forEach(product => {
    const row = document.createElement("tr");

    const cells = [
      product.name,
      product.category,
      "₹" + product.price.toFixed(2),
      product.quantity,
      product.quantity <= 5 ? "Low Stock" : "Available"
    ];

    cells.forEach((value, index) => {
      const cell = document.createElement("td");
      cell.textContent = value;

      if (index === 4) {
        cell.className = "status " +
          (product.quantity <= 5 ? "low" : "available");
      }

      row.appendChild(cell);
    });

    const actions = document.createElement("td");

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit-btn";
    editButton.onclick = () => editProduct(product.id);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.onclick = () => deleteProduct(product.id);

    actions.append(editButton, deleteButton);
    row.appendChild(actions);
    productList.appendChild(row);
  });

  document.getElementById("totalProducts").textContent =
    products.length;

  document.getElementById("totalStock").textContent =
    products.reduce((sum, p) => sum + p.quantity, 0);

  document.getElementById("lowStock").textContent =
    products.filter(p => p.quantity <= 5).length;
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const id = document.getElementById("editId").value;
  const name = document.getElementById("productName").value.trim();
  const category = document.getElementById("category").value.trim();
  const price = Number(document.getElementById("price").value);
  const quantity = Number(document.getElementById("quantity").value);

  if (!name || !category || price <= 0 ||
      !Number.isFinite(price) || !Number.isInteger(quantity) ||
      quantity < 0) {
    alert("Please enter valid product details.");
    return;
  }

  if (id) {
    const product = products.find(p => p.id === Number(id));

    if (product) {
      Object.assign(product, { name, category, price, quantity });
    }
  } else {
    products.push({
      id: Date.now(),
      name,
      category,
      price,
      quantity
    });
  }

  saveProducts();
  form.reset();
  document.getElementById("editId").value = "";
  document.getElementById("formTitle").textContent = "Add New Product";
  document.getElementById("submitBtn").textContent = "Add Product";

  displayProducts();
});

function editProduct(id) {
  const product = products.find(p => p.id === id);

  if (!product) return;

  document.getElementById("editId").value = product.id;
  document.getElementById("productName").value = product.name;
  document.getElementById("category").value = product.category;
  document.getElementById("price").value = product.price;
  document.getElementById("quantity").value = product.quantity;

  document.getElementById("formTitle").textContent = "Edit Product";
  document.getElementById("submitBtn").textContent = "Update Product";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) {
    return;
  }

  products = products.filter(p => p.id !== id);
  saveProducts();
  displayProducts();
}

search.addEventListener("input", displayProducts);

displayProducts();
