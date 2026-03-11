const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

menuToggle.addEventListener('click', () => {
    menu.classList.toggle('active');
});


// Filtrado de productos en tiempo real
const searchBar = document.getElementById("searchBar");
const productList = document.getElementById("productList");
const products = productList.getElementsByTagName("li");

    searchBar.addEventListener("keyup", function() {
    const filter = searchBar.value.toLowerCase();
    for (let i = 0; i < products.length; i++) {
        let item = products[i];
        if (item.textContent.toLowerCase().includes(filter)) {
        item.style.display = "";
        } else {
        item.style.display = "none";
        }
    }
    });

// Ejemplo de interacción con botones
document.getElementById("wishlistBtn").addEventListener("click", () => {
    let count = document.getElementById("wishlistCount");
    count.textContent = parseInt(count.textContent) + 1;
});

document.getElementById("cartBtn").addEventListener("click", () => {
    let count = document.getElementById("cartCount");
    count.textContent = parseInt(count.textContent) + 1;
});

document.getElementById("profileBtn").addEventListener("click", () => {
    alert("Ir al perfil del usuario");
});

