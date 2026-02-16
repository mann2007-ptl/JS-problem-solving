function minimum(a , b){
    if(a < b){
        return a;
    }
    else{
        return b;
    }

    // return Math.min(a , b);
}

console.log(minimum(5 , 9));
console.log(minimum(-3 , 4));
console.log(minimum(7 , 7));