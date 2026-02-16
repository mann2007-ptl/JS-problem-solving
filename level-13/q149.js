// function lastWord(str){
//     return str.trim().split(" ").pop();
// }

// console.log(lastWord("hello world"));
// console.log(lastWord("javascript is fun"));
// console.log(lastWord("singleword"));


// ---------------------------- or --------------------------------


function lastWord(str) {
    let res = "";
    let started = false;

    for (let i = str.length - 1; i >= 0; i--) {
        if (str[i] !== " ") {
            started = true;
            res = str[i] + res;
        } else if (started) {
            break;
        }
    }
    return res;
}


console.log(lastWord("hello world"));
console.log(lastWord("javascript is fun"));
console.log(lastWord("singleword"));
console.log(lastWord("a"));