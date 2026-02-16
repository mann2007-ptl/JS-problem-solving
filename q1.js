function sum(object) {
    let s = 0;
    for (i in object) {
        s = s + object[i];
    }
    console.log(s);
}

let object = { "a": 10, "b": 20, "c": 5 };
sum(object);