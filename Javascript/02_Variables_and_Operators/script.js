// var, let, const
// operators (+, -, *, /, %, =, +=, -=)
// Assiignment operators (==, ===, !=, !==, >, <, >=, <=)


// ==========================//
// Variables and Operators
// Lookasy - Product Price Calculator//
// ==========================//

const LOOKASY = {
    NAME: "Lookasy",
    CURRENCY: "BDT",
    TAX_RATE: 0.15,
    DISCOUNT_MEMBER: 10,
    FREE_SHEEPING_MIN: 1500
};

let productName = "Classic Black"
let productPrice = 1200;
let quantity = 2;
let customerType = "member"; // regular, member, premium

let subtotal = productPrice * quantity;
console.log(`Subtotal: ${subtotal} ${LOOKASY.CURRENCY}`);