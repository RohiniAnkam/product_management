const apiUrl = "https://fakestoreapi.com/products";

const form = document.getElementById("ProductForm");
const productIdInput = document.getElementById("productid");
const titleInput = document.getElementById("title");
const priceInput = document.getElementById("price");
const categoryInput = document.getElementById("category");
const descriptionInput = document.getElementById("description");
const imageInput = document.getElementById("image");

const loading = document.getElementById("loading");
const error = document.getElementById("error");
const searchInput = document.getElementById("search");

const container = document.querySelector(".container");


let products=[];

async function fetchProducts()
{
    loading.style.display = "block";
    error.style.display = "none";

    try{
        const res = await fetch(apiUrl);
  products = await res.json();
  displayProducts(products);
    }
    catch(err)
    {
      error.style.display = "none";  
    }
    finally{
       loading.style.display = "none";  
    }
}

function displayProducts(items) {
  document.querySelectorAll(".product-card").forEach(e => e.remove());

  items.forEach(product => {
    const div = document.createElement("div");
    div.className = "card mb-3 product-card p-3";

    div.innerHTML = `
      <img src="${product.image}" 
           alt="${product.title}" 
           class="img-fluid mb-2" 
           style="height:150px; object-fit:contain;">
      <h5>${product.title}</h5>
      <p>₹ ${product.price}</p>
      <p>${product.category}</p>
      <button class="btn btn-warning btn-sm me-2" onclick="editProduct(${product.id})">Edit</button>
      <button class="btn btn-danger btn-sm" onclick="deleteProduct(${product.id})">Delete</button>
    `;

    container.appendChild(div);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const productData = {
  title: titleInput.value,
  price: Number(priceInput.value), 
  category: categoryInput.value,
  description: descriptionInput.value,
  image: imageInput.value
};


  try {
    if (productIdInput.value) {
      // Update
      await fetch(`${apiUrl}/${productIdInput.value}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData)
      });
    } else {
      // Add
      await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData)
      });
    }

    form.reset();
    productIdInput.value = "";
    fetchProducts();
  } catch (err) {
    alert("Something went wrong");
  }
});

//  Edit Product
function editProduct(id) {
  const product = products.find(p => p.id === id);

  productIdInput.value = product.id;
  titleInput.value = product.title;
  priceInput.value = product.price;
  categoryInput.value = product.category;
  descriptionInput.value = product.description;
  imageInput.value = product.image;
}

//  Delete Product
async function deleteProduct(id) {
  if (!confirm("Are you sure?")) return;

  try {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    fetchProducts();
  } catch {
    alert("Delete failed");
  }
}


searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(value)
  );
  displayProducts(filtered);
});


fetchProducts();

