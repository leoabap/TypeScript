// Calculate for average in a test and show a grade of student;

let n1: number = 5;
let n2: number = 7;
let n3: number = 8;
let n4: number = 6;

let media : number = ( n1 + n2 + n3 + n4 ) / 4;

if(media >= 6){
console.log(`Parabéns, você foi aprovado! Sua média final é de ${media}`);
}else{
console.log(`Infelizmente você não atingiu a média mínima, sua média foi de ${media}`);
}
