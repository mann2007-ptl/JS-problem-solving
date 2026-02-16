function age(){
    let n=prompt("enter the age:");
    
    if(n>=0 && n<=12){
        console.log("child");
    }
    else if(n>=13 && n<=19){
        console.log("teenager");
    }
    else{
        console.log("adult");
    }
}

age();
