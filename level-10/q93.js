// let str = "mann";

// let obj = {};

// for (let i = 0; i < str.length; i++) {
//     let num = str[i];

//     if (obj[num] === undefined) {
//         obj[num] = 1;
//     }
//     else {
//         obj[num]++;
//     }
// }
// console.log(obj);


// -------------- or -----------------------

let arr = "mann";
let obj = {};

for(let char of arr){
  if(obj[char] === undefined){
    obj[char] = 1;
  }
  else{
    obj[char]++;
  }
}
console.log(obj);