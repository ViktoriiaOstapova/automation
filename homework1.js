var result1 = 'number' + 3 + 3; //number33, concatenation. 
//'number' is a string
// + 3 converted into strign (implicit type coercion) and joined together with 'number' string = 'number3'
// + 3 converted into string (implicit type coercion) and joined together with 'number3' = 'number33'
console.log(result1);

var result2 = null + 3; //3, implicit type coercion and addition
// null is converted into number = 0
// arithmetic addition 0 + 3 = 3
console.log(result2);

var result3 = 5 && "qwerty"; //qwerty, logical AND operator
// any non-zero value is truthly so 5 = true
// any non-zero value is truthly so "qwerty" = true
//&& logical AND operator, returns the firts falsy value, or the last (right) value if all are truthy
//"qwerty" is last(right) value is returned
console.log(result3);

var result3 = +'40' + +'2' + "hillel"; // '42hillel',  unary+ coercion and concatenation
// unary+ convert strint to number  +'40' and +'2' are converted into positive numbers
// 40 + 2 = 42 addition
// operator + with a string triggers string concatenation 
// 42 converted into '42' string
// '42' + 'hillel' = '42hillel';
console.log(result3);

var result4 ='10' - 5 === 6; //false, implicit type coercion and strict equality check.
//- operator only works with numbers
// '10' converted into 10 number  
// subtraction 10 - 5 = 5
// strict equality operator compare values 5 === 6 (same type but different values) so return 'false' 
console.log(result4);

var result5 = true + false//1, implicit type coercion and adding 
// true converted into 1
// false converted into 0 
// 1 + 0 = 1
console.log(result5);

var result6 = '4px' - 3; //Nan, failed conversion string into nomber
// - operator expect numbers so js tries to convert '4px' string but fails and return Not a Number
// any operation with NaN results in NaN
// Nan - 3 = NaN
console.log(result6);

var result7 = '4' - 3; //1, implicit type coercion and substruction
//- operator expect numbers so js successfully convert '4' string into 4 number
// then use subtraction 4 - 3 = 1
console.log(result7);

var result8 = '6' + 3 ** 0; //61,  concatenation, exponentiation, implicit type coercion
//exponentiation happens first 3 ** 0 = 1 (any number to the power of 0 = 1)
//'6' is a string, so js converts 1 into strign and concatenation happens
// '6' + '1' = '61'
console.log(result8);

var result9 = 12 / '6'; //2, implicit type coercion and division
// js convert '6' into number 6
// division 12 / 6 = 2
console.log(result9);

var result10 = '10' + (5 === 6); //'10false', concatenation
// strict equality check goes fisrt a
// 5 === 6 = false  (type is the same but different numbers)
// false converted into string 
// concatenation '10' + 'false' = '10false'
console.log(result10);

var result11 = null == ''; //false, no matching coercion rule applies
//js check types (null string) and try to do conversion
//''(empty string) is not converted to null or undefined
// null is not converted to number 
// null == undefined returns false
console.log(result11);

var result12 = 3 ** (9 / 3); //27, exponentiation
// division happens first 9 / 3 = 3
// then exponentiation 3 ** 3 = 27
console.log(result12);

var reuslt13 = !'false' == !!'true'; //false, logical NOT operator and strict equality check
// ! NOT operator converts 'false' string to boolean then reverses it
// any not empty string is truthy so 'false' is converted to true then reversed to false
// !! is douple NOT operator, it converts 'true' string to boolean then reverses it twice 
// !! true is converted to true then reversed to false and reversed again to true
// strict equality check false == true (different boolean values) returns false
console.log(reuslt13);  


var result14 = 0 || '0' && 1; //1, logical OR and AND operators
// && operator has higher precedence than ||
// '0' && 1 is calculated first
// '0' is a non-empty string, so it is truthy, and 1 is also truthy, so the result of '0' && 1 is 1 (the last truthy value)
// then we evaluate 0 || 1
// 0 is falsy, so the result of 0 || 1 is 1 (the first truthy value)
console.log(result14);

var result15 = (+null == false) < 1; //true, implicit type coercion, comparison and less than operator
// +null converts null to 0 (unary plus operator)
// 0 == false is true (0 is falsy and false is falsy, so they are considered equal)
// then we evaluate true < 1
// true is converted to 1 in numeric context, so we compare 1 < 1
// 1 is not less than 1, so the result is false
console.log(result15);  

var result16 = false && true || true; //true, logical AND and OR operators
// && operator has higher precedence than ||
// false && true is calculated first
// false is falsy, so the result of false && true is false (the first falsy value should be returned)
// then we evaluate false || true
// false is falsy, so the result of false || true is true (the first truthy value should be returned)
console.log(result16);

var result17 = false && (false || true); //false, logical AND and OR operators
// OR operator is calculated first because of parentheses
// false || true is true (the first truthy value should be returned)
// then we evaluate false && true
// false is falsy, so the result of false && true is false (the first falsy value should be returned)
console.log(result17);

var result18 = (+null == false) < 1 ** 5;//true, implicit type coercion, comparison, exponentiation and less than operator
// exponentiation happens first 1 ** 5 = 1 (one raised to power of 5 - 1*1*1*1*1 = 1)
// +null converts null to 0 (unary plus operator)
// 0 == false is true (0 is falsy and false is falsy, so they are considered equal)
// then we evaluate true < 1
// true is converted to 1 in numeric context, so we compare 1 < 1
// 1 is not less than 1, so the result is false
console.log(result18);  

