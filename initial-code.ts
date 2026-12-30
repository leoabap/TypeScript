let nome : string = "Leonardo"; // Let - create a var; 
let idade : number = 41;
let altura : number = 1.86;
let programando : boolean = true;

console.log(typeof nome);
console.log(typeof idade);
console.log(typeof altura);
console.log(typeof programando);

// Work with constants;
const c_nome : string = "Constants Leonardo";
console.log(c_nome);

// Operations;
let num1 : number = 10;
let num2 : number = 20;
let soma : number = num1 + num2;
let sub  : number = num1 - num2;
let mult : number = num1 * num2;
let div  : number = num1 / num2;
let mod  : number = num1 % num2;

console.log(soma);
console.log(sub);
console.log(mult);
console.log(div);
console.log(mod);

// Relational operations;
let num3 : number = 10;
let num4 : number = 30;
let maiorQue : boolean = num3 > num4;
console.log(maiorQue);
let igual : boolean = num3 == num4;
console.log(igual);
let diff : boolean = num3 != num4;
console.log(diff);

// Formal logic - true table
//  AND ; 
console.log(true && true);
console.log(true && false);
console.log(false && true);
console.log(false && false);
let v_x : number = 100;
console.log(v_x >= 18 && v_x <= 90);

// OR
console.log(true || true);
console.log(true || false);
console.log(false || true);
console.log(false || false);

// NOT
console.log(!true);
console.log(!false);


