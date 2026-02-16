let n = 1234;

if(n<0){
    n=0-n;
}

let count = 0;

if(n==0){
    console.log("1");
}
else{
    while(n>0){
        count++;
        n = parseInt(n/10);
    }
    console.log(count);
}
