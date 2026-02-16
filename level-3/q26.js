let n = 17;
let isprime = 0;
if(n==2){
    console.log("prime number");
}
else{
    for(let i=2;i<n;i++){
        if(n%i==0){
            isprime++;
        }
    }
    if(isprime > 0){
        console.log("not a prime number");
    }
    else{
        console.log("prime number");
    }
}