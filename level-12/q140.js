function automorphic(n){
    let square = n**2;

    if(square % 10 == n){
        return true;
    }
    else{
        return false;
    }
}

console.log(automorphic(5));
console.log(automorphic(6));
console.log(automorphic(7));


// ------------------- or ------------------------

// function automorphic(n) {
//     let length = String(n).length;

//     square = n * n;

//     if (square % 10 ** length == n) {
//         console.log(true);
//     }
//     else {
//         console.log(false);
//     }
// }

// automorphic(25);
// automorphic(5);
// automorphic(7);
// automorphic(625);

