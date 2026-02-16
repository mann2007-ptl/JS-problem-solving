function removeConsecutiveDuplicate(str){
    let res = "";

    for(let i=0;i<str.length;i++){
        if(i==0 || str[i] != str[i-1]){
            res = res + str[i];
        }
    }
    return res;
}

console.log(removeConsecutiveDuplicate("aaabbcddd"));
console.log(removeConsecutiveDuplicate("hellooo"));
console.log(removeConsecutiveDuplicate("a"));
console.log(removeConsecutiveDuplicate("aabc"));
console.log(removeConsecutiveDuplicate("aabcab"));