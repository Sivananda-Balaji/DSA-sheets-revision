//102. Next Greater Element

function nextLargerElement(arr) {
  const len = arr.length;
  const stack = [];
  const ans = new Array(len).fill(-1);
  for (let i = len - 1; i >= 0; i--) {
    while (stack.length > 0 && stack[stack.length - 1] <= arr[i]) {
      stack.pop();
    }
    ans[i] = stack[stack.length - 1] || -1;
    stack.push(arr[i]);
  }
  return ans;
}

const arr = [1, 3, 2, 4];

const result = nextLargerElement(arr);

console.log(result);
