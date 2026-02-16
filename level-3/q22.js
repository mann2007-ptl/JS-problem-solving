let n = 123;
let sum = 0;

if(n<0){
    n=0-n
}

while(n>0){
    let num = n% 10;
    sum = sum + num;
    n = parseInt(n/10);
}
console.log(sum);


