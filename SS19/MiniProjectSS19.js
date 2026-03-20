let productList = [
    {id: 1, name: "Tai nghe Bluetooth TWS" , description: "Chống ồn nhẹ, pin 20h, kết nối ổn định", price: 320000, image: "https://picsum.photos/seed/mp19-tws/1200/800"},
    {id: 2, name: "Bàn phím cơ 87 phím" , description: "Switch blue, led trắng, gõ sướng tay", price: 790000, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=60"},
    {id: 3, name: "Chuột không dây công thái học" , description: "Thiết kế ergonomic, sạc USB-C", price: 450000, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=60"},
    {id: 4, name: "USB 64GB" , description: "Nhỏ gọn, tốc độ đọc/ghi ổn định", price: 120000, image: "https://picsum.photos/seed/mp19-usb/1200/800"},
    {id: 5, name: "Đế tản nhiệt laptop" , description: "2 quạt gió, đỡ mỏi cổ tay", price: 210000, image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=1200&q=60"},
    {id: 6, name: "Cáp sạc Type-C 1m" , description: "Bọc dù, hỗ trợ sạc nhanh", price: 80000, image: "https://picsum.photos/seed/mp19-cable/1200/800"}
];

let cartList = [];

localStorage.setItem("products", JSON.stringify(productList));
localStorage.setItem("carts", JSON.stringify(cartList));


// render products
function renderProducts() {
    let productGrid = document.getElementById("products-grid");
    let productCount = document.getElementById("product-count-badge");

    productCount.innerText = `${productList.length} sản phẩm`;

    let html = "";

    for (let i = 0; i < productList.length; i++) {
        html += `
            <article class="card">
              <div class="card-img">
                <img
                  src=${productList[i].image}
                  alt="${productList[i].name}"
                  loading="lazy"
                />
              </div>
              <div class="card-body">
                <h3 class="card-title">${productList[i].name}</h3>
                <p class="card-desc">${productList[i].description}</p>
                <div class="card-footer">
                  <div class="price">${productList[i].price.toLocaleString()} VNĐ</div>
                  <button class="btn btn-primary" onclick="addToCart(${i})">Thêm vào giỏ</button>
                </div>
              </div>
            </article>
        `;
    }

    productGrid.innerHTML = html;
}
renderProducts();


// add to cart
function addToCart(index) {
    let product = productList[index];

    let existingItem = cartList.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartList.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    localStorage.setItem("carts", JSON.stringify(cartList));
    renderCart();
}


// render cart
function renderCart() {
    let cartBody = document.getElementById("cart-tbody");
    let lineBadge = document.getElementById("cart-lines-badge");
    let qtyBadge = document.getElementById("cart-qty-badge");

    let statLines = document.getElementById("stat-lines");
    let statQty = document.getElementById("stat-qty");
    let statTotal = document.getElementById("stat-total");

    lineBadge.innerText = `${cartList.length} dòng`;
    statLines.innerText = cartList.length;

    // total quantity
    let totalQuantity = cartList.reduce((sum, item) => sum + item.quantity, 0);
    statQty.innerText = totalQuantity;
    qtyBadge.innerText = `${totalQuantity} món`;

    // total price
    let totalPrice = cartList.reduce((sum, item) => sum + item.price * item.quantity, 0);
    statTotal.innerText = totalPrice.toLocaleString();

    let html = "";

    for (let i = 0; i < cartList.length; i++) {
        html += `
        <tr>
            <td>${cartList[i].name}</td>
            <td class="right">${cartList[i].price.toLocaleString()} VNĐ</td>
            <td class="center">
                <button onclick="decreaseQty(${i})">-</button>
                ${cartList[i].quantity}
                <button onclick="increaseQty(${i})">+</button>
            </td>
            <td class="right">${(cartList[i].price * cartList[i].quantity).toLocaleString()} VNĐ</td>
            <td class="center">
                <button onclick="deleteItem(${i})">Xóa</button>
            </td>
        </tr>
        `;
    }

    cartBody.innerHTML = html;
}
renderCart();


// delete one item
function deleteItem(index) {
    let confirmDelete = confirm(`Bạn có muốn xóa "${cartList[index].name}" không?`);

    if (confirmDelete) {
        cartList.splice(index, 1);
        localStorage.setItem("carts", JSON.stringify(cartList));
        renderCart();
    }
}


// delete all
function clearCart() {
    let confirmDelete = confirm("Bạn có muốn xóa toàn bộ giỏ hàng không?");

    if (confirmDelete) {
        cartList = [];
        localStorage.setItem("carts", JSON.stringify(cartList));
        renderCart();
    }
}


// increase quantity
function increaseQty(index) {
    cartList[index].quantity++;
    localStorage.setItem("carts", JSON.stringify(cartList));
    renderCart();
}


// decrease quantity
function decreaseQty(index) {
    if (cartList[index].quantity > 1) {
        cartList[index].quantity--;
    } else {
        cartList.splice(index, 1);
    }

    localStorage.setItem("carts", JSON.stringify(cartList));
    renderCart();
}