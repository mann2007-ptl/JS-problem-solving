// ========================== inbuilt method==========================

// let str = "banana";
// let string = str.replaceAll('a','e');
// console.log(string);



// ========================== using for loop==========================

let str = "banana";
let res = "";

for(let i=0;i<str.length;i++){
    if(str[i] == "a"){
        res = res + "e";
    }
    else{
        res = res + str[i];
    }
}

 console.log(res);