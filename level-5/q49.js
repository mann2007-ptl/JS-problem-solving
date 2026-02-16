// let str1 = "Javascript 123";
// let str2 = "";

// for (let i = 0; i < str1.length; i++) {
//     if (str1[i] >= 'a' && str1[i] <= 'z' || str1[i] >= 'A' && str1[i] <= 'Z' || str1[i] == " ") {
//         str2 = str2 + str1[i];
//     }
// }
// console.log(str2);


// let str1 = "javascript 202 course";
// let str2 = "";

// for(let i=0;i<str1.length;i++){
//     if(str1[i] >= '0' && str1[i] < '9'){
//         continue;
//     }
//     else{
//         str2+= str1[i];
//     }
// }
// console.log(str2);


// let str1 = "javascript 101 course";
// let str2 = "0123456789";
// let result = "";

// for(let i=0;i<str1.length;i++){
//     if(str2.includes(str1[i])){
//         continue;
//     }
//     else{
//         result = result + str1[i];
//     }
// }
// console.log(result);



let str1 = "javascript 101 course";
let str2 = "";

var obj = {
    '0':1,'1':1,'2':1,'3':1,'4':1,'5':1,'6':1,'7':1,'8':1,'9':1
};

for(let i=0;i<str1.length;i++){
    if(obj[str1[i]]){
        continue;
    }
    else{
        str2 = str2 + str1[i];
    }
}
console.log(str2);