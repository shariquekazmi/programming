// Reverse an Array: Return a new array with the elements in reverse order (bonus: reverse it in-place by swapping elements).

function arrayReverse(arr: number[]) {
  if (!arr.length) {
    console.log("Array length is 0, hence no Min or Max");
    return null;
  }

  if (typeof arr[0] !== "number" || Number.isNaN(arr[0])) {
    console.log("Array contains characters other than numbers");
    return null;
  }

  //! Reversed using For loop
  //   let reversed: number[] = [];
  //   arr.reverse();

  //   for (let i = arr.length - 1; i >= 0; i--) {
  //     reversed.push(arr[i]);
  //   }

  //   console.log("Original Array:", arr, "\n", "reversed Array:", reversed);
  //   return reversed;

  //   !Reversed using while loop

  let start = 0;
  let end = arr.length - 1;

  while (start < end) {
    let temp = arr[start];
    arr[start] = arr[end];
    arr[end] = temp;

    start++;
    end--;
  }

  console.log(arr);
  return arr;
}

arrayReverse([1, 4, 0, -9, 2, 6]);
