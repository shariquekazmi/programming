function maxSubArray(nums: number[]) {
  if (!nums.length) return 0;

  let globalMax = nums[0];
  let currentMax = nums[0];

  for (let i = 0; i < nums.length; i++) {
    if (currentMax < 0) {
      currentMax = nums[i];
    } else {
      currentMax += nums[i];
    }

    if (currentMax > globalMax) {
      globalMax = currentMax;
    }
  }

  return globalMax;
}

maxSubArray([2, -3, 5, 6, 0, -9, 8, 11]);
