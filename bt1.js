let products = [
    {
        id: 1,
        name: "mèn mén",
        price: 20000,
        quantity: 20,
        category: "món ăn dân tộc Mông"
    },
    {
        id: 2,
        name: "mứt",
        price: 80000,
        quantity: 21,
        category: "món ăn dân tộc Kinh"
    },
    {
        id: 3,
        name: "cơm lam",
        price: 40000,
        quantity: 15,
        category: "món ăn dân tộc Mông"
    },
    {
        id: 4,
        name: "bánh đậu xanh",
        price: 60000,
        quantity: 30,
        category: "món ăn dân tộc Kinh"
    }
];

let cart = [];

function showProductsByCategory() {
    let categoryInput = prompt("Nhập tên danh mục:");
    let filtered = products.filter(p => 
        p.category.toLowerCase() === categoryInput.toLowerCase()
    );

    if (filtered.length === 0) {
        console.log("Không có sản phẩm trong danh mục này.");
    } else {
        console.table(filtered);
    }
}

function buyProduct() {
    let id = +prompt("Nhập ID sản phẩm muốn mua:");
    let product = products.find(p => p.id === id);

    if (!product) {
        console.log("Sản phẩm không có trong cửa hàng.");
        return;
    }

    let qty = +prompt("Nhập số lượng muốn mua:");

    if (product.quantity === 0 || product.quantity < qty) {
        console.log("Số lượng không đủ hoặc đã hết hàng.");
        return;
    }

    product.quantity -= qty;

    let cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity += qty;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: qty
        });
    }

    console.log("Mua thành công!");
}

function sortAscending() {
    products.sort((a, b) => a.price - b.price);
    console.table(products);
}

function sortDescending() {
    products.sort((a, b) => b.price - a.price);
    console.table(products);
}

function calculateTotal() {
    let total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    console.log("Tổng tiền thanh toán:", total + " VND");
}

function showMenu() {
    let choice;
    do {
        choice = prompt(`
1. Hiển thị sản phẩm theo danh mục
2. Mua sản phẩm
3. Sắp xếp giá tăng dần
4. Sắp xếp giá giảm dần
5. Tính tiền giỏ hàng
6. Thoát
        `);

        switch (choice) {
            case "1":
                showProductsByCategory();
                break;
            case "2":
                buyProduct();
                break;
            case "3":
                sortAscending();
                break;
            case "4":
                sortDescending();
                break;
            case "5":
                calculateTotal();
                break;
            case "6":
                console.log("Thoát chương trình.");
                break;
            default:
                console.log("Lựa chọn không hợp lệ.");
        }
    } while (choice !== "6");
}

showMenu();