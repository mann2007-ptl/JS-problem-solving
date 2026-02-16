let n = 10
let isprime;

for(let i=2;i<=n;i++){
    isprime = 1;
    for(let j=2;j<i;j++){
        if(i%j==0){
            isprime=0;
        }
    }
    
    if(isprime == 1){
        console.log(i);
    }
}


// ------------------------------------------2nd-method (All Primes from 1 to N)---------------------

// function PrintPrime(n){
//     let res = [];
//     for(let i=0;i<=n;i++){
//         if(checkPrime(i)){
//             res.push(i);
//         }
//     }
//     console.log(res.join(" "));
// }
// PrintPrime(20);



