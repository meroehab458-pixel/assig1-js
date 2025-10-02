// window.alert("hello world");
// document.getElementById("test").innerHTML = "hello world";
// console.log("bye world");
// window.alert("ahaaaa");

// var userName;
// userName = window.prompt(" enter number");
// document.getElementById("test").innerHTML = userName;
// console.log(userName);

// =======================================================
// q1
// var num;
// num = window.prompt(" enter number");
// document.getElementById("test").innerHTML = num;
// console.log(num);

// ======================================================
// q2
// var num;
// num = window.prompt(" enter number");
// if (num % 3 === 0 && num % 4 === 0) {
//   console.log("yes");
// } else {
//   console.log("no");
// }
// ======================================================
// q3
// var num1;
// num1 = window.prompt(" enter first number");
// var num2;
// num2 = window.prompt(" enter seconed number");
// if (num1 > num2) {
//   console.log(num1);
//   document.getElementById("test").innerHTML = num1;
// } else if (num2 > num1) {
//   console.log(num2);
//   document.getElementById("test").innerHTML = num2;
// } else {
//   console.log("err");
// }
// =======================================================
// q4
// var num;
// num = window.prompt(" enter number");

// if (num > 0) {
//   console.log("positive");
//   document.getElementById("test").innerHTML = "positive";
// } else if (num < 0) {
//   console.log("negative");
//   document.getElementById("test").innerHTML = "negative";
// }
// ========================================================
// q5
// var num1;
// num1 = window.prompt( "enter first number");
// var num2;
// num2 = window.prompt( "enter seconed number");
// var num3;
// num3 = window.prompt( "enter third number");

// if (num1 < num2 && num3 < num2) {
//   console.log(num2);
//   document.getElementById("test").innerHTML = num2;
// } else if (num2 < num1 && num1 < num3) {
//   console.log(num1);
//   document.getElementById("test").innerHTML = num1;
// } else if (num1 < num3 && num3 > num2) {
//   console.log(num3);
//   document.getElementById("test").innerHTML = num3;
// }
// =======================================================
// q6
// var num;
// num = window.prompt(" enter number");
// if (num % 2 === 0) {
//   console.log("even");
//   document.getElementById("test").innerHTML = "even";
// } else {
//   console.log("odd");
//   document.getElementById("test").innerHTML = "odd";
// }
// =====================================================
// q8
// var chr;
// chr = window.prompt("enter ur char");
// if (chr === "a" || chr === "u" || chr === "o" || chr === "e" || chr === "i") {
//   console.log("vowel");
//   document.getElementById("test").innerHTML = "vowel";
// } else {
//   console.log("consonant");
//   document.getElementById("test").innerHTML = "consonant";
// }
// =====================================================
// q9
// var num;
// num = window.prompt("enter ur number");
// for (var i = 1; i <= num; i++) {
//   console.log(i);
// }
// ====================================================
// q10
// var num;
// num = window.prompt("enter ur number");
// for (var i = 1; i <= 12; i++) {
//   console.log(num * i);
// }
// ====================================================
// q11
// var num;
// num = window.prompt("enter ur number");
// for (var i = 1; i <= num; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }
// ====================================================
// q12
// var num1;
// num1 = window.prompt("enter first number");

// var num2;
// num2 = window.prompt("enter the power");

// console.log(num1 ** num2);
// document.getElementById("test").innerHTML = num1 ** num2;
// =====================================================
// q12-2 // q14

// var num1, num2, num3, num4, num5;
// (num1 = 95), (num2 = 76), (num3 = 58), (num4 = 90), (num5 = 89);

// var total = 0;
// total = num1 + num2 + num3 + num4 + num5;
// console.log("total marks : ", total);
// var average = 0;
// average = total / 5;
// console.log("Average marks :", average);
// var percentage = 0;
// percentage = (total / 500) * 100;
// console.log("percentage :", percentage, "%");

// //q14

// if (percentage >= 90) {
//   console.log(" Grad A ");
// } else if (percentage >= 80) {
//   console.log(" Grad B ");
// } else if (percentage >= 70) {
//   console.log(" Grad C ");
// } else if (percentage >= 60) {
//   console.log(" Grad D ");
// } else if (percentage >= 40) {
//   console.log(" Grad E ");
// } else if (percentage < 40) {
//   console.log(" Grad F ");
// }

// =========================================================
//q13
// var num;
// num = window.prompt("enter month number");
// if (0 < num && num < 13) {
//   if (num == 4 || num == 6 || num == 9 || num == 11) {
//     console.log("days in month : 30");
//   } else if (num == 2) {
//     console.log("days in month : 28");
//   } else {
//     console.log("days in month : 31");
//   }
// } else if (num > 12) {
//   console.log("enter the correct month number");
// }
// ===========================================================
//switch case
// ===========================================================
//q15
// var num;
// num = 8;

// switch (num) {
//   case 2:
//     console.log("days in month : 29");
//     break;

//   case 4:
//   case 6:
//   case 9:
//   case 11:
//     console.log("days in month : 30");
//     break;
//   case 1:
//   case 3:
//   case 5:
//   case 7:
//   case 8:
//   case 10:
//   case 12:
//  console.log("days in month : 31");
//     break;
//   default:
//     console.log("error");
// }
// ============================================================
// q16
// var chr;
// chr = "d";
// switch (chr) {
//   case "a":
//   case "e":
//   case "o":
//   case "u":
//   case "i":
//     console.log("vowel");
//     break;
//   default:
//     console.log("consonant");
// }
// ==============================================================
// q17

// var num1, num2;
// num1 = 12;
// num2 = 66;
// switch (true) {
//   case num1 > num2:
//     console.log("max number :", num1);
//     break;
//   case num1 < num2:
//     console.log("max number :", num2);
//     break;
//   default:
//     console.log("error");
// }

// ================================================================
// q18
// var num;
// num = 13;
// switch (num % 2) {
//   case 0:
//     console.log("even number");
//     break;
//   case 1:
//     console.log("odd numder");
//     break;
// }
// ================================================================
// q19
// var num;
// num = 0;
// switch (true) {
//   case num > 0:
//     console.log("positive number");
//     break;
//   case num < 0:
//     console.log("negative numder");
//     break;
//   case num == 0:
//     console.log("Zero");
//     break;
// }
// ==================================================================
// q20
// var num1, num2, operator;
// num1 = 12;
// num2 = 0;
// operator = "/";
// switch (operator) {
//   case "+":
//     console.log(num1 + num2);
//     break;
//   case "-":
//     console.log(num1 - num2);
//     break;
//   case "*":
//     console.log(num1 * num2);
//     break;
//   case "/":
//     if (num2 == 0) {
//       console.log("cant divid by zero");
//     } else {
//       console.log(num1 / num2);
//     }

//     break;
// }
