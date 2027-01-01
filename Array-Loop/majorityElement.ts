function majorityElement(nums: number[]) {
  let count = 0;
  let candidate = 0;
  for (let i = 0; i < nums.length; i++) {
    if (count === 0) {
      candidate = nums[i];
    }

    if (nums[i] === candidate) {
      count++;
    } else {
      count--;
    }
  }
  console.log("count:", candidate);
  return candidate;
}

majorityElement([7, 0, 1, 4, 5]);
