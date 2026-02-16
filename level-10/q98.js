// let obj = {a: 1, b: 2, c: 3};
// // let obj = {name: "Neel", age: 25};

// let keys = Object.values(obj);
// console.log(keys);



//  ------------------ or ---------------------------


// let obj = {a: 1, b: 2, c: 3};
let obj = {name: "Neel", age: 25};
let arr = [];

for(let char in obj){
    // console.log(char);
    arr.push(obj[char]);
}
console.log(arr);