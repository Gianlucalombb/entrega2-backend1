const socket = io();

const productForm = document.getElementById("productForm");
const productList = document.getElementById("productList");
const deleteBtn = document.getElementById("deleteBtn");
const deleteIdInput = document.getElementById("deleteId");

productForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(productForm);

    const product = {
        title: formData.get("title"),
        description: formData.get("description"),
        code: formData.get("code"),
        price: Number(formData.get("price")),
        status: true,
        stock: Number(formData.get("stock")),
        category: formData.get("category"),
        thumbnails: []
    };

    socket.emit("addProduct", product);
    productForm.reset();
});

deleteBtn.addEventListener("click", () => {
    const pid = deleteIdInput.value;
    if (pid) {
        socket.emit("deleteProduct", pid);
        deleteIdInput.value = "";
    }
});

socket.on("updateProducts", (products) => {
    productList.innerHTML = "";

    products.forEach((product) => {
        const li = document.createElement("li");
        li.textContent = `ID: ${product.id} - ${product.title} - $${product.price}`;
        productList.appendChild(li);
    });
});