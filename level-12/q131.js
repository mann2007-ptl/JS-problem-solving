function largestDigit(n) {
    let max = 0;
    let i = n;

    while (i > 0) {
        let num = i % 10;
        if (num > max) {
            max = num;
        }
        i=Math.floor(i / 10);
    }
    console.log(max);
}

largestDigit(5823);




// ---------------- or ------------------------

// function largestDigit(n) {
//     let max = 0;
   
//     while( n > 0){
//         max = Math.max(max , n%10);
//         n=Math.floor(n/10);
//     }
//     console.log(max);
// }

// largestDigit(5823);