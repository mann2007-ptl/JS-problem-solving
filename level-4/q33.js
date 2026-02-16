let str = "hello";
let count = 0;

for(let i=0 ; i<str.length ; i++){
    if(str[i] == 'a' || str[i] == 'e' || str[i] == 'i' || str[i] == 'o' || str[i] == 'u'){
        count++;
    }
    
}
 console.log(count);

// ------------------------2nd - Method (vowel's counting)  ("inbuilt-method")-------------------------------
// let str = "hello";
// let str2 = "aeiouAEIOU";
// let count = 0;

// for(let i=0;i<str.length;i++){
//     if(str2.includes(str[i])){
//         count++;
//     }
// }
// console.log(count);


// ------------------------3rd - Method (vowel's counting)  ("using object")-------------------------------
// let str = "hello";

// let obj = {
//     a:1,e:1,i:1,o:1,u:1,A:1,E:1,I:1,O:1,U:1
// }
// let count=0;

// for(let char of str){
//     if(obj[char] == 1){
//         count++;
//     }
// }
// console.log(count);
