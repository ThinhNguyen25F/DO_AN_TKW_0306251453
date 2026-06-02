let carts = document.querySelectorAll(".cart-button");
let cartList = document.getElementById("cart-list");
let emptyCart = document.getElementById("empty-cart");
let buys = document.querySelectorAll(".buy-button");
for (let i = 0; i < buys.length; i++) {
    buys[i].onclick = function () {
        alert("Cảm ơn quý khách đã mua hàng!");
    }
}
for (let i = 0; i < carts.length; i++) {
    carts[i].onclick = function () {
        alert("Đã thêm sản phẩm vào giỏ hàng!");
        let product = carts[i].closest(".product-card");
        let name = product.querySelector(".product-tittle").innerText;
        let price = product.querySelector(".product-price").innerText;
        emptyCart.style.display = "none";
        let li = document.createElement("li");
        li.innerHTML =name + "<br>" +price + "<br>" +"<button class='xoa-button'>Xóa</button>";
        cartList.appendChild(li);
        let xoa = li.querySelector(".xoa-button");
        xoa.onclick = function () {
            li.remove();
            if (cartList.getElementsByTagName("li").length == 0) {
                emptyCart.style.display = "block";
            }
        }
    }
}
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    if (username == "admin" && password == "123456") {
        location.href = "admin.html";
    }
    else {
        alert("Sai tài khoản hoặc mật khẩu!");
    }
}


let stt = 1;
function addProduct() {
    let name = document.getElementById("productName").value;
    let price = document.getElementById("productPrice").value;
    if (name == "" || price == "") {
        alert("Vui lòng nhập đầy đủ");
        return;
    }
    let table = document.getElementById("productTable");
    let row = table.insertRow();
    row.innerHTML = `
        <td>${stt}</td>
        <td>${name}</td>
        <td>${price} VNĐ</td>
        <td class="status">Đang chạy</td>
        <td>
            <button class="delete-btn" onclick="deleteProduct(this)"> Xóa </button>
        </td>
    `;
    stt++;
    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
}
function deleteProduct(button) {
    button.parentElement.parentElement.remove();
}


