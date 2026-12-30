// Simple counter for vowels and identify letters for count++;
let wordForCount : string = "Leonardo Nobre";
let count_vowel : number = 0;
for(let i = 0; i <= wordForCount.length; i++){
if(wordForCount[i] == 'a' || wordForCount[i] == 'e' || wordForCount[i] == 'i' || wordForCount[i] == 'o' || wordForCount[i] == 'u' ){
count_vowel++;
}
}
console.log(count_vowel);
