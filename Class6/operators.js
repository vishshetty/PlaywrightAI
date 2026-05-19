// let a =10;
// let b = 3;

// console.log(a+b);
// console.log(a-b);
// console.log(a/b);
// console.log(a*b);
// console.log(a%b);
// console.log(a ** b);

// let x =5;
// x++;
// console.log(x);

// ////

// let k = 9;
// k +=8;
// console.log(k);
// k -=8;
// console.log(k);
// k *=2;
// console.log(k);
// k /=2;
// console.log(k);

// ////////////////

// let m = 8;
// let n = 8;

// console.log(m==n);
// console.log(m===n);
// console.log(m!=n);
// console.log(m!==n);
// console.log(m>n);
// console.log(m<n);
// console.log(m>=n);
// console.log(m<=n);

// ///Logical
// let age1 = true;
// let age2 = false;

// console.log(age1>6 && age2);
// console.log(age1 || age2);
// console.log(!age2);

// ////String

// let str1= "Vishal";
// let str2= "Shetty";
// console.log('This = '+ str1 +' '+ str2);

////Ternary

// let age = 9;
// let dl_check = age>=10 ? 'valid' : 'invalid';
// console.log(dl_check);

// let value = 2;
// let newvalue = value > 12 ? 'A' : value > 15 ? 'B' : value > 90 ? 'C' : '100';
// console.log(newvalue);

///Incremental & Decremental operators
// x++ → Use → Increase
// ++x → Increase → Use
// x-- → Use → Decrease
// --x → Decrease → Use

// let k = 0;
// console.log(k++);
// console.log(k);

// let j = 0;
// console.log(j--);
// console.log(j);

// let m = 0;
// console.log(++m);
// console.log(m);

// let n = 0;
// console.log(--n);
// console.log(n);

/////////////////////////////////////////////////////////////////////////
////Maximum number between two numbers, okay, by using the ternary operator 

let a = 21;
let b = 20;
let result = (a > b) ? a : b;
console.log(result);

///And maximum between the three numbers also by using Ternary 
let x = 10;
let y = 60;
let z = 30;

let result = (x > y) ?
    (x > z ? "x is greatest" : "z is greatest")
    : (y > z ? "y is greatest" : "z is greatest")
console.log(result);

////
let a = 5; 
console.log(a++ + ++a - --a + a-- + ++a); 
console.log(a);
5+7-6+6+6 = 18















