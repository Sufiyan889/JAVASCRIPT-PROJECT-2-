// CHAPTER 11-13
// ANSWER 1
var userInput = prompt("WRITE ANYTHING ANY WORD IN LOWERCASE ANY WORD IN UPPERCASE OR ANY NUMBER");
if(userInput>= 48 && userInput<= 57){
   alert("IT IS A NUMBER")
}
else if(userInput>= 65 && userInput<= 90){
  alert("It Is a UpperCase word")
}
else if(userInput>=97 && userInput<= 122){
   alert("It Is a LowerCase word")
}
else{
    alert("YOU HAVE ENTERED WRONG NUMBER")
}
// ANSWER 2
var usernum1 = +prompt("WRITE ANY FIRST NUMBER");
var usernum2 = +prompt("WRITE ANY SECOND NUMBER");
if(usernum1>=usernum2){
 alert(usernum1+ " IS LARGER THAN THE OTHER")
}
else if(usernum1<=usernum2){
 alert(usernum2+ " IS LARGER THAN THE OTHER")
}
else{
    alert("BOTH ARE EQUALL")
}
// ANSWER 3
var userNegorPostnumber = +prompt("WRITE THE NUMBER IN NEGATIVE, POSITIVE OR ZERO");
if(userNegorPostnumber>= 0){
    alert("IT IS POSITIVE NUMBER")
}
else if(userNegorPostnumber<= 0){
 alert("IT IS NEGATIVE NUMBER")
}
else if(userNegorPostnumber== 0){
 alert("IT IS ZERO")
}
else{
    alert("YOU ENTERED THE WRONG NUMBER")
}
// ANSWER 5
var correctPassword = "password123@";
var userguess = prompt("ENTER THE CORRECT PASSWORD YOU HAVE ONLY 2 ATTEMPTS").toLowerCase();
if(userguess==correctPassword){
  alert("GOOD JOB! YOU HAVE CRACKED IT")
}
else if(userguess== ""){
  alert("WRITE THE PASSWORD")
}
else{
    alert("BETTER LUCK NEXT TIME")
}
// ANSWER 6
 var userHour = +prompt("ENTER THE HOUR");
if(userHour<= 18.00 || userHour<= 18){
    alert("GOOD DAY....")
}
else if(userHour>= 18.00 || userHour<= 18){
    alert("GOOD EVENING......")
}
else{
    alert("ERROR")
}
// ANSWER 7
var userClock = +prompt("WRITE THE HOUR BUT IN 24 HOUR CLOCK");
if(userClock== 13.00 || userClock== 13){
    alert("1pm")
}
else if(userClock== 14.00 || userClock== 14){
    alert("2pm")
}
else if(userClock== 15.00 || userClock== 15){
    alert("3pm")
}
else if(userClock== 16.00 || userClock== 16){
    alert("4pm")
}
else if(userClock== 17.00 || userClock== 17){
    alert("5pm")
}
else if(userClock== 18.00 || userClock== 18){
    alert("6pm")
}
else if(userClock== 19.00 || userClock== 19){
    alert("7pm")
}
else if(userClock== 20.00 || userClock== 20){
    alert("8pm")
}
else if(userClock== 21.00 || userClock== 22){
    alert("9pm")
}
else if(userClock== 22.00 || userClock== 23){
    alert("10pm")
}
else if(userClock== 23.00 || userClock== 23){
    alert("11pm")
}
else{
    alert("ERROR")
}