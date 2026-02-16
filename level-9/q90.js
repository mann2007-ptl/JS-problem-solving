let arr = ["hi", "hello", "hey"];
// let arr = ["same", "size"];
let max = arr[0];

for(let i=0;i<arr.length;i++){
    if(arr[i].length > max.length){
       max = arr[i];
    }
}
console.log(max);



// ------------------------ using for loop  and while loop & without ".length"  method --------------------------------


// function length(str){
//     let count = 0;
//     let i = 0;

//     while(str[i]){
//         count++;
//         i++;
//     }
//     return count;
// }

// function main(arr =["hi", "hello", "hey"]){
//     let n = length(arr);
//     let res = "";
//     let maxlength = 0;

//     for(let i=0;i<n;i++){
//         let currentlength = length(arr[i]);

//         if(currentlength > maxlength){
//             maxlength = currentlength;
//             res = arr[i];
//         }
//     }
//     return res;
// }
// console.log(main());