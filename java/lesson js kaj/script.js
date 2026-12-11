console.log("Select An Option  : \n1. Add  \n2. Substract \n3. Multiply  \n4.divide");

var num1 =prompt("Enter First Number : ");
var num2 = prompt("Enter Second Number : ");
var option = prompt("Choice a Operation : ");
var result = null;


var num1 = parseInt(prompt("Enter first number"));
var num2 = parseInt(prompt("Enter second number"));
var option = parseInt(prompt("Enter option"));



var num1Con= isNaN(num1);
var num2Con= isNaN(num2);
var optionCon=isNaN(option);


if(num1Con || num2Con || optionCon){
    console.log("Invalid Input");

}
else{
switch(option){
    case 1 :
          result= num1 + num2;
    break;
case 2:
          result= num1 - num2;
    break; 
case 3:
        result= num1 * num2;
    break;
case 4:
        result= num1 / num2;
    break;

}
if (result == null){
console.log("No Result")}
else{
    console.log("Result : " + result);
}

}
