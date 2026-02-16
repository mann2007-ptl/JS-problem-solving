// ------------------------ 1st method(using simple if condition)------------------------

// let str1 = "hello";
// let str2 = "";

// for (let i = 0; i < str1.length; i++) {
//     if (str1[i] === 'a' || str1[i] === 'e' || str1[i] === 'i' || str1[i] === 'o' || str1[i] === 'u' || str1[i] === 'A' || str1[i] === 'E' || str1[i] === 'I' || str1[i] === 'O' || str1[i] === 'U'){
//         continue;
//     }
//     else{
//         str2 = str2 + str1[i];
//     }
// }
// console.log(str2);


// ------------------------ 2nd method(using includes)------------------------

// let str = "hello";
// let str2 = "aeiouAEIOU";
// let result = "";

// for(let i=0;i<str.length;i++){
//     if(str2.includes(str[i])){
//        continue;
//     }
//     else{
//         result = result + str[i];
//     }
// }

// console.log(result);


// -------------------------3rd method(using objects)------------------------


let str = "hello";
let str1 = "";

var obj = {
    'a':1,'e':1,'i':1,'o':1,'u':1,'A':1,'E':1,'I':1,'O':1,'U':1
};

for(let i=0;i<str.length;i++){
    if(obj[str[i]]){
        continue;
    }
    else{
        str1 = str1 + str[i];
    }
}

console.log(str1);


// -------------------------4th method(using charCodeAt & fromCharCode)------------------------

// let str="hello";
// let str1="";
// for(let i=0;i<str.length;i++){
//     let char=str.charCodeAt(i);
//     if(char!=97 && char!=101 && char!=105 && char!=111 && char!=117 && char!=65 && char!=69 && char!=73 && char!=79 && char!=85){
//         char=String.fromCharCode(char);
//         str1+=char;
//     }
// }
// console.log(str1);


// -------------------------5th method(using replaceAll)------------------------


// let str = "hello";
// let vowels = "aeiouAEIOU";
// let str1 = str;
// for (let i = 0; i < vowels.length; i++) {
//     str1 = str1.replaceAll(vowels[i], "");
// }
// console.log(str1);