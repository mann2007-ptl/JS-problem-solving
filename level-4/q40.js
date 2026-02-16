let str = "h  e  l  l  o      world this is javascript class";
let res = "";

for(let i=0;i<str.length;i++){
    if(str[i] == " "){
        continue;
    }
    res = res + str[i];
}
console.log(res);



// // ----------------removing-spaces  (using in-built method)------------------------

// // let str1 = "hello world this is javascript class";
// // let result = str1.split(" ").join("");
// // console.log(result);
