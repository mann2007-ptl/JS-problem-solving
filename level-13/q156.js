function repeatCharacter(str){
    let res = "";

    for(let i=0;i<str.length;i++){
        res = res + str[i] + str[i]
    }
    console.log(res);
}

repeatCharacter("abc");
repeatCharacter("Hi");
repeatCharacter("AA!!");