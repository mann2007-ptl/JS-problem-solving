// function longestLength(str) {
//     let maxLength = 0;
//     let currentLength = 0;

//     for (let i = 0; i < str.length; i++) {
//         if (str[i] != " ") {
//             currentLength++;
//         }
//         else {
//             if (currentLength > maxLength) {
//                 maxLength = currentLength
//             }
//             currentLength = 0;
//         }
//     }
//     if (currentLength > maxLength) {
//         maxLength = currentLength
//     }
//     console.log(maxLength);
// }

// longestLength("i love coding");
// longestLength("JavaScript is awesome");
// longestLength("");



// ------------------------------- or -----------------------------------

// function longestLength(str) {
//     let count = 0;
//     let res = [];

//     for (let i = 0; i < str.length; i++) {
//         if (i == str.length - 1 && str[i] != " ") {
//             count++;
//             res.push(count);
//         }
//         else if (str[i] != " ") {
//             count++;
//         }
//         else if (count > 0) {
//             res.push(count);
//             count = 0;
//         }
//     }
//     console.log(Math.max(...res));
// }

// longestLength("i love coding");
// longestLength("JavaScript is awesome");
// longestLength("hi");



