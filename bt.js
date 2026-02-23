while (true) {
    const choice = +prompt(`
         === MENU BÀI TẬP === 
        0. Thoát chương trình
        1. Kiểm tra mảng có rỗng hay không
        2. Lọc phần tử lớn hơn 10 trong mảng
        3. Kiểm tra số chính phương
        4. Tìm giá trị tuyệt đối
        5. In các số > 50 trong mảng
        6. Đếm số lần xuất hiện phần tử
        7. Chuyển chuỗi thành mảng (split)
        8. Kiểm tra chuỗi có phải số nguyên dương
        9. Kiểm tra mảng có phải toàn số nguyên tố
        10. Tạo mảng ngẫu nhiên 5 phần tử
        11. Kiểm tra số chính phương (phiên bản 2)
        12. Đảo ngược mảng
        13. Tính tổng các phần tử trong mảng
        14. Kiểm tra tên có chứa chữ 'a'
        15. In tên ngày trong tuần từ số (1-7)
        16. Kiểm tra mảng có phần tử là chuỗi
        17. Tính tích các phần tử trong mảng
        18. Tính trung bình cộng
        19. Kiểm tra chuỗi có chứa chữ số không
        20. Kiểm tra một số có phải số nguyên tố
        21. Tạo mảng mới gồm các số > 50 từ mảng gốc
`);

    switch (choice) {

    // 0. Thoát chương trình. 
        case 0:
            alert("Đã thoát chương trình.");
            break;

    // 1. Viết một chương trình kiểm tra nếu mảng có chứa phần tử rỗng.
        case 1:
            const array1 = prompt("Nhập gì đó cho bảng này (hoặc không): ");
            if (array1.length === 0) {
                alert("Đây là mảng rỗng");
            } else {
                alert("Đây không phải mảng rỗng");
            }
            break;

    // 2. Sử dụng Array.filter() để lọc ra các phần tử nhỏ hơn 10 trong mảng.
        case 2:
            const array2 = [1, 5, 8, 12, 15];
            const filteredArray = array2.filter(num => num > 10);
            alert(`Các số lớn hơn 10 trong mảng [${array2}] là: ${filteredArray}`);
            break;

    // 3. Viết một chương trình yêu cầu người dùng nhập vào một số và kiểm tra nếu số đó là số chính phương.
         case 3:
            const array3 = +prompt("Nhập số bất kỳ để kiểm tra số chính phương: ");
            const sqrt = Math.sqrt(array3);
            if (Number.isInteger(sqrt)){
                alert(`${array3} là số chính phương`);
            }else{
                alert(`${array3} không phải số chính phương`);
            }
            break;

    // 4. Viết chương trình tìm giá trị tuyệt đối của một số nhập vào từ người dùng.
        case 4:
            const array4= +prompt("Nhập số bất kỳ để tìm số tuyệt đối: ");
            alert(`Giá trị tuyệt đối của ${array4} là ${Math.abs(array4)}`);
            break;

    // 5. Viết một chương trình sử dụng while loop để in các số trong mảng lớn hơn 50.
        case 5:
            const array5 = [10, 25, 45, 60, 78, 33, 55, 92, 15, 100, 42, 67];
            alert("Các số lớn hơn 50 trong mảng: ");
            let i = 0;
            while (i < array5.length){
                if (array5 [i] > 50){
                    alert(array5[i]);
                }
                i++;
            }
            break;

    // 6. Viết một chương trình đếm số lần xuất hiện của một phần tử trong mảng.
        case 6:
            const array6 = prompt("Nhập một dãy số cách nhau bằng space: ");
            const numbers6 = array6.split(" ").map(Number);
            const elementToCount = +prompt("Nhập phần tử muốn đếm: ");
            const count = numbers6.reduce((acc, number) => number === elementToCount ? acc + 1 : acc,0);
            alert(`${elementToCount} xuất hiện ${count} lần trong mảng`);
            break;

    // 7. Viết chương trình chuyển đổi chuỗi thành mảng bằng cách sử dụng split().
        case 7:
            const array7 = prompt("Nhập một chuỗi để chuyển đổi thành mảng: ");
            const array7Converted = array7.split(" ");
            alert(`Chuỗi sau khi chuyển thành mảng: ${array7Converted}`);
            break;

    // 8. Viết một chương trình kiểm tra chuỗi có phải là số nguyên dương không.
        case 8:
            const array8 = prompt("Nhập một chuỗi để kiểm tra có phải là số nguyên dương không: ");
            const number8 = Number(array8);
            if (Number.isInteger(number8) && number8 > 0){
                alert(`${array8} là số nguyên dương`);
            } else {
                alert(`${array8} không phải số nguyên dương`);
            }
            break;

    // 9. Viết một hàm kiểm tra mảng có phải là mảng số nguyên tố không.
        case 9:
            const array9 = prompt("Nhập một dãy số để kiểm tra có phải mảng số nguyên tố không (cách nhau bởi dấu space): ");
            const numnbers9 = array9.split(" ").map(Number);
            const isPrime = (num) => {
                if (num <= 1) 
                    return false;
                for (let i = 2; i <= Math.sqrt(num); i++){
                    if (num % i === 0){
                        return false;
                    }
                }
                return true;
            }
            const allPrime = numnbers9.every(isPrime);
            if (allPrime){
                alert("Tất cả các phần tử trong mảng đều là số nguyên tố");
            } else {
                alert("Có ít nhất một phần tử trong mảng không phải là số nguyên tố");
            }
            break;  

    // 10. Sử dụng Math.random() để tạo một mảng gồm 5 phần tử ngẫu nhiên.
        case 10:
            const array10 = [];
            for (let i = 0; i < 5; i++) {
                array10.push(Math.floor(Math.random() * 100));
            }
            alert(`Mảng ngẫu nhiên gồm 5 phần tử: ${array10}`);
            break;

    // 11. Viết một chương trình yêu cầu người dùng nhập vào một số và kiểm tra nếu nó là số chính phương.
        case 11:
            const array11 = +prompt("Nhập số bât kỳ để kiểm tra số chính phương: ");
            const sqrt11 = Math.sqrt(array11);
            if (Number.isInteger(sqrt11)){
                alert(`${array11} là số chính phương`);
            } else {
                alert(`${array11} không phải số chính phương`);
            }
            break;

    // 12. Viết một chương trình đảo ngược mảng sử dụng phương thức reverse().
        case 12:
            const array12 = [1, 2, 3, 4, 5];
            const reversedArray = array12.reverse();
            alert(`Mảng đảo ngược của [${array12}] là: ${reversedArray}`);
            break;

    // 13. Viết chương trình tính tổng tất cả các số trong mảng đã nhập.
        case 13:
            const array13 = prompt("Nhập một dãy số cách nhau bằng dấu space: ");
            const numbers = array13.split(" ").map(Number);
            const sum = numbers.reduce((acc, number) => acc + number, 0);
            alert(`Tổng các phần tử trong mảng là: ${sum}`);
            break;

    // 14. Viết một chương trình yêu cầu người dùng nhập tên và kiểm tra nếu tên có chứa chữ cái "a" không.
        case 14:
            const array14 = prompt("Nhập tên của bạn: ");
            if (array14.toLowerCase().includes("a")){
                alert("Tên của bạn có chứa ký tự 'a'");
            } else {
                alert("Tên của bạn không chứa ký tự 'a'");
            }
            break;

    // 15. Viết một chương trình yêu cầu người dùng nhập vào số ngày trong tuần và in ra tên ngày tương ứng.
        case 15:
            const array15 = +prompt("Nhập số ngày trong tuần (1 - 7): ");
            const daysOfWeek = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ nhật"];
            if (array15 >= 1 && array15 <= 7){
                alert(`Ngày tương ứng với số ${array15} là: ${daysOfWeek[array15 - 1]}`);
            }
            break;

    // 16. Viết một chương trình kiểm tra mảng có phần tử là chuỗi hay không.
        case 16:
            const array16 = prompt("Nhập một dãy số hoặc chuỗi cách nhau bằng dấu space: ");
            const elements16 = array16.split(" ");
            const hasString = elements16.some(element => isNaN(element));
            if (hasString){
                alert("Mảng có chứa phần tử là chuỗi");
            } else{
            alert("Mảng không chứa phần tử là chuỗi");
           }

    // 17. Viết một chương trình tính tích của tất cả các phần tử trong mảng.
        case 17:
            const araray17 = prompt("Nhập một dãy số cách nhau bằng dấu space: ");
            const numbers17 = araray17.split(" ").map(Number);
            const product = numbers17.reduce((acc, number) => acc * number, 1);
            alert(`Tích của tất cả các phần tử trong mảng là: ${product}`);
            break;

    // 18. Viết một chương trình tính trung bình cộng của các phần tử trong mảng.
        case 18:
            const array18 = prompt("Nhập dãy số cách nhau bằng dấu space: ");
            const numbbers18 = array18.split(" ").map(Number);
            const average = numbbers18.reduce((acc, number) => acc + number, 0) / numbbers18.length;
            alert(`Trung bình cộng của các phần tử trong mảng là: ${average}`);
            break;

    // 19. Viết một chương trình yêu cầu người dùng nhập vào một chuỗi và kiểm tra nếu chuỗi đó có chữ số không.
        case 19:
            const array19 = prompt("Nhập một chuỗi để kiểm tra có chứa chữ số không: ");    
            let hasDisgit = false;
            for (let i = 0; i < array19.length; i++){
                if (!isNaN(array19[i] && array19[i] !== " ")){
                    hasDigit = true;
                    break;
                }
            }
            if (hasDigit){
                alert("Chuỗi có chứa chữ số");
            }else {
                alert("Chuỗi không chứa chữ số");
            }
            break;
        
    // 20. Viết một chương trình kiểm tra một số có phải là số nguyên tố không.
        case 20:
            const array20 = +prompt("Nhập một số để kiểm tra có phải là số nguyên tố không: ");
            const isPrime20 = (num) => {
                if (num <= 1)
                    return false;
                for (let i = 2; i <= Math.sqrt(num); i++){
                    if (num % i === 0){
                        return false;
                    }
                }
                return true;
            }
            if (isPrime20(array20)){
                alert(`${array20} là số nguyên tố`);
            } else {
                alert(`${array20} không phải là số nguyên tố`);
            }

    // 21. Viết một chương trình tạo một mảng mới chứa các số lớn hơn 50 trong mảng gốc.
        case 21:
            const array21 = [10, 25, 45, 60, 78, 33, 55, 92, 15, 100, 42, 67];
            const newArray21 = array21.filter(num => num > 50);
            alert(`Mảng mới chứa các số lớn hơn 50 từ mảng gốc [${array21.join(", ")}] là: [${newArray21.join(", ")}]`);
            break;
        default:
            alert("Case không hợp lệ. Vui lòng nhập số từ 1 đến 21.");
            break;
    }

    if (choice === 0) break;
}
