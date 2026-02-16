let arr = [1,2,3,4,5,3,3,4,3,4,3,3,3,23,2,3,4,3,4];
let obj = {};

for(let char of arr){
  if(obj[char] === undefined){
    obj[char] = 1;
  }
  else{
    obj[char]++;
  }
}
console.log(obj);

let max = 0;
let maxFrequency = 0;
for(let char in obj){
    if(obj[char] > maxFrequency){
        max = char;
        maxFrequency = obj[char];
    }
}

console.log(max);

