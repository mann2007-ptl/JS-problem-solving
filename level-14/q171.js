// function uniqueElement(arr) {
//     let res = [];

//     for (let i = 0; i < arr.length; i++) {
//         let check = true;
//         for (let j = 0; j < res.length; j++) {
//             if (arr[i] == res[j]) {
//                 check = false;
//             }
//         }

//         if (check) {
//             res.push(arr[i]);
//         }
//     }
//     return res;
// }

// console.log(uniqueElement([1, 2, 2, 3, 3, 3]));
// console.log(uniqueElement(["a", "a", "b"]));



// -------------------------------------- or -------------------------------

function uniqueElement(arr) {
    let obj = {};

    for (let value of arr) {
        if (obj[value] == undefined) {
            obj[value] = 1;
        }
        else {
            continue;
        }
    }
    let res = Object.keys(obj);
    return res;
}

console.log(uniqueElement([1, 2, 2, 3, 3, 3]));
console.log(uniqueElement(["a", "a", "b"]));