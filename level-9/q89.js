// let arr = ["hi", "hello", "a"];
let arr = ["JS", "is", "cool"];

let res = [];

for(let i=0;i<arr.length;i++){
    res.push(arr[i].length);
}
console.log(res);



// ------------------------ using for loop  and while loop & without ".length"  method --------------------------------

// function length(str){
//     let count = 0;
//     let i=0;

//     while(str[i]){
//         count++;
//         i++;
//     }
//     return count;
// }

// function main(arr = ["hi", "hello", "a"]){
//     let n = length(arr);
//     let res = [];
//     for(let i=0;i<n;i++){
//         res.push(length(arr[i]));
//     }
//     return res;
// }
// console.log(main());