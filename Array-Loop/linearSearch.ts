// Linear Search: Given an array and a target number, return the index of exists, or -1 if it doesn't.

function linearSearch(arr: number[], target: number) {
  if (!arr.length) {
    console.log("Array length is 0, hence no Min or Max");
    return -1;
  }

  if (typeof arr[0] !== "number" || Number.isNaN(arr[0])) {
    console.log("Array contains characters other than numbers");
    return -1;
  }

  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== "number" || Number.isNaN(arr[i])) {
      console.log("Array contains characters other than numbers");
      return -1;
    }

    if (arr[i] === target) {
      console.log(i);
      return i;
    }
  }
  return -1;
}

linearSearch([1, 9, 8, 4, -2, 0], -2);
