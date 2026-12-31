// Check if Sorted: Return true if an array is sorted in ascending order (e.g.,[1,2,2, 5] ), and false otherwise.

function checkSorted(arr: number[]) {
  if (!arr.length) {
    console.log("Array length is 0, hence no Min or Max");
    return null;
  }

  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== "number" || Number.isNaN(arr[i])) {
      console.log("Array contains characters other than numbers");
      return null;
    }

    if (arr[i] > arr[i + 1]) {
      console.log("Array is not sorted:", arr);
      return false;
    }
  }

  console.log("Array is sorted:", arr);
  return true;
}

checkSorted([1, 2, 3, 3, 4]);
