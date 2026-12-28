// Sum of Elements: Given an array of numbers, return their total sum.

function arraySum(arr: number[]) {
  if (!arr.length) {
    console.log("Array is empty");
    return 0;
  }

  if (!arr.every((item) => typeof item === "number" && !Number.isNaN(item))) {
    console.log("Array contains characters other than numbers");
    return 0;
  }

  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  console.log(sum);
  return sum;
}

arraySum([10, 2, 3, 5]);
