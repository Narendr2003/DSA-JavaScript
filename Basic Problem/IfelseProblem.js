// problem 1 : print the biggest number among two

let num1 = Number(prompt("Enter the a :"));
let num2 = Number(prompt("Enter the b :"));

if(num1 > num2) console.log(num1);
else console.log(num2);

// problem 2 : check the given input is an odd or even

let num = Number(prompt("Enter the number to check :"));

if(num % 2 == 0) console.log(`The given number is : ${num} an Even`)
else console.log(`The given number is : ${num} an odd`)    

// problem 3 : Print the greatest number among the three number

let num1 = Number(prompt("Enter the number1 :"));
let num2 = Number(prompt("Enter the number2 :"));
let num3 = Number(prompt("Enter the number 3 :"));

if(num1 > num2 && num1 > num3 ) console.log(num1);
else if (num2 > num1 && num2 > num3) console.log(num3);
else console.log(num3);

// problem 4 : check the given year is leap year or not

let year = Number(prompt("Enter the year for checking"));

if((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) console.log(`${year} is a leap year`)
else console.log(`${year} is not a leap year`);

// problem 5 : Discount problem

let amount = Number(prompt("Enter the amount of Purchase"));
let dis;

if(amount >= 1  && amount <= 5000 ) dis= 0;
else if( amount > 5000 && amount <= 7000 ) dis = 5;
else dis = 10;

console.log(`payable amount is ${amount- (amount*dis/100)}`);

// problem 6 : electricity problem 

let unit = Number(prompt("Enter the amount of the unit :"));
let bill = 0;

if(unit > 400){
    bill = bill + ((unit - 400) * 13)
    unit = 400;
}
if(unit > 200 && unit <= 400){
    bill = bill + ((unit - 200)* 8);
    unit = 200;
}
if(unit > 100 && unit <= 200){
    bill = bill + (unit - 100) * 6;
    unit = 100;
}

console.log(bill = bill + (unit * 4.2));


// problem : count number of days in a year

let year = Number(prompt("Enter the year:"));
let month = Number(prompt("Enter the month:"));
let days = 0;

if(month == 2 ){
    if((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)){
        days = 29;
    }
    else days = 28;
}
else if (month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10 || month == 12)  days = 31; 
else day = 30

console.log(days);

