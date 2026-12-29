//  Find Max and Min: Return both the largest and smallest number in an array in a single loop.

function arrayMaxMin(arr: number[]) {
  if (!arr.length) {
    console.log("Array length is 0, hence no Min or Max");
    return 0;
  }

  if (typeof arr[0] !== "number" || Number.isNaN(arr[0])) {
    console.log("Array contains characters other than numbers");
    return null;
  }
  let max = arr[0];
  let min = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== "number" || Number.isNaN(arr[i])) {
      console.log("Array contains characters other than numbers");
      return 0;
    }
    if (arr[i] > max) {
      max = arr[i];
    } else if (arr[i] < min) {
      min = arr[i];
    }
  }

  console.log({ max, min });
  return { max, min };
}

arrayMaxMin([2, 4, 1, 8, 7, 0, 900]);
