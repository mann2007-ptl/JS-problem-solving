function joinString(str1 , str2){
    return `${str1} ${str2}`;
}

console.log(joinString("hello" , "world"));
console.log(joinString("javascript" , "rocks"));
console.log(joinString("mann" , " "));


// ------------- or --------------------

function joinString(str1 , str2){
  console.log(str1,str2);
}

joinString("hello" , "world");
joinString("javascript" , "rocks");
joinString("mann" , " ");


// ------------- or --------------------

function joinString(str1 , str2){
  console.log((str1 + " " + str2));
}

joinString("hello" , "world");
joinString("javascript" , "rocks");
joinString("mann" , " ");