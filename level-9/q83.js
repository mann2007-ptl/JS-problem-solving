let n = 4;

for(let i=1;i<=n;i++){
    let count = "";

    for(let j=1;j<=n;j++){
        if(i>=j){
        count = count + j;
        }
    }
    console.log(count);
}
