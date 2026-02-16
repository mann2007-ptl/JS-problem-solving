// function countThe(str) {
//     let res = str.split(" ");
//     let count = 0;

//     for (let i = 0; i < res.length; i++) {
//         if (res[i] === "the") {
//             count++
//         }
//     }
//     console.log(count);
// }

// countThe("the cat and the dog");
// countThe("There is THE book");
// countThe("no keyword here");



// ---------------------------------- or ----------------------------


function countThe(str) {
    let count = 0;

    for(let i=0;i<str.length;i++){
        if(i==0 && str[i] == "t" && str[i+1] == "h" && str[i+2] == "e" && str[i+3] == " "){
            count++;
        }
        else if(str[i] == "t" && str[i-1] == " " && str[i+1] == "h" && str[i+2] == "e" && ((str[i+3] == " ") || (i+3==str.length-1))){
            count++;
        }
    }
    console.log(count);
}

countThe("the cat and the dog");
countThe("There is the book");
countThe("no keyword here");