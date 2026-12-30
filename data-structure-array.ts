// Data Structure in Arrays;

let notas : number[] = [10, 8, 7.5, 9.5, 10];
let total_notas : number = 0;

for(let i = 0; i < notas.length; i++){
    total_notas = total_notas + notas[i]; 
}

let media : number = total_notas / notas.length;

console.log(media);
