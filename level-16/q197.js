// function nonRepeatingCharacter(str){
//     let obj = {};

//     for(let i=0;i<str.length;i++){
//         if(obj[str[i]] == undefined){
//             obj[str[i]] = 1;
//         }
//         else{
//             obj[str[i]]++;
//         }
//     }
    
//     for(let i=0;i<str.length;i++){
//         if(obj[str[i]] === 1){
//             return str[i];
//         }
//     }
// return null;
// }

// console.log(nonRepeatingCharacter("swiss"));
// console.log(nonRepeatingCharacter("aabbc"));
// console.log(nonRepeatingCharacter("aabb"));


// --------------------------------------- or ----------------------------------


// function nonRepeatingCharacter(str){
//     for(let i=0;i<str.length;i++){
//         let present = false;
        
//         for(let j=0;j<str.length;j++){
//             if(i==j){
//                 continue;
//             }
//             else if(str[i] == str[j])[
//                 present = true
//             ]
//         }
//         if(!present){
//             return str[i];
//         }
//     }
//     return null;
// }

// console.log(nonRepeatingCharacter("swiss"));
// console.log(nonRepeatingCharacter("aabbc"));
// console.log(nonRepeatingCharacter("aabb"));
