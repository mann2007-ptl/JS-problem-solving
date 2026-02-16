function startA(str){
    if(str[0] === 'a' || str[0] === 'A'){
        return true;
    }
    else{
        return false;
    }
}

console.log(startA("apple"));
console.log(startA("Apple"));
console.log(startA("banana"));