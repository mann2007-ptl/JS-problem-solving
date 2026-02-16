// let arr = [
//     {name: "A", age: 17}, 
//     {name: "B", age: 20}, 
//     {name: "C", age: 18}
// ];  

// let res = [];

// for(let i=0;i<arr.length;i++){
//     if(arr[i].age > 18){
//         // console.log(arr[i]);
//         res.push(arr[i]);
//     }
// }
// console.log(res);


// -------------------------------------- using "filter" method -------------------------------------------

let arr = [
    {name: "A", age: 17}, 
    {name: "B", age: 20}, 
    {name: "C", age: 18}
];  

let res = arr.filter((value) => {
    // console.log(value);

    if(value["age"] > 18){
       return value;
    }
});

console.log(res);