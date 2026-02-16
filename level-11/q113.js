// function number(n){
//     if(n>0){
//         return "positive";
//     }
//     else if(n<0){
//         return "negative";
//     }
//     else{
//         return "zero";
//     }
// }

// console.log(number(5));
// console.log(number(-5));
// console.log(number(0));


// ------------------------- or ---------------------------

function number(n){
  
   if(n==0){
    return "zero";
   }
   else if(n == Math.abs(n)){
    return "positive";
   }
   else{
    return "negative";
   }
}

console.log(number(5));
console.log(number(-5));
console.log(number(0));