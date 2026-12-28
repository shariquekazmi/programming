// Inverted Right-Angled Triangle: Given n = 4, print n stars on row 1, n − 1 on row 2, down to 1 star on the last row

async function pattern(n: number) {
  if (n < 1 || !Number.isInteger(n))
    console.log(
      "Passed argument is not a natural number, hence cannot be printed in star pattern",
    );

  for (let i = n; i > 0; i--) {
    let star = "";
    for (let j = 0; j < i; j++) {
      star += " *";
    }
    console.log(star);
  }
}

pattern(1);
