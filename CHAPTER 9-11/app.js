// CHAPTER 9-11 
// ANSWER 1 
var usercity = prompt("WRITE THE CITY");
if(usercity== "karachi"){
    alert("WELCOME TO THE CITY OF LIGHTS");
}else{
    alert("MOVE TO KARACHI")
}
// ANSWER 2
var usercity = prompt("WRITE THE GENDER");
if(usercity== "male" || "Male"){
    alert("GOOD MORNING SIR");
}else{
    alert("GOOD MORNING MA'AM")
}
// ANSWER 3
var usercolor = prompt("ENTER TRAFFIC SIGNAL COLOR");
if(usercolor== "Red" ||usercolor== "red"){
  alert("Must Stop")
}
else if(usercolor== "Yellow" ||usercolor== "yellow"){
    alert("Ready To Move")
}
else if(usercolor== "Green" ||usercolor== "green"){
    alert("Move Now")
}
else{
    alert("INVALID COLOR")
}
// ANSWER 4 
var userfuel = +prompt("WRITE THE FUEL ...IN LITRES");
if(userfuel <= "0.25"){
   alert("Please Refill The Fuel In Your Car")
}
else{
    alert("GOOD KEEP MOVING")
}
// ANSWER 5(a) 
var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}
 // ANSWER 5(b)  
var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}
else{
    alert("IT IS WRONG")
}
// ANSWER 5(c) 
var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}
// ANSWER 5(d)
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
// ANSWER 5(e) 
  if (true){
alert("True");
}
if (false){
alert("False");
}
// ANSWER 5(f) 
if("car" < "cat"){
alert("car is smaller than cat");
}
// ANSWER 6 
var userresult = prompt("WRITE DOWN THE MARKS YOU GOT OUT OF 500");
var marksheetHeading = "<h1><b>MARK SHEET</b></h1>";
var totalmarksHeading = "TOTAL MARKS= 500";
var totalMarks = "500";
var marksobtainedHeading = "MARKS OBTAINED= "+ userresult;
var marksObtained = userresult;
var percentage = marksObtained / totalMarks;
var percentageHeading = "PERCENTAGE= ";
var multiply = percentage * 100;
document.write(marksheetHeading,"<br><br>",totalmarksHeading,"<br>",marksobtainedHeading,"<br>",percentageHeading,multiply,"<br>")

if(multiply>= 90 && multiply<= 100){
    document.write("GRADE: A* <br> REMARKS: YOU ARE EXCELLENT")
}
else if(multiply>= 80 && multiply<= 90){
    document.write("GRADE: A <br> REMARKS: YOU ARE SUPERB")
}
else if(multiply>= 70 && multiply<= 80){
  document.write("GRADE: B <br> REMARKS: YOU NEED TO IMPROVE")
}
else if(multiply>= 60 && multiply<= 70){
    document.write("GRADE: C <br> REMARKS: YOU DID VERY BAD")
}
else if(multiply>= 50 && multiply<= 60){
    document.write("GRADE: D <br> REMARKS: NEED ALOT OF PRACTICE")
}
else if(multiply>= 40 && multiply<= 50){
    document.write("GRADE: E <br> REMARKS: YOU DID WORST")
}
else{
    document.write("YOU ARE FAIL!")
}
// ANSWER 7 AND 8 AND 9
var secNumber = 8; 
var userGuess = prompt("GUESS THE SECRET NUMBER FROM 1-10");
if(userGuess==secNumber){
  alert("BINGO! YOU HAVE GUESSED RIGHT")
}
else if(userGuess== "7" || userGuess== "9"){
  alert("CLOSE ENOUGH TO THE NUMBER")
}
else{
    alert("TRY ONE MORE TIME \n HINT: THE NUMBER IS EVEN AND IT IS NOT DIVISABLE BY 3")
}
// ANSWER 10
var userTemperature = +prompt("WRITE THE CURRENT TEMPERATURE OF YOUR CITY" );
if(userTemperature== 40){
    alert("IT IS TOO HOT OUTSIDE")
} 
else if(userTemperature== 30){
alert("THE WEATHER TODAY IS NORMAL")
}
else if(userTemperature== 20){
alert("TODAY WEATHER IS COOL")
}
else if(userTemperature== 10){
alert("OMG! TODAY WEATHER IS SO COOL")
}
else{
    alert("TRY AGAIN")
}
// ANSWER 11
var userNumber1 = +prompt("WRITE ANY NUMBER FOR CALCULATION");
var userNumber2 = +prompt("WRITE ONE MORE NUMBER FOR CALCULATION");
var userCalculation = prompt("WRITE WHAT CALCULATION DO YOU WANT TO DO");
if(userCalculation== "/"){
 alert(userNumber1/userNumber2)
}
else if(userCalculation== "*"){
 alert(userNumber1*userNumber2)
}
else if(userCalculation== "+"){
 alert(userNumber1+userNumber2)
}
else if(userCalculation== "-"){
 alert(userNumber1-userNumber2)
}
else{
    alert("ERROR! TRY AGAIN")
}