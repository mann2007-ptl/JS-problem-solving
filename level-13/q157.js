function removespecialCharacter(str){
    let res = "";

    for(let i=0;i<str.length;i++){
        if((str[i] >= "0" && str[i] <= "9") || (str[i] >= "a" && str[i] <= "z") || (str[i] >= "A" && str[i] <= "Z")){
            res = res + str[i];
        }
    }
    console.log(res);
}

removespecialCharacter("hello@123!");
removespecialCharacter("JS#is$cool");
removespecialCharacter("***");  