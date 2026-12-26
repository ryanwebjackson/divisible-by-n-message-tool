var Constants = require('./Constants.js');

// Main function / tool method
function DivideProblem(num, rules) {
  var result = "";

  // Check the N-rules:
  for (var i = 0; i < defaultRules.length; i++) {
    if (num % defaultRules[i].n === 0) {
      result += defaultRules[i].message;
    }
  }

  if (!result) {
    result += num + Constants.MSG_NON_DIV;
  }

  return result.trim();
}

var defaultRules = [
  { n: 3, message: "Was divisble by 3." },
  { n: 5, message: "Was divisble by 5." }
];

// Runner script
for (var i = 1; i < 101; i++) {
  console.log(DivideProblem(i, defaultRules));
}
