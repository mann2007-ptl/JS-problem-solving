function divisible(n){
    let count = 0;

    for(let i = 1; i <= n; i++){
        if(i % 2 === 0 || i % 3 === 0){
            count++;
        }
    }

    console.log(count);
}

divisible(6);
divisible(10);
divisible(1);
