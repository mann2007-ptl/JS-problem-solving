// let n = 16;

// if (n < 0) {
//     console.log(false);
// } 
// else {
//     let isPerfectSquare = false;

//     for (let i = 1; i * i <= n; i++) {
//         if (i * i === n) {
//             isPerfectSquare = true;
//             break;
//         }
//     }

//     console.log(isPerfectSquare);
// }


// ----------------------- using inbuilt method -----------------------------

let n = 12;

let res = Math.sqrt(n);
 
if(res === Math.floor(res)){
    console.log("true");
}
else{
    console.log("false");
}
