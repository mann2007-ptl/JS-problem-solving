
// ========================== inbuilt method==========================

// let str = "hello world";
// let result = str.trim().split(/\s+/).length;

// console.log(result);

// ----------------- or----------------

// function countWords(string){
//     let count = 0;
//     let check = string.trim();
//     let arr = string.split(" ");
    
//     for(let i=0;i<arr.length;i++){
//         if(arr[i] !== ""){
//             count++;
//         }
//     }
//     console.log(count);
// }
// countWords("This is the javascript lecture");


// ========================== using for loop==========================


// let str = " hello world  my name is mann patel  ";
// let count = 0;
// let string = false;
// for(let i=0;i<str.length;i++){
//     if(str[i] !== " " && string === false){
//         count++;
//         string = true;
//     }
//     else if(str[i] === " "){
//         string = false;
//     }
// }

//  console.log(count);



// ----------------- or----------------


function countWords(string){
    let count = 0;
    for(let i=0;i<string.length;i++){
        if(i==0 && string[i] != " "){
            count++;
        }
        else if(string[i] !== " " && string[i-1]  == " "){
            count++;
        }
    }
    console.log(count);
}

countWords("  this   is   the  problem   solving   lecture   ");



