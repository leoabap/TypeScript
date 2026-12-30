// considerations of retirement
// 1 - minimum of 35 years of contribution, OR, if minimum of 15 years contribution AND 65 years olds minimum;
let timeOfContribution : number = 35;
let age: number = 60;

if(timeOfContribution >= 35) {
    console.log("Congratulations, you are now eligible to apply for your retirement.")
}else if (timeOfContribution >= 15 && age >= 65) {
    console.log("Congratulations, you are now eligible to apply for your retirement.")
} else {
    console.log("You do not yet meet the minimum requirements to retire.")
}
