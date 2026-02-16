let n = 4;

for(let i=0;i<n;i++){
    let count = "";

    for(let j=0;j<n;j++){
        if(i>=j){
            count = count + "* ";
        }
    }
    console.log(count);
}