function down(n){
    let bag = "";
    for(let i=n;i>=1;i--){
       bag = bag + i + " ";
    }
    console.log(bag);
}

down(5);
down(1);
down(3);
