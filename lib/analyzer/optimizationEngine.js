/**
 * Optimization Engine
 * Detects inefficient algorithm patterns and suggests improved implementations.
 * Only activates for O(n²) and O(n³) complexity.
 */

const OPTIMIZATION_RULES = [
    {
        id: 'recursive-fibonacci',
        name: 'Recursive Fibonacci',
        description: 'Detects exponential recursive Fibonacci pattern.',
        test: (code) => /fib\s*\([^)]*-\s*1\)\s*\+\s*fib\s*\([^)]*-\s*2\)/i.test(code),
        improvedComplexity: 'O(n)',
        reason: 'The naive recursive Fibonacci has O(2ⁿ) time complexity due to redundant recomputation of subproblems. Using dynamic programming (memoization or bottom-up iteration) reduces this to O(n) time and O(n) space.',
        optimizedCode: `// Optimized: Dynamic Programming (bottom-up)
// O(n) time, O(1) space
function fibonacci(n) {
  if (n <= 1) return n;
  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) {
    let next = prev + curr;
    prev = curr;
    curr = next;
  }
  return curr;
}

// Alternative: Memoized recursion — O(n) time, O(n) space
function fibMemo(n, memo = {}) {
  if (n <= 1) return n;
  if (memo[n]) return memo[n];
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}`
    },

    {
        id: 'includes-in-loop',
        name: 'Array Search Inside Loop',
        description: 'Detects .includes() or .indexOf() calls used inside a loop.',
        test: (code) =>
            /for\s*\(/.test(code) &&
            /\.(includes|indexOf|find|findIndex)\s*\(/.test(code),
        improvedComplexity: 'O(n)',
        reason: 'Calling .includes() or .indexOf() inside a loop results in O(n²) complexity because each search traverses the full array. Converting the array to a Set enables O(1) lookups, reducing overall complexity to O(n).',
        optimizedCode: `// Before (O(n²)): searching inside a loop
function hasDuplicate(arr, targets) {
  for (let i = 0; i < arr.length; i++) {
    if (targets.includes(arr[i])) return true; // O(n) per iteration
  }
}

// After (O(n)): use a Set for O(1) lookups
function hasDuplicateOptimized(arr, targets) {
  const targetSet = new Set(targets); // Build set once — O(n)
  for (let i = 0; i < arr.length; i++) {
    if (targetSet.has(arr[i])) return true; // O(1) lookup
  }
}`
    },

    {
        id: 'nested-loop-same-array',
        name: 'Nested Loops Over Same Data',
        description: 'Detects two nested for/while loops suggesting O(n²) brute force.',
        test: (code) => {
            const loopCount = (code.match(/\bfor\b|\bwhile\b/g) || []).length;
            return loopCount >= 2 &&
                /for\s*\([^)]*\)\s*\{[^}]*for\s*\(/s.test(code);
        },
        improvedComplexity: 'O(n)',
        reason: 'Nested loops iterating over the same dataset result in O(n²) complexity. Using a Hash Map or Set to track seen elements allows solving the problem in a single pass at O(n) time.',
        optimizedCode: `// Before (O(n²)): brute force nested loop
function findPair(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) return [i, j];
    }
  }
}

// After (O(n)): HashMap for single-pass lookup
function findPairOptimized(arr, target) {
  const seen = new Map(); // value → index
  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];
    if (seen.has(complement)) return [seen.get(complement), i];
    seen.set(arr[i], i);
  }
}`
    },

    {
        id: 'triple-nested-loop',
        name: 'Triple Nested Loops (O(n³))',
        description: 'Detects three nested loops suggesting cubic complexity.',
        test: (code) => {
            const loopCount = (code.match(/\bfor\b|\bwhile\b/g) || []).length;
            return loopCount >= 3;
        },
        improvedComplexity: 'O(n²)',
        reason: 'Triple nested loops produce O(n³) complexity which becomes extremely slow for large inputs. Use sorting + two-pointer technique or hash-based approaches to reduce one loop dimension, achieving O(n²) or better.',
        optimizedCode: `// Before (O(n³)): triple nested brute force
function threeSum(arr, target) {
  const results = [];
  for (let i = 0; i < arr.length; i++)
    for (let j = i + 1; j < arr.length; j++)
      for (let k = j + 1; k < arr.length; k++)
        if (arr[i] + arr[j] + arr[k] === target)
          results.push([arr[i], arr[j], arr[k]]);
  return results;
}

// After (O(n²)): sort + two-pointer
function threeSumOptimized(arr, target) {
  arr.sort((a, b) => a - b); // O(n log n)
  const results = [];
  for (let i = 0; i < arr.length - 2; i++) {
    let left = i + 1, right = arr.length - 1;
    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];
      if (sum === target) {
        results.push([arr[i], arr[left], arr[right]]);
        left++; right--;
      } else if (sum < target) left++;
      else right--;
    }
  }
  return results;
}`
    }
];

/**
 * Main export: Analyze code for optimization opportunities.
 * @param {string} code - The source code to analyze
 * @param {string} complexity - The detected BigO complexity string (e.g. "O(n²)")
 * @returns {object|null} Optimization suggestion, or null if not applicable
 */
export function getOptimization(code, complexity) {
    if (!code || !complexity) return null;

    // Normalize complexity string for comparison
    const normalized = complexity
        .toLowerCase()
        .replace(/\s/g, '')
        .replace('²', '^2')
        .replace('³', '^3')
        .replace('2^n', '2^n'); // keep exponential as-is

    const isHighComplexity =
        normalized.includes('n^2') ||
        normalized.includes('n²') ||
        normalized.includes('n^3') ||
        normalized.includes('n³') ||
        /o\(n2\)/i.test(normalized) ||
        /o\(n3\)/i.test(normalized) ||
        normalized.includes('2^n') ||   // Exponential — Fibonacci
        normalized.includes('recursive');

    if (!isHighComplexity) return null;

    // Test each rule in priority order
    for (const rule of OPTIMIZATION_RULES) {
        if (rule.test(code)) {
            return {
                ruleId: rule.id,
                ruleName: rule.name,
                improvedComplexity: rule.improvedComplexity,
                reason: rule.reason,
                optimizedCode: rule.optimizedCode
            };
        }
    }

    // High complexity detected but no specific pattern matched — give generic guidance
    return {
        ruleId: 'generic-high-complexity',
        ruleName: 'High Complexity Detected',
        improvedComplexity: 'Potentially O(n log n) or O(n)',
        reason: 'The code contains nested loops or recursive patterns that result in high time complexity. Consider using sorting algorithms, hash maps, sets, two-pointer techniques, or divide-and-conquer strategies to reduce complexity.',
        optimizedCode: `// General optimization strategies:

// 1. Replace nested loops with a HashMap — O(n)
const lookup = new Map();
for (const item of arr) lookup.set(item.id, item);

// 2. Use sorting + binary search — O(n log n)
arr.sort((a, b) => a - b);

// 3. Two-pointer technique for sorted arrays — O(n)
let left = 0, right = arr.length - 1;
while (left < right) {
  // ... process based on condition
  left++; right--;
}

// 4. Memoize recursive calls — O(n)
const memo = {};
function solve(n) {
  if (memo[n] !== undefined) return memo[n];
  memo[n] = solve(n - 1) + solve(n - 2);
  return memo[n];
}`
    };
}
