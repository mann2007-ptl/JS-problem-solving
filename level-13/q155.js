function digit(str){
   
    for(let i=0;i<str.length;i++){
        if(str[i] >= "0" && str[i] <= "9" || str[i] === " "){
            return false;
        }
    }
    return true;
}

console.log(digit("Hello"));
console.log(digit("Hello123"));
console.log(digit("Hello world"));



