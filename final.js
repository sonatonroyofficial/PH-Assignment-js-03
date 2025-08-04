/** Problem -01 ( Divide the Asset ) */
var area = 2060;
//write your code here

var TwoBrother = area / 2;

console.log(TwoBrother);


/** Problem -02 ( Cycle or Laptop ) */
var money = 45000;
//write your code here
if (money >= 45000) {
    console.log("Laptop");
}
else if (money >= 10000) {
    console.log("Cycle");
}
else if (money >= 9999)
    console.log("Chocolate");



/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
// d mean Day
for (var d = 1; d <= lastDay; d++) {
  if (d % 3 === 0) {
    console.log(d + " - medicine");
  } else {
    console.log(d + " - rest");
  }
}


/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
if (fileName.startsWith("#")) {
    console.log("Store");
} else if (fileName.endsWith(".pdf") 
    || fileName.endsWith(".docx")) {
    console.log("Store");
} else {
    console.log("Delete");
}



/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
var email = student.name + student.roll + "." + student.department + "@ph.ac.bd";
console.log(email);



/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

for (var i = 1; i <= experience; i++) {
    startingSalary += startingSalary * 0.05;
}

console.log(startingSalary.toFixed(2));