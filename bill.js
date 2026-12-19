//bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

// Convert text to a number

const bill = Number(billText);

//Find the Leftover amount
const leftover = bill % friends;

//calculate each friend's whole share;
const share = (bill - leftover) / friends;

//Check is freinds number is even or odd
const isEven = friends % 2 === 0;
const isOdd = friends % 2 !== 0;

//checkis wallet haz enough money
const canPay = wallet >= share && bill >0;

//Check the bill amount
const isBillCorrect = bill === 87;

//Convert text to a number
console.log(Number("ten"));

//Nan appears because "ten" cannot be converted a number.

console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Is even:", isEven);
console.log("Is odd;", isOdd);
console.log("Can everyone pay:", canPay);
console.log("Is bill correct:", isBillCorrect);

