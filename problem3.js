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