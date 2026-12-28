// Hollow Square: Given n = 5, print a 5 × 5 square where only the border is * and the inside is spaces.

async function hollowSquare(n: number) {
  if (n < 1 || !Number.isInteger(n))
    console.log(
      "Passed argument is not a natural number, hence cannot be printed in star pattern",
    );

  for (let i = 1; i <= n; i++) {
    let star = "";
    for (let j = 1; j <= n; j++) {
      if (i === 1 || i === n || j === 1 || j === n) {
        star += " *";
      } else {
        star += "  ";
      }
    }
    console.log(star);
  }
}

hollowSquare(10);
