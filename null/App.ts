// let UserName:null = null
// UserName= null;
// console.log(UserName)


interface User{
    id:number;
    name:string;
    email:string | null;
}

function User(user:User){
    console.log("id:", user.id)
    console.log("name:", user.name)

    if(user.email !== null){
        console.log("email:", user.email);
    }
    else{
        console.log("email not provided")
    }

}
const user1:User ={id:1,name:"amir",email:"amir@example.com"};
const user2:User ={id:2,name:"aziz",email:null};

User(user1);
User(user2);



//chaining and coalescing operator
function getlength(str:string | null):number{
    return str ?. length ?? 0;
}
console.log(getlength,("hello"));
console.log(getlength,(null));


//product base program
type Product = {
    id: number;
    name: string;
    Description:string | null;
}
function getProductDescription(product:Product):string{
    return product.Description ?? "no description available";
}
const p1:Product = {id: 101, name: "laptop", Description:"powerfull maschine"};
const p2:Product = {id: 102, name: "mouse", Description: null};

console.log(getProductDescription(p1));
console.log(getProductDescription(p2)); 