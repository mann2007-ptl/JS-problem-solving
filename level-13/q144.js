function spaceCount(str){
    let count = 0;

    for(let i=0;i<str.length;i++){
        if(str[i] === " "){
            count++;
        }
    }
    console.log(count);
}

spaceCount("hello world");
spaceCount("a b c d");
spaceCount("nospace");