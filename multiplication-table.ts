// Multiplication table with user decision number;
let user_number : number = 8;
let result : number;
console.log(`Tabuada de ${user_number } : `);

for(let i = 1; i <= 10; i = i + 1){
    result = i * user_number;
    console.log(`${user_number} x ${i} = ${result}`);
}
