let n = prompt("Enter a Number:- ");

if(n<0){
    n=0-n;
}
let mul=1;
while(n>0){
    let num = n%10;
    mul=mul*num;
    n=parseInt(n/10);
}
console.log(mul);