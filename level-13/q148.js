// function firstWord(str){
//     return str.trim().split(" ")[0];
// }

// console.log(firstWord("  hello world"));
// console.log(firstWord("javascript is fun"));
// console.log(firstWord("singleword"));



// ------------------- or ------------------------

function firstWord(str){
   let res = "";
   let check = false;

   for(let i=0;i<str.length;i++){
     if(str[i] != " "){
        check = true;
        res = res + str[i];
     }
     else if(check == true && str[i] == " "){
        break;
     }
   }
   return res;
}

console.log(firstWord("   hello world  "));
console.log(firstWord("javascript is fun"));
console.log(firstWord("singleword"));