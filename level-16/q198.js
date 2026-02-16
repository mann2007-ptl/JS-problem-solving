// function firstRepeating(str){
//     let obj = {};

//     for(let i=0;i<str.length;i++){
//         if(obj[str[i]] === undefined){
//             obj[str[i]] = 1;
//         }
//         else{
//             return str[i];
//         }
//     }
//     return null;
// }

// console.log(firstRepeating("swiss"));
// console.log(firstRepeating("abca"));
// console.log(firstRepeating("abc"));



function nonRepeating(str) {
    for (let i = 0; i < str.length; i++) {
        let isCheck = false
        for (let j = 0; j < str.length; j++) {
            if (i == j) {
                continue
            }
            else if (str[j] == str[i]) {
                isCheck = true;
                console.log(str[i]);
                return
            }
        }
       
    }
    console.log(null);
}
nonRepeating("abcaa")