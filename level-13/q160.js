function pangram(str) {
    let checkstr = "abcdefghijklmnopqrstuvwxyz";
    str = str.toLowerCase();

    for (let i = 0; i < checkstr.length; i++) {
        if (!str.includes(checkstr[i])) {
            return false;
        }
    }
    return true;
}

console.log(pangram("The quick brown fox jumps over a lazy dog"));
console.log(pangram("Hello world")); 
console.log(pangram("Sphinx of black quartz, judge my vow")); 


// -------------------------------------- or ---------------------------------------

// function pangram(str) {
//     let arr = str.toLowerCase().split("").sort();

//     let ascii = 97;

//     for (let i = 0; i < arr.length; i++) {
//         let check = arr[i].charCodeAt();
//         if (ascii == check) {
//             ascii++;
//         }
//     }
//     if (ascii >= 123) {
//         return true;
//     }
//     return false;
// }

// console.log(pangram("The quick brown fox jumps over a lazy dog"));
// console.log(pangram("Hello world"));
// console.log(pangram("Sphinx of black quartz, judge my vow"));


