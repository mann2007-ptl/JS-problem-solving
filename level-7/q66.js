// let arr = [10,20,30,40];
// let value = 20;

// console.log(arr.indexOf(value));


// ----------------------------- 2nd method ----------------------------

let arr = [1,2,3,4,5];
let check = 2;
let target = true;

for(let i=0;i<arr.length;i++){
    if(arr[i] === check){
        console.log(i);
        target = false;
    }
}

if(target == true){
    console.log("-1");
}


