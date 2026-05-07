import {products} from "./data.js";
import {addcart} from "./cart.js";

let html = "";

products.forEach(
    (product) =>
    (html += `
       <div class="product-container">
            <img src="${product.image}" alt="${product.productName}" class="image" />
            <p class="productName">${product.productName}</p>
            <p class="product-price">${product.currency} ${product.price} </p>
            <p class="product-availability">${product.isAvailable ? "Available" : "Not Available"}</p>
            <button class="add-to-cart">Add to Cart</button>
       </div> `),
); 

document.getElementById("product-parent").innerHTML = html;
document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", addcart);
});

