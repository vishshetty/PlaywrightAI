
// | Feature    | `var`       | `let`     | `const`   |
// | ---------- | ----------- | --------- | --------- |
// | Re-declare | ✅           | ❌         | ❌         |
// | Update     | ✅           | ✅         | ❌         |
// | Scope      | Function    | Block     | Block     |
// | Hoisting   | `undefined` | TDZ Error | TDZ Error |



//////////////////////////Var//////////////
// var name = 'Vish';
// console.log(name);
// var name = 'Vishal';
// console.log(name);
// name ='NewVishal';
// console.log(name);

// if (true){
//     var place = 'Bng';
// }
// console.log(place);

// /////////////////////////let///////////
// let nam ='Ajay';
// let name1 ='AjayNew';
// name1 = 'New';
// console.log(nam);
// console.log(name1);

// ////////////////////////////const////////////
// const pi = '3.14';
// const pie = '3.144';
// console.log(pi);

/////////function/block///////////////////

// function test(){

//     if (true) {
//         var i=5;
//     }
//     console.log(i);
// }

// test();

///

function test() {

    if (true) {
        let i = 5;
        const s = 8;
        console.log(i);
        console.log(s);
    }

}

test();



