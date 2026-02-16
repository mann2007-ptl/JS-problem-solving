function smallestDigit(n){
    let min = 9;

    while(n>0){
        let num = n % 10;
        if(num < min){
           min = num;
        }
        n = Math.floor(n/10);
    }
    console.log(min);
}

smallestDigit(5823);
smallestDigit(580);