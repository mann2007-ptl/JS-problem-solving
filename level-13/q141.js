function middleChraracter(str){
    let length = str.length;
    let middle = Math.floor(length / 2);

    if(length % 2 == 0){
        return str[middle -1] + str[middle];
    }
    else{
        return str[middle];
    }
}

console.log(middleChraracter("abc"));
console.log(middleChraracter("test"));
console.log(middleChraracter("A"));