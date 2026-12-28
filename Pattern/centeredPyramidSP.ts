// Centered Pyramid: Given n = 4, print a centered pyramid of stars using leading spaces
// (row 1 has 1 star, row 2 has 3 stars, row 3 has 5 stars, row 4 has 7 stars).

async function centeredPyramid(n: number) {
  if (n < 1 || !Number.isInteger(n))
    console.log(
      "Passed argument is not a natural number, hence cannot be printed in star pattern",
    );

  for (let i = 1; i <= n; i++) {
    let pattern = "";
    for (let j = 1; j <= n - i; j++) {
      pattern += " ";
    }
    for (let k = 1; k <= 2 * i - 1; k++) {
      pattern += "*";
    }
    console.log(pattern);
  }

  //First pass space in leading n-i then add star (2*i)-1
}

// if n is 3, space to add becomes 2,1,0
//if n is 5, space to add becomes 4, 3, 2, 1, 0

// When n is 4
//   . . . *
//   . . * * *
//   . * * * * *
//   * * * * * * *

centeredPyramid(4);
