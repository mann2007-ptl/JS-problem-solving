// function string(str){
//     if(str.length > 5){
//         return true;
//     }
//     else{
//         return false;
//     }
// }

// console.log(string("hello"));
// console.log(string("javascript"));
// console.log(string(""));


// ------------------------------- or -------------------------

function string(str){
    let count = 0;

    for(let char in str){
        count++;
    }

    if(count > 5){
        return true;
    }
    else{
        return false;
    }
}

console.log(string("hello"));
console.log(string("javascript"));
console.log(string(""));