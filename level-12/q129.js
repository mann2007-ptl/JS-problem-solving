function perfect(n){
    let sum = 0;
    let num = n;
    for(let i=1;i<n;i++){
        if(n % i == 0){
            sum = sum + i;
        }
    }

    if(num === sum){
        console.log("true");
    }
    else{
       console.log("false");
    }
}

perfect(6);