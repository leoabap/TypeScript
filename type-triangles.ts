let sideOne: number = 10;
let sideTwo: number = 10;
let sideThree: number = 5;

if(sideOne == sideTwo && sideOne == sideThree ){
console.log("This triangle has all sides equal; therefore, it is equilateral.");
}else if(sideOne == sideTwo && sideOne != sideThree){
console.log("This triangle has two equal sides; therefore, it is isosceles.");
}else{
console.log("This triangle has no equal sides; therefore, it is scalene.");
}
