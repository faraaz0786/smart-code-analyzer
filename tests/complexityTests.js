const complexityTests = [
    {
        name: "Nested Loop Matrix Traversal",
        language: "javascript",
        expectedComplexity: "O(n²)",
        description: "Two nested loops iterating over matrix",
        code: `function matrixTraversal(matrix){
  for(let i=0;i<matrix.length;i++){
    for(let j=0;j<matrix[i].length;j++){
      console.log(matrix[i][j])
    }
  }
}`
    },
    {
        name: "Binary Search",
        language: "java",
        expectedComplexity: "O(log n)",
        description: "Divides search space in half each iteration",
        code: `public int binarySearch(int[] arr, int target){
  int left = 0;
  int right = arr.length - 1;

  while(left <= right){
    int mid = (left + right) / 2;

    if(arr[mid] == target){
      return mid;
    }

    if(arr[mid] < target){
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}`
    },
    {
        name: "Triple Nested Loop",
        language: "cpp",
        expectedComplexity: "O(n³)",
        description: "Three nested loops scaling cubically",
        code: `void tripleLoop(int n){
  for(int i=0;i<n;i++){
    for(int j=0;j<n;j++){
      for(int k=0;k<n;k++){
        cout << i << j << k;
      }
    }
  }
}`
    },
    {
        name: "Linear Search",
        language: "python",
        expectedComplexity: "O(n)",
        description: "Single loop iterating linearly over array",
        code: `def linear_search(arr, target):
  for i in range(len(arr)):
    if arr[i] == target:
      return True
  return False`
    },
    {
        name: "Fibonacci Recursion",
        language: "javascript",
        expectedComplexity: "O(2^n)",
        description: "Un-memoized branching recursion",
        code: `function fib(n){
  if(n <= 1){
    return n
  }

  return fib(n-1) + fib(n-2)
}`
    },
    {
        name: "n log n Pattern",
        language: "python",
        expectedComplexity: "O(n log n)",
        description: "Outer linear loop with inner logarithmic loop",
        code: `def nlogn_example(n):
  for i in range(n):
    j = 1
    while j < n:
      j *= 2`
    }
];

module.exports = { complexityTests };
