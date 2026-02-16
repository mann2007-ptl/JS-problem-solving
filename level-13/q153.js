function vowel(str){
    for(let i=0;i<str.length;i++){
        if(str[i]==='a'||str[i]==='e'||str[i]==='i'||str[i]==='o'||str[i]==='u'||str[i]==='A'||str[i]==='E'||str[i]==='I'||str[i]==='O'||str[i]==='U'){
            return true;
        }
    }
    return false;
}
console.log(vowel("HellO"));
console.log(vowel("sky"));
console.log(vowel("JAvaScRiPt"));