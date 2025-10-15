// function display(name) {
//     console.log(`Xin chào ${name}`);
// }
// function showName(name, callback) {
//     callback(name);
// }
// showName("Đạt", display);

// /**
//  * 	1.	Viết hàm calculate(a, b, callback):
//     Nhận vào 2 số a, b.
//     Nhận vào một callback để quyết định phép tính (cộng, trừ, nhân, chia).
//     Trả về kết quả phép tính.
//     2.	Thử gọi với 2 số: 10 và 5.
//     •	Callback cộng → ra 15
//     •	Callback trừ → ra 5
//     •	Callback nhân → ra 50
//     •	Callback chia → ra 2
//  */

//     function calculate(a, b, callback){
//         return callback(a, b);
//     }
//     function cong(a, b,){
//         return a + b;
//     }
//     function tru(a, b){
//         return a - b;
//     }
//     function nhan(a, b){
//         return a * b;
//     }
//     function chia(a, b){
//         return a / b;
//     }
    
//     console.log("Cộng:", calculate(10, 5, cong));
//     console.log("Trừ:", calculate(10, 5, tru));
//     console.log("Nhân:", calculate(10, 5, nhan));
//     console.log("Chia:", calculate(10, 5, chia));

//     console.log(1);
//     console.log(2);
//     console.log(3);
   
//     console.log(1);
//     console.log(2);
//     console.log(3); 

    function getDta(callback){
        console.log("Đang tải dữ liệu...");
        setTimeout(function () {
            let data = "Danh sách sinh viên";
            callback(data);
        }, 2000);
    }
    function showData(result) {
        console.log("Dữ liệu nhận được:", result);  
    }
    getData(showData);    
