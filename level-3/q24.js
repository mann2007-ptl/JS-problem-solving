let n = -1234;
let temp = n;

if(n<0){
    n=0-n;
}

let rev = 0;

while(n>0){
    let num = n % 10;
    rev = (rev*10) + num;
    n = parseInt(n/10);
}

if(temp < 0){
    rev = 0- rev
}
console.log(rev);

// ------------------------------------------2nd-method (reverse a number)---------------------

// var n = 1234;
// let check = 1;

// if (n >= 0) {
//     check = 1;
//     n = Math.abs(n);
//     n = Number(String(n).split("").reverse().join(""));
//     console.log(n);
// }




