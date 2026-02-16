let arr = [[7, 3], [0, 0], [5, 5]];

let res = [];

for(let i=0;i<arr.length;i++){
    let sum = 0;

    for(let j=0;j<arr[i].length;j++){
        sum = sum + arr[i][j];
    }
    res.push(sum);
}
console.log(res);