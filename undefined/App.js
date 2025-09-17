var x;
console.log(x);
function greetUser(name) {
    if (name === undefined) {
        console.log("hello, guest!");
    }
    else {
        console.log("hello,".concat(name));
    }
}
greetUser("amir");
greetUser();
