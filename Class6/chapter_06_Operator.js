/////////////////////////////////////////////////////////////////////////
////Maximum number between two numbers by using the ternary operator 

let a = 21;
let b = 20;
let result = (a > b) ? a : b;
console.log(result);

///2 maximum between the three numbers also by using Ternary 
let x = 10;
let y = 60;
let z = 30;

let result = (x > y) ?
    (x > z ? "x is greatest" : "z is greatest")
    : (y > z ? "y is greatest" : "z is greatest")
console.log(result);

////Incremental Decremental operators assignment
let a = 5; 
console.log(a++ + ++a - --a + a-- + ++a); 
console.log(a);
5+7-6+6+6 = 18