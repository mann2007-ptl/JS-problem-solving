let str = "hello";
let count = 0;

for(let i=0 ; i<str.length ; i++){
    if(str[i] != 'a' && str[i] != 'e' && str[i] != 'i' && str[i] != 'o' && str[i] != 'u'){
        count++;
    }
    
}
 console.log(count);



//  ------------------------2nd - Method (vowel's counting)  ("using ASCII value")-------------------------------

// let str = "optimization";
// let count = 0;
// str2 = str.toLowerCase();

// for(let char = 0 ; char < str.length;char++){
//     if(str2.charCodeAt(char) == 97 || 
//        str2.charCodeAt(char) == 101  ||
//        str2.charCodeAt(char) == 105 ||
//        str2.charCodeAt(char) == 111 ||
//        str2.charCodeAt(char) == 117) {
//            continue;
//        }
       
//        else{
//            count++;
//        }
// }
// console.log(count);
