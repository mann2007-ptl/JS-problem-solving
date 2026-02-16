let arr = [-1,0,5,3,-2];
let result = [];

for(let i=0;i<arr.length;i++){
    if(arr[i] > 0){
       result.push(arr[i]);
    }
}
console.log(...result);