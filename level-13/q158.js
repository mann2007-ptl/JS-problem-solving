// function countWords(str){
//     let res = str.split(" ");
//     let count = 0;

//     for(let i=0;i<res.length;i++){
//         if(res[i].length >= 5){
//             count++
//         }
//     }
//     return count;
   
// }

// console.log(countWords("i love javascript coding"));
// console.log(countWords("short and tiny"));
// console.log(countWords("all big words here"));



// -------------------------------------- or --------------------------------------

function countWords(str){
    let count = 0;
    let wordLength = 0;

    for(let i=0;i<str.length;i++){
        if(str[i] != " "){
            wordLength++;
        }
        else{
            if(wordLength >= 5){
                count++;
            }
            wordLength = 0;
        }
    }
    if(wordLength >= 5){
        count++;
    }
    return count;
}

console.log(countWords("i love javascript coding"));
console.log(countWords("short and tiny"));
console.log(countWords("all big words here"));