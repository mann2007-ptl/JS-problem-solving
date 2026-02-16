function harshad(n){
    let num = n;
    let sum = 0;

    while(n > 0){
        let digit = n % 10;
        sum = sum + digit;
        n = Math.floor(n/10);
    }

    if(num % sum == 0){
        return true;
    }
    else{
        return false;
    }
}

console.log(harshad(18));
console.log(harshad(21));
console.log(harshad(19));