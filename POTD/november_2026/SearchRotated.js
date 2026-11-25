//46. Search in rotated sorted array-I

function search(nums, k) {
  const len = nums.length;
  let left = 0,
    right = len - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === k) {
      return mid;
    } else if (nums[left] <= nums[mid]) {
      if (nums[left] <= k && k < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (nums[right] >= k && k > nums[mid]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  return -1;
}

const nums = [
  58, 64, 76, 77, 91, -91, -89, -75, -74, -71, -66, -53, -47, -34, -33, -28,
  -25, -15, -12, -7, -2, 0, 13, 20, 21, 33, 34, 56,
];
k = -71;

const result = search(nums, k);

console.log(result);
