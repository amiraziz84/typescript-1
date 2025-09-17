// let UserName:null = null
// UserName= null;
// console.log(UserName)
function User(user) {
    console.log("id:", user.id);
    console.log("name:", user.name);
    if (user.email !== null) {
        console.log("email:", user.email);
    }
    else {
        console.log("email not provided");
    }
}
var user1 = { id: 1, name: "amir", email: "amir@example.com" };
var user2 = { id: 2, name: "aziz", email: null };
User(user1);
User(user2);
//chaining and coalescing operator
function getlength(str) {
    var _a;
    return (_a = str === null || str === void 0 ? void 0 : str.length) !== null && _a !== void 0 ? _a : 0;
}
console.log(getlength, ("hello"));
console.log(getlength, (null));
function getProductDescription(product) {
    var _a;
    return (_a = product.Description) !== null && _a !== void 0 ? _a : "no description available";
}
var p1 = { id: 101, name: "laptop", Description: "powerfull maschine" };
var p2 = { id: 102, name: "mouse", Description: null };
console.log(getProductDescription(p1));
console.log(getProductDescription(p2));
