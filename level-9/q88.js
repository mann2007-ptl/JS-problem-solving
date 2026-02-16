// var num = 1634;
// let arr = String(num).split("");
// var originalNum = num;
// var remainder;
// var result = 0;
// var i = num;
// while(i>0){
//     remainder = i % 10;
//     result = result + remainder**arr.length;
//     i = Math.floor(i/10);
// }
// if(originalNum == result){
//     console.log("Armstrong number");
// }
// else{
//     console.log("not an Armstrong number");
// }

function isArmstrong(num) {
  let original = num;
  let sum = 0;

  while (num > 0) {
    let digit = num % 10;
    sum += digit ** 3;
    num = Math.floor(num / 10);
  }

  return sum === original;
}

// Test
console.log(isArmstrong(153)); // true
console.log(isArmstrong(370)); // true
console.log(isArmstrong(123)); // false


// ------------------ or --------------------

// let number = 153;
// let check = number;

// let length = 0;

// while(check > 0){
//     length++;
//     check = Math.floor(check / 10);
// }

// check = number;
// let res = 0;
// while(check > 0){
//     res = res + (check % 10) ** length;
//     check = Math.floor(check / 10);
// }

// if(res == check){
//     console.log("Armstrong Number");
// }
// else{
//     console.log("Not a Armstrong Number");
// }




// ------------------------- using inbuilt method ---------------------------


// let number = 407;

// let arr = String(number).split("");

// let res = arr.reduce((current , value)=>{
//     return Number(current) + Number(value) ** arr.length;
// } , 0)

// if(res == number){
//     console.log("Armstrong Number");
// }
// else{
//     console.log("Not a Armstrong Number");
// }



