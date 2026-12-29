// Number Triangle: Given n = 4, print 1 on row 1, 1 2 on row 2, 1 2 3 on row 3, 1 2 3 4 on row 4

async function numberPattern(n: number) {
  if (n < 1 || !Number.isInteger(n))
    console.log(
      "Passed argument is not a natural number, hence cannot be printed in star pattern",
    );

  for (let i = 1; i <= n; i++) {
    let star = "";
    for (let j = 1; j <= i; j++) {
      star += `${" " + j}`;
    }
    console.log(star);
  }
}

numberPattern(0);
