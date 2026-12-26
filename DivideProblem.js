// Main function / tool method
function DivideProblem(num, rules) {
  var result = "";

  if (num % 3 === 0)
    result += "First";
  if (num % 5 === 0)
    result += " Second";

  if (!result)
    result += num;

  return result.trim();
}

var defaultRules = [
  { n: 3, message: "First" },
  { n: 5, message: "Second" }
];

// Runner script
for (var i = 1; i < 101; i++) {
  console.log(DivideProblem(i, defaultRules));
}
