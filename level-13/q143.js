function end(str){
    if(str[str.length -1] == "!"){
        return true;
    }
    else{
        return false;
    }
}

console.log(end("hello!"));
console.log(end("wow"));
console.log(end("oh wow !"));