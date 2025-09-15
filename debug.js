function factorial(n) {
  if (n < 0) throw new Error("n debe ser >= 0");
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

function main() {
  const nums = [3, 4, 5];
  nums.forEach(n => {
    console.log("factorial de", n, "es", factorial(n));
  });
}

main();