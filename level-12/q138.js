function sumOfSquare(n){
    let sum = 0;

    for(let i=1;i<=n;i++){
        sum = sum + i**3
    }
    console.log(sum);
}

sumOfSquare(3);
sumOfSquare(1);
sumOfSquare(2);