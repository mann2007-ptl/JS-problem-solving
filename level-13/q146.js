// function replace(str){
//     let res = str.replaceAll("?" , "!");
//     return res;
// }

// console.log(replace("are you ok??"));
// console.log(replace("???"));
// console.log(replace("no question"));


// -------------------- or ----------------------

function replace(str){
  let str2 = "";

  for(let i=0;i<str.length;i++){
    if(str[i] === "?"){
        str2 = str2 + "!";
    }
    else{
        str2 = str2 + str[i];
    }
  }
  console.log(str2);
}

replace("are you ok??");
replace("???");
replace("no question");