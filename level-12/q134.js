function evenDigit(n){
    let count = 0;

    while(n > 0){
        if(n % 2 != 0 && n%10 != 0){
            count++;
        }
        n = Math.floor(n/10);
    }
    console.log(count);
}

evenDigit(1234);
evenDigit(5050);
evenDigit(1357);
evenDigit(2468);
evenDigit(1504);