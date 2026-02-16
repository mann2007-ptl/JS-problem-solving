function digit(n){
    if(n>=100 && n<=999){
        return true;
    }
    return false;
}

console.log(digit(150));
console.log(digit(99));
console.log(digit(1000));