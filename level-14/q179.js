function removeEmptyStrings(arr){
    let res = [];

    for(let i=0;i<arr.length;i++){
        if(arr[i] != ""){
            res.push(arr[i]);
        }
    }
    return res;
}

console.log(removeEmptyStrings(["a", "", "b", "", "c"]));
console.log(removeEmptyStrings(["", ""]));
console.log(removeEmptyStrings(["js", " "]));


// -------------------------------- using map ----------------------------

function removeEmptyStrings(arr){
    let res = arr.filter((data) => {
        return data != ""
    })
    return res;
}

console.log(removeEmptyStrings(["a", "", "b", "", "c"]));
console.log(removeEmptyStrings(["", ""]));
console.log(removeEmptyStrings(["js", " "]));


// -------------------------------- using splice ----------------------------

function removeEmptyStrings(arr){
 
    for(let i=0;i<arr.length;i++){
        if(arr[i] == ""){
            arr.splice(i,1);
            i--;
        }
    }
    return arr;
}

console.log(removeEmptyStrings(["a", "", "b", "", "c"]));
console.log(removeEmptyStrings(["", ""]));
console.log(removeEmptyStrings(["js", " "]));