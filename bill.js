// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const share = (bill - leftover) / friends;
const isFriendsEven = friends % 2 === 0;
console.log("isFriendsEven:", isFriendsEven);

const canPay = wallet >= share && friends > 0;
console.log("canPay:",canPay);

console.log(Number("ten"));
