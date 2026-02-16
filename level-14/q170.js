// function containDuplicate(arr){
//     let obj = {};
    
//     for(let value of arr){
//         if(obj[value] == undefined){
//             obj[value] = 1;
//         }
//         else{
//             obj[value]++;
//         }
//     }

//     for(let keys in obj){
//         if(obj[keys] > 1){
//             return true;
//         }
//         else{
//             return false;
//         }
//     }
// }

// console.log(containDuplicate([1, 2, 3, 1]));
// console.log(containDuplicate([1, 2, 3]));



// --------------------------------- or ---------------------------------------



function containDuplicate(arr){
   let sorted = arr.sort((a , b) => a-b);
   console.log(arr);

   for(let i=0;i<arr.length;i++){
    if(arr[i] == arr[i+1]){
        return true;
    }
   }
   return false;
}

console.log(containDuplicate([1, 2, 3, 1]));
console.log(containDuplicate([1, 2, 3]));


