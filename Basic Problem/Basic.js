//  basic problem1  : sum of the two Number

function sum(a, b) {
    if(a >= -1000 && b <= 1000) // check the number is bwtn -1000 to 1000
    {
        console.log(a + b);
    }
}
module.exports = {sum}

// basic problem2 : greet the user

function greet(name, age) {
    if ((name.length !== 0 && name.length <= 100 && (age >= 0 && age < 120))) {

        console.log(`Hello ${name} you are ${age} years old.`);
    }
}

module.exports = { greet };

// basic problem3 : swapping of the two number

function swapNumbers(a, b) {
  if ((a >= -2147483648 && a <= 2147483647)  && b >= -2147483648  && b <= 2147483647 ) // negative and postive interger checking
    {
    [a,b] = [b ,a]
    return [a , b]
}
}
module.exports = {swapNumbers}

// basic problem4 : calculating compound interest

function calculateCompoundInterest(P, r, t, n) {
    if ((P > 0 && P <= 10 ** 7) && (r > 0 && r <= 20) && (t > 0 && t <= 100) && (n >= 1 && n <= 365)) 
    {
        let a = P * (1 + r / n) ** (n * t);
        let CI = a - P;
       return (CI.toFixed(2));
    }
}
module.exports = { calculateCompoundInterest };

// basic problem5 : calculate area of traiangle using heron's formula

function calculateTriangleArea(a, b, c) {
    let semi_perimeter = (a + b + c) / 2;
    let area = Math.sqrt(semi_perimeter*((semi_perimeter-a)*(semi_perimeter-b)*(semi_perimeter-c))).toFixed(2);

    return area;
}
module.exports = { calculateTriangleArea };











