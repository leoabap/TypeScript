// Switch case command in TypeScript - Month description examples;

let month : number = 2;

if( month == 1){
    console.log("Jan.");
} else if (month == 2){
    console.log("Feb.");
}

// Switch
switch (month){
    case 1:
        console.log("Jan.");
        break;
    case 2:
        console.log("Feb.");
        break;
    default:
        console.log("Not Valid!");
        break;

}
