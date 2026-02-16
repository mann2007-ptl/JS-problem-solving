function sumEven(n){
    let sum = 0;

    for(let i=1;i<=n;i++){
        if(i % 2 == 0){
            sum = sum + i;
        }
    }
    console.log(sum);
}
sumEven(6);
sumEven(5);
sumEven(1);