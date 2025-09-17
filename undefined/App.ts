var x: undefined;
console.log(x)

function greetUser(name?:string):void{
    if(name === undefined){
        console.log("hello, guest!");
    }else{
        console.log(`hello,${name}`);
    }
}
greetUser("amir");
greetUser();





