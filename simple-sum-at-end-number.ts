// Simple function to sum number at last number
function somaAteN(num1 : number){

let result : number = 0;

for(let i = 1; i <= num1; i = i + 1){
result = result + i;  
}

return result;

}

console.log(somaAteN(6)); // 21;


