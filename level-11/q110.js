// function character(str){
//     return str[str.length-1];
// }

// console.log(character("hello"));
// console.log(character("A"));
// console.log(character("js"));


// -------------------------- or --------------------

function character(str){
   let count = 0;

   for(let char of str){
    count++;
   }
   return str[count - 1];
}

console.log(character("hello"));
console.log(character("A"));
console.log(character("js"));