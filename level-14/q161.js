function numberCheck(arr){
    let posCount = 0;
    let negCount = 0;
    let zeroCount = 0;

    for(let i=0;i<arr.length;i++){
        if(arr[i] > 0){
            posCount++;
        }
        else if(arr[i] < 0){
           negCount++;
        }
        else{
            zeroCount++;
        }
    }
    console.log("positive number :- " , posCount);
    console.log("negative number :- " ,negCount);
    console.log("zero number :- " ,zeroCount);
}

numberCheck([1, -2, 0, 5, -3]);
numberCheck([-1, -2, -3]);
numberCheck([0, 0, 0]);