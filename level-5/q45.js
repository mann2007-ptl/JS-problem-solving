// let str = "abc123";
// let count = 0;

// for(let i=0;i<str.length;i++){
//     if(str[i] >= 0 && str[i]<=9 && str[i] != " "){
//         count++;
//     }
// }
// console.log(count);


// -------------- 2nd method------------------

// let str1 = "abc123";
// let str2 = "1234567890";

// let count = 0;

// for(let i=0;i<str1.length;i++){
//     if(str2.includes(str1[i])){
//         count++;
//     }
// }
// console.log(count);



// -------------- 3rd method------------------

let str = "abc 12345";
let count = 0;

for(let i=0;i<str.length;i++){
    let check = Number(str[i]);
    if(check >= 0 && check <= 9){
        count++;
    }
}
console.log(count);