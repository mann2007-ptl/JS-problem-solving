// function nonrepeat(arr) {
//     for (let i in arr) {
//         let count = 0;

//         for (let j in arr) {
//             if (arr[i] === arr[j]) {
//                 count++;
//             }
//         }

//         if (count === 1) {
//             console.log(arr[i]);
//             return;
//         }
//     }
// }

// let arr = [4, 5, 1, 2, 1, 4, 5];
// nonrepeat(arr);

    // ------2nd-Method-------

// function func(arr){

//     let firstnonrepeating = 0;
//     let lastnonrepeating = 0;

//     for(let i=0;i<arr.length;i++){
//         let count = 0;
//         for(let j=0;j<arr.length;j++){
//            if(i==j){
//             continue;
//            }
//            else if(arr[i] == arr[j]){
//             count++;
//            }
//         }
//         if(count === 0 && firstnonrepeating == 0){
//             firstnonrepeating = arr[i];
//         }
//         if((count == 0) && (arr[i] > lastnonrepeating)){
//             lastnonrepeating = arr[i];
//         }
//     }
//     console.log(firstnonrepeating);
//     console.log(lastnonrepeating);
// }

//  let arr = [4, 5, 1, 2, 1, 4, 5,7];
//  func(arr);


// =================3-rd METHOD===================


let obj={
    1:2,
    2:1,
    4:1,
    5:2,
    7:1
}