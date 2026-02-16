// let arr = [1, 2, 2, 3];
// let arr = [1,2,3,4,5,3,3,4,3,4,3,3,3,23,2,3,4,3,4];
// let freq = {};

// for (let i = 0; i < arr.length; i++) {
//   let num = arr[i];

//   if (freq[num] === undefined) {
//     freq[num] = 1;
//   } else {
//     freq[num]++;
//   }
// }

// console.log(freq); 



// --------------------- or ---------------

let arr = [1,2,3,4,5,3,3,4,3,4,3,3,3,23,2,3,4,3,4];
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