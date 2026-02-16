let str = "radar";
let i = 0;
let j = str.length-1;

while(i<=j){
    if(str[i] === str[j]){
        i++;
        j--
    }
    else{
        console.log("not a palindrome string");
        return;
    }
}
console.log("palindrome string");