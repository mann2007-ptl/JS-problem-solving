let arr = [1,2,3];
// let arr = ["a" , "b" , "c"];

// ------------------- 1st method (using "spread" method)---------------------
// console.log(...arr);

// ------------------- 2nd method (using "join" method)---------------------
// console.log(arr.join(" "));

// ------------------- 3rd method (using "for" loop)---------------------
let str = "";
for(let i=0;i<arr.length;i++){
    str = str + arr[i] + " ";
}
console.log(str);
