// function removeSpace(str){
//     let res = str.trim();
//     return res;
// }

// console.log(removeSpace("   hello    "));
// console.log(removeSpace("   js"));
// console.log(removeSpace("world    "));


// --------------------------- using two pointer approach -------------------------

function removeSpace(str){
   let i=0;
   let j = str.length -1;

   while(str[i] == " "){
    i++;
   }
   while(str[j] == " "){
    j--;
   }

   let res = "";

   for(let k=i;k<=j;k++){
    res = res + str[k];
   }
   console.log("********"+ res +"**********");
}

removeSpace("   hello    ");
removeSpace("   js");
removeSpace("world    ");

