// function containDigit(str) {
//     if (str === "") {
//         return false;
//     }

//     for(let i=0;i<str.length;i++){
//         if(str[i] <= "0" || str[i] >= "9"){
//             return false
//         }
//     }
//     return true;
// }
// console.log(containDigit("12345"));
// console.log(containDigit("12a34"));
// console.log(containDigit(""));


// -------------------------------- or --------------------------------------


function containDigit(str) {
    let checkstr = "0123456789";

    for (let i = 0; i < str.length; i++) {
        if (!(checkstr.includes(str[i]))) {
            return false;
        }
    }
    return true;
}
console.log(containDigit("12345"));
console.log(containDigit("12a34"));
console.log(containDigit(""));




