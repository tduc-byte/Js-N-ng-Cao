function sum(a, b) {
    // validate
    if (typeof a !== 'number' || typeof b !== 'number') {
        throw new error("Lỗi: a hoặc b phải là số")
    }
    //logic
    const result = a + b;
    // return
    return result;
}
console.log(`function name: ${sum(10, 20)}`);
// function expression
const sum2 = function (a, b) {
    return a + b;
};
console.log(`function expression: ${sum2(10, 20)}`);

// arrow function
const sum3 = (a, b) => a + b;
console.log(`arrow function: ${sum3(10, 20)}`);

/*

Bài 1 – Tính tổng tiền hàng
    •	Viết hàm calculateTotal dưới dạng arrow function.
    •	Hàm nhận vào một object có 2 thuộc tính: price (giá sản phẩm) và quantity (số lượng).
    •	Trả về tổng tiền = price * quantity.
 */

const item = {
    price: 10000,
    quantity: 5,
};

const item2 = {
    price: 20000,
    quantity: 10,
};

const calculateTotal = (product) => {
    if (!product || typeof product.price !== 'number' || typeof product.quantity !== 'number') {
        throw new error("Lỗi: price và quantity phải là số");
    }

    const total = product.price * product.quantity;
    return total;

};
console.log(`Tổng tiền 1: ${calculateTotal(item)}`);
console.log(`Tổng tiền 2: ${calculateTotal(item2)}`);


/*
/*

Bài 2 – Tính giá sau khuyến mãi (Arrow Function + Object)
    •	Viết hàm applyDiscount dưới dạng arrow function.
    •	Hàm nhận vào một object gồm: price (giá gốc), discountPercent (phần trăm giảm giá).
    •	Trả về giá sau khuyến mãi = price – (price * discountPercent / 100).
    •	Lưu ý: Xử lý khi discountPercent lớn hơn 100 hoặc nhỏ hơn 0.

*/

const product1 = {
    price: 500000,
    discountPercent: 20,
};

const product2 = {
    price: 1000000,
    discountPercent: 50,
};

const applyDiscount = (product) => {
    if (!product || typeof product.price !== 'number' || typeof product.discountPercent !== 'number') {
        throw new Error("Lỗi: price và discountPercent phải là số");
    }

    if (product.discountPercent < 0 || product.discountPercent > 100) {
        throw new Error("Lỗi: discountPercent phải trong khoảng 0–100");
    }

    const discountedPrice = product.price - (product.price * product.discountPercent / 100);
    return discountedPrice;
};

console.log(`Giá sau KM (product1): ${applyDiscount(product1)}`);
console.log(`Giá sau KM (product2): ${applyDiscount(product2)}`);

/*
Bài 3 – Tính phí vận chuyển
    •	Viết hàm calculateShipping dưới dạng arrow function.
    •	Hàm nhận vào một object gồm: totalPrice(tổng tiền đơn hàng sau giảm giá) và location(địa chỉ giao hàng).
    •	Quy tắc tính phí:
    •	Nếu totalPrice ≥ 500,000 → phí = 0.
    •	Nếu totalPrice < 500,000 thì:
    •	location = "noi-thanh" → phí = 30,000.
    •	location = "ngoai-thanh" → phí = 50,000.
    •	Lưu ý: Trường hợp nhập sai location thì phải báo lỗi hoặc trả về thông báo hợp lệ.
 */

const order2 = {
    totalPrice: 500000,
    location: "noi-thanh",
};

const order3 = {
    totalPrice: 200000,
    location: "ngoai-thanh",
};

const calculateShipping = (order) => {
    if (!order || typeof order.totalPrice !== 'number' || typeof order.location !== 'string') {
        throw new Error("Lỗi: totalPrice phải là số và location phải là chuỗi");
    }

    if (order.totalPrice >= 500000) {
        return 0;  
    } else {
        if (order.location === "noi-thanh") {
            return 30000;
        } else if (order.location === "ngoai-thanh") {
            return 50000;
        } else {
            throw new Error("Lỗi: location phải là 'noi-thanh' hoặc 'ngoai-thanh'");
        }
    }
};

console.log(`Phí ship (order2): ${calculateShipping(order2)}`);
console.log(`Phí ship (order3): ${calculateShipping(order3)}`); 
