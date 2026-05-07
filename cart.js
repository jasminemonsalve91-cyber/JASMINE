let cart = [];
export const addcart = (event) => {
    const productElement = event.target.closest(".product-container");
    const name = productElement.querySelector(".productName").textContent;
    const price = parseFloat(productElement.querySelector(".product-price")
    .textContent.replace(/[^\d.]/g, ""));

    const item = cart.find(p => p.name === name);
    if(item){
        item.quantity++;
    }else{
        cart.push({name, price, quantity: 1});
    }

    renderCart();
};

const renderCart = () => {
    const cartItemsDiv = document.getElementById("cart-items");
    cartItemsDiv.innerHTML = "";

    let total = 0;
    let quantity = 0;

    cart.forEach(item => {
        const subtotal = item.price *  item.quantity;
        total += subtotal;
        quantity += item.quantity;

        cartItemsDiv.innerHTML += `
            <div>
                ${item.name} - P${item.price} (${item.quantity}) = P${subtotal.toFixed(2)}
            </div>
        `;
    });

    document.querySelector(".cart-quantity").textContent = `Cart: ${quantity}`;
    document.getElementById("cart-total").textContent = total.toFixed(2);
}

