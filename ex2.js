function logWinners(gold,silver,bronze, ...everyoneElse){
    console.log(`Gold Medal:${gold}`);
    console.log(`Silver Medal:${silver}`);
    console.log(`Bronze Medal:${bronze}`);
    console.log(`Thanks you to all  participants: ${everyoneElse}`)
       
}
const participants=[
  "Alice",
  "Bob",
  "Charlie",
  "Dany",
  "Eng",
  "Din"
];
logWinners(...participants);
    
