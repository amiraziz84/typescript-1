let value: unknown;
value = 10;
value = "amir";
value = {x: 1};
console.log(value);


//Type Narrowing (using typeof)
function processValue(val: unknown): void{
    if(typeof val === "string"){
        console.log("upercase:", val.toUpperCase());
    }else if(typeof val === "number"){
        console.log("square:", val * val)
    }else{
        console.log("unknown type:", val);
    }
}
processValue("hello");
processValue(5);
processValue(true);