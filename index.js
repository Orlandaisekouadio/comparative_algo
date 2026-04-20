// ===== INPUT =====
const tasks = [
  { start: 1, end: 3 },
  { start: 2, end: 5 },
  { start: 4, end: 6 },
  { start: 6, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 10 },
];

// ===== GREEDY (Optimal Interval Scheduling) =====
function greedyMaxTasks(tasks) {
  const sorted = [...tasks].sort((a, b) => a.end - b.end);

  let result = [];
  let lastEnd = -Infinity;

  for (let task of sorted) {
    if (task.start >= lastEnd) {
      result.push(task);
      lastEnd = task.end;
    }
  }

  return result;
}

// ===== BRUTE FORCE (All combinations) =====
function bruteForceMaxTasks(tasks) {
  let maxSet = [];

  function isValid(set) {
    for (let i = 0; i < set.length; i++) {
      for (let j = i + 1; j < set.length; j++) {
        if (!(set[i].end <= set[j].start || set[j].end <= set[i].start)) {
          return false;
        }
      }
    }
    return true;
  }

  function backtrack(index, current) {
    if (index === tasks.length) {
      if (isValid(current) && current.length > maxSet.length) {
        maxSet = [...current];
      }
      return;
    }

    // include
    current.push(tasks[index]);
    backtrack(index + 1, current);
    current.pop();

    // exclude
    backtrack(index + 1, current);
  }

  backtrack(0, []);
  return maxSet;
}

// ===== VALIDATION =====
console.log("Greedy:", greedyMaxTasks(tasks));
console.log("Brute:", bruteForceMaxTasks(tasks));

// ===== PERFORMANCE TEST =====
function generateTasks(n) {
  const arr = [];
  for (let i = 0; i < n; i++) {
    let start = Math.floor(Math.random() * 10000);
    let end = start + Math.floor(Math.random() * 50) + 1;
    arr.push({ start, end });
  }
  return arr;
}

const bigTasks = generateTasks(10000);

console.time("Greedy 10k");
greedyMaxTasks(bigTasks);
console.timeEnd("Greedy 10k");

// WARNING: brute force on 10k is infeasible → exponential explosion
// console.time("Brute 10k");
// bruteForceMaxTasks(bigTasks);
// console.timeEnd("Brute 10k");

// ===== EDGE CASES =====

// 1. All overlapping
const overlapAll = [
  { start: 1, end: 10 },
  { start: 2, end: 9 },
  { start: 3, end: 8 },
];

// 2. No overlap
const noOverlap = [
  { start: 1, end: 2 },
  { start: 2, end: 3 },
  { start: 3, end: 4 },
];

// 3. Same times
const sameTimes = [
  { start: 1, end: 3 },
  { start: 1, end: 3 },
  { start: 1, end: 3 },
];

console.log("Greedy overlapAll:", greedyMaxTasks(overlapAll));
console.log("Greedy noOverlap:", greedyMaxTasks(noOverlap));
console.log("Greedy sameTimes:", greedyMaxTasks(sameTimes));

/*
===== COMPARISON =====

1. Performance
- Greedy: O(n log n) (sorting) + O(n) scan
- Brute force: O(2^n * n^2)
→ Greedy is exponentially faster and scales to large inputs.

2. Maintainability
- Greedy: simple, deterministic, short code
- Brute force: complex recursion, hard to debug
→ Greedy is easier to maintain and scale.

3. Memory
- Greedy: O(n)
- Brute force: O(2^n) recursion tree + subsets
→ Brute force is not viable for large systems.

===== RECOMMENDATION =====

Use the greedy algorithm.

Justification:
- Proven optimal for interval scheduling
- Handles real-time constraints (thousands/sec)
- Predictable performance and low memory usage

Brute force relevance:
- Only for very small datasets (n < 20)
- Useful for validation/testing correctness of other algorithms
*/
