// Solid Square: Given n = 4, print a 4 × 4 grid of *.

async function solidSquare(n: number) {
  if (n < 1 || !Number.isInteger(n))
    console.log(
      "Passed argument is not a natural number, hence cannot be printed in star pattern",
    );

  for (let i = 0; i < n; i++) {
    let star = "";
    for (let j = 0; j < n; j++) {
      star += "*";
    }
    console.log(star);
  }
}

solidSquare(6);
