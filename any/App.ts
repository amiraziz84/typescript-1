let value: any;

value = 10;        // number
 value = "Amir";    // string
 value = true;      // boolean
 value = { x: 1 };  // object

console.log(value);

//Migrating from
function calculateArea(shape:any):any{
    if(shape.raduis){
        return Math.PI * shape.raduis * shape.raduis;

    }else if(
        shape.width && shape.hight){
            return shape.width * shape.hight;

    }
    return 0;
}
console.log(calculateArea({raduis: 10}));
console.log(calculateArea({width:5 , hight: 4}));