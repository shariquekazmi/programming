// Count Even and Odd: Return how many even numbers and how many odd numbers are in an array.

function countEvenOdd(arr: number[]) {
  if (!arr.length) {
    console.log("Array length is 0, hence no Min or Max");
    return null;
  }

  if (typeof arr[0] !== "number" || Number.isNaN(arr[0])) {
    console.log("Array contains characters other than numbers");
    return null;
  }

  let even = 0;
  let odd = 0;

  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== "number" || Number.isNaN(arr[i])) {
      console.log("Array contains characters other than numbers");
      return null;
    }

    if (arr[i] % 2 === 0) {
      console.log(arr[i]);
      even++;
    } else {
      odd++;
    }
  }
  console.log(even, odd);
  return { even, odd };
}

countEvenOdd([9, 8, 3, 5, 6, 1, 2, 0, -1, -2]);
