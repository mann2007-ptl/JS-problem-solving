// ========================== inbuilt method==========================

// let str = "hello";
// let chr = "e";
// if(str.includes(chr)){
//     console.log("true");
// }
// else{
//     console.log("false");
// }



// ========================== using for loop==========================

let str = "hello";
let chr = "e";

for(let i=0;i<str.length;i++){
    if(str[i] == chr){
        console.log("true");
        return;
    }
}
console.log("false");