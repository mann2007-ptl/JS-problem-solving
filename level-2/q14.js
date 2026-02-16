let row = "";
let n = prompt("Enter a number:-");
for(let i=1;i<=n;i++){
    if(i%2!=0){
        row = row + i + " ";
    }
}
console.log(row);
