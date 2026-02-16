// function anagram(str1 , str2){
//    console.log(str1.split(" ").join().split("").sort().join("") == str2.split(" ").join().split("").sort().join(""));
// }

// anagram("world hello" , "hello world");
// anagram("listen" , "silent");


// ---------------------------------- or --------------------------------

function anagram(str1, str2) {
    
    let obj1 = {};
    let obj2 = {};

    for (let char of str1) {
        if (char == " ") {
            continue;
        }
        else if (obj1[char]) {
            obj1[char]++;
        }
        else {
            obj1[char] = 1;
        }
    }

    for (let char of str2) {
        if (char == " ") {
            continue;
        }
        else if (obj2[char]) {
            obj2[char]++;
        }
        else {
            obj2[char] = 1;
        }
    }

    for (let char in obj1) {
        if (obj1[char] != obj2[char]) {
            return false;
        }
    }

    return true;
}


console.log(anagram("listen", "silent"));
console.log(anagram("wrold hlleo", "hello world"));
console.log(anagram("helloworld    ", " world hello  "));


