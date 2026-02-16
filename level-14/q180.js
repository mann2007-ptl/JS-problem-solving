function sumEven(arr){
    let sum = 0;

    for(let i=0;i<arr.length;i++){
        if(arr[i] %2 == 0){
            sum = sum + arr[i];
        }
    }
    return sum;
}

console.log(sumEven([1, 2, 3, 4, 5]));
console.log(sumEven([2, 2, 2]));
console.log(sumEven([1, 3, 5]));


// ----------------------------- or ------------------------------------

function sumEven(arr){

    let res = arr.reduce((sum , num) =>{
        if(num %2 == 0){
            return sum + num;
        }
        else{
            return sum;
        }
   }, 0);
   return res;
}

console.log(sumEven([1, 2, 3, 4, 5]));
console.log(sumEven([2, 2, 2]));
console.log(sumEven([2 , 1 , 2]));