function sumOdd(n){
    let sum = 0;

    for(let i=1;i<=n;i++){
        if(i % 2 != 0){
            sum = sum + i;
        }
    }
    console.log(sum);
}

sumOdd(5);
sumOdd(6);
sumOdd(1);