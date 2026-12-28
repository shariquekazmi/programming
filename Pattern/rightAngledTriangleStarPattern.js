//  Right-Angled Triangle: Given n = 4, print 1 star on row 1, 2 stars on row 2, up to n stars on row n.

function star(n) {
  if (!n)
    console.log(
      "Passed argument is not a natural number, hence cannot be printed in star pattern",
    );

  for (let i = 1; i <= n; i++) {
    let pattern = "";
    for (let j = 0; j < i; j++) {
      pattern += " *";
    }
    console.log(pattern);
  }
}

star(0);
