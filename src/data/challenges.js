// Challenge definitions & actual program execution/validation for ACM PRESENTS – THE GLASS BRIDGE CHALLENGE

export const TOTAL_BRIDGE_ROWS = 10;

export const ROW_1_PROGRAM_CODE = `function countValidGroups(tiles, d, m) {
  let count = 0;
  for (let i = 0; i <= tiles.length - m; i++) {
    let sum = 0;
    for (let j = 0; j < m; j++) {
      sum += tiles[i + j];
    }
    if (sum === d) {
      count++;
    }
  }
  return count;
}`;

export function solveRow1(tiles, d, m) {
  if (!Array.isArray(tiles) || typeof d !== 'number' || typeof m !== 'number' || m <= 0 || m > tiles.length) {
    return null;
  }
  let count = 0;
  for (let i = 0; i <= tiles.length - m; i++) {
    let sum = 0;
    for (let j = 0; j < m; j++) {
      sum += tiles[i + j];
    }
    if (sum === d) {
      count++;
    }
  }
  return count;
}

export const ROW_3_PROGRAM_CODE = `function findValidPairs(panels, target) {
  const result = [];
  let left = 0;
  let right = panels.length - 1;
  while (left < right) {
    const sum = panels[left] + panels[right];
    if (sum === target) {
      result.push([panels[left], panels[right]]);
      left++;
      right--;
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return result;
}`;

export function solveRow3(panels, target) {
  if (!Array.isArray(panels) || typeof target !== 'number') {
    return null;
  }
  const result = [];
  let left = 0;
  let right = panels.length - 1;
  while (left < right) {
    const sum = panels[left] + panels[right];
    if (sum === target) {
      if (panels[left] < panels[right]) {
        result.push([panels[left], panels[right]]);
      }
      left++;
      right--;
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return result;
}

export const ROW_4_PROGRAM_CODE = `function applyBridgeOperations(initial, ops) {
  class Node {
    constructor(val) {
      this.val = val;
      this.prev = null;
      this.next = null;
    }
  }
  let head = null;
  let tail = null;
  for (const v of initial) {
    const node = new Node(v);
    if (!head) { head = tail = node; }
    else { tail.next = node; node.prev = tail; tail = node; }
  }
  for (const [type, pos, val] of ops) {
    if (type === 1) {
      const node = new Node(val);
      if (pos === 0) {
        node.next = head;
        if (head) head.prev = node;
        head = node;
      } else {
        let curr = head;
        for (let i = 0; i < pos - 1 && curr; i++) curr = curr.next;
        if (curr) {
          node.next = curr.next;
          node.prev = curr;
          if (curr.next) curr.next.prev = node;
          curr.next = node;
        }
      }
    } else if (type === 2 && head) {
      if (pos === 0) {
        head = head.next;
        if (head) head.prev = null;
      } else {
        let curr = head;
        for (let i = 0; i < pos && curr; i++) curr = curr.next;
        if (curr) {
          if (curr.prev) curr.prev.next = curr.next;
          if (curr.next) curr.next.prev = curr.prev;
        }
      }
    }
  }
  const out = [];
  for (let c = head; c; c = c.next) out.push(c.val);
  return out;
}`;

export function solveRow4(initial, ops) {
  if (!Array.isArray(initial) || !Array.isArray(ops)) return null;
  class Node {
    constructor(val) {
      this.val = val;
      this.prev = null;
      this.next = null;
    }
  }
  let head = null;
  let tail = null;
  for (const v of initial) {
    const node = new Node(v);
    if (!head) {
      head = tail = node;
    } else {
      tail.next = node;
      node.prev = tail;
      tail = node;
    }
  }
  for (const [type, pos, val] of ops) {
    if (type === 1) {
      const node = new Node(val);
      if (pos === 0) {
        node.next = head;
        if (head) head.prev = node;
        head = node;
      } else {
        let curr = head;
        for (let i = 0; i < pos - 1 && curr; i++) curr = curr.next;
        if (curr) {
          node.next = curr.next;
          node.prev = curr;
          if (curr.next) curr.next.prev = node;
          curr.next = node;
        }
      }
    } else if (type === 2 && head) {
      if (pos === 0) {
        head = head.next;
        if (head) head.prev = null;
      } else {
        let curr = head;
        for (let i = 0; i < pos && curr; i++) curr = curr.next;
        if (curr) {
          if (curr.prev) curr.prev.next = curr.next;
          if (curr.next) curr.next.prev = curr.prev;
        }
      }
    }
  }
  const out = [];
  for (let c = head; c; c = c.next) out.push(c.val);
  return out;
}

export const ROW_5_PROGRAM_CODE = `function convertBSTToGreaterTree(root) {
  let runningSum = 0;
  function reverseInorder(node) {
    if (!node) return;
    reverseInorder(node.right);
    runningSum += node.val;
    node.val = runningSum;
    reverseInorder(node.left);
  }
  reverseInorder(root);
  return root;
}`;

export function solveRow5(levelOrder) {
  if (!Array.isArray(levelOrder) || levelOrder.length === 0) return null;
  const nodes = levelOrder.map((v) =>
    v === null || v === undefined ? null : { val: v, left: null, right: null }
  );
  for (let i = 0; i < nodes.length; i++) {
    if (!nodes[i]) continue;
    const leftIdx = 2 * i + 1;
    const rightIdx = 2 * i + 2;
    if (leftIdx < nodes.length) nodes[i].left = nodes[leftIdx];
    if (rightIdx < nodes.length) nodes[i].right = nodes[rightIdx];
  }
  let runningSum = 0;
  function reverseInorder(node) {
    if (!node) return;
    reverseInorder(node.right);
    runningSum += node.val;
    node.val = runningSum;
    reverseInorder(node.left);
  }
  reverseInorder(nodes[0]);
  return nodes.map((n) => (n ? n.val : null));
}

export const ROW_6_PROGRAM_CODE = `function computeTotalArea(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2) {
  const area1 = (ax2 - ax1) * (ay2 - ay1);
  const area2 = (bx2 - bx1) * (by2 - by1);
  const overlapW = Math.max(0, Math.min(ax2, bx2) - Math.max(ax1, bx1));
  const overlapH = Math.max(0, Math.min(ay2, by2) - Math.max(ay1, by1));
  const overlapArea = overlapW * overlapH;
  return area1 + area2 - overlapArea;
}`;

export function solveRow6(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2) {
  const area1 = (ax2 - ax1) * (ay2 - ay1);
  const area2 = (bx2 - bx1) * (by2 - by1);
  const overlapW = Math.max(0, Math.min(ax2, bx2) - Math.max(ax1, bx1));
  const overlapH = Math.max(0, Math.min(ay2, by2) - Math.max(ay1, by1));
  return area1 + area2 - overlapW * overlapH;
}

export const ROW_7_PROGRAM_CODE = `function minimumDeletions(word, k) {
  const freqMap = new Map();
  for (const ch of word) {
    freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
  }
  const freqs = Array.from(freqMap.values());
  let minDel = Infinity;
  for (const base of freqs) {
    let deletions = 0;
    for (const f of freqs) {
      if (f < base) deletions += f;
      else if (f > base + k) deletions += f - (base + k);
    }
    minDel = Math.min(minDel, deletions);
  }
  return minDel === Infinity ? 0 : minDel;
}`;

export function solveRow7(word, k) {
  if (typeof word !== 'string' || typeof k !== 'number') return null;
  const freqMap = new Map();
  for (const ch of word) {
    freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
  }
  const freqs = Array.from(freqMap.values());
  let minDel = Infinity;
  for (const base of freqs) {
    let deletions = 0;
    for (const f of freqs) {
      if (f < base) deletions += f;
      else if (f > base + k) deletions += f - (base + k);
    }
    minDel = Math.min(minDel, deletions);
  }
  return minDel === Infinity ? 0 : minDel;
}

export const ROW_8_PROGRAM_CODE = `function sumDistance(nums, s, d) {
  const MOD = 1000000007n;
  const pos = nums.map((x, i) => BigInt(x) + BigInt(s[i] === 'R' ? d : -d));
  pos.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  let ans = 0n;
  let prefix = 0n;
  for (let i = 0; i < pos.length; i++) {
    ans = (ans + pos[i] * BigInt(i) - prefix) % MOD;
    prefix += pos[i];
  }
  return Number((ans + MOD) % MOD);
}`;

export function solveRow8(nums, s, d) {
  if (!Array.isArray(nums) || typeof s !== 'string' || typeof d !== 'number') return null;
  const MOD = 1000000007n;
  const pos = nums.map((x, i) => BigInt(x) + BigInt(s[i] === 'R' ? d : -d));
  pos.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  let ans = 0n;
  let prefix = 0n;
  for (let i = 0; i < pos.length; i++) {
    ans = (ans + pos[i] * BigInt(i) - prefix) % MOD;
    prefix += pos[i];
  }
  return Number((ans + MOD) % MOD);
}

export const ROW_9_PROGRAM_CODE = `function longestValidParentheses(s) {
  const stack = [-1];
  let maxLen = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      stack.push(i);
    } else {
      stack.pop();
      if (stack.length === 0) {
        stack.push(i);
      } else {
        maxLen = Math.max(maxLen, i - stack[stack.length - 1]);
      }
    }
  }
  return maxLen;
}`;

export function solveRow9(s) {
  if (typeof s !== 'string') return null;
  const stack = [-1];
  let maxLen = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      stack.push(i);
    } else {
      stack.pop();
      if (stack.length === 0) {
        stack.push(i);
      } else {
        maxLen = Math.max(maxLen, i - stack[stack.length - 1]);
      }
    }
  }
  return maxLen;
}

export const ROW_10_PROGRAM_CODE = `function isMatch(s, p) {
  const m = s.length;
  const n = p.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false));
  dp[0][0] = true;
  for (let j = 1; j <= n; j++) {
    if (p[j - 1] === '*') {
      dp[0][j] = dp[0][j - 1];
    }
  }
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (p[j - 1] === '*') {
        dp[i][j] = dp[i][j - 1] || dp[i - 1][j];
      } else if (p[j - 1] === '?' || p[j - 1] === s[i - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      }
    }
  }
  return dp[m][n];
}`;

export function solveRow10(s, p) {
  if (typeof s !== 'string' || typeof p !== 'string') return null;
  const m = s.length;
  const n = p.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false));
  dp[0][0] = true;
  for (let j = 1; j <= n; j++) {
    if (p[j - 1] === '*') {
      dp[0][j] = dp[0][j - 1];
    }
  }
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (p[j - 1] === '*') {
        dp[i][j] = dp[i][j - 1] || dp[i - 1][j];
      } else if (p[j - 1] === '?' || p[j - 1] === s[i - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      }
    }
  }
  return dp[m][n];
}

export function buildChallenges() {
  const input = {
    tiles: [1, 2, 1, 3, 2],
    d: 3,
    m: 2,
  };

  // Validate and compute the actual output from the supplied program
  const computedOutput = solveRow1(input.tiles, input.d, input.m);
  const wrongOutput = computedOutput !== null ? computedOutput + 1 : null;

  // Randomly assign correct output to left or right panel
  const correctSide = Math.random() < 0.5 ? 'left' : 'right';

  const row1 = {
    rowNumber: 1,
    unlocked: true,
    title: 'STAGE 01 // CONSECUTIVE TILE SUM',
    question: `You have reached the third stage of the Glass Bridge, where a collection of numbered glass tiles forms a special path.

To unlock the next section, you must select a group of consecutive glass tiles that satisfies two conditions:

1. The number of selected tiles must equal the required bridge length m.

2. The sum of their values must equal the target energy d.

Your task is to determine how many different consecutive groups of glass tiles satisfy both conditions.`,
    inputDisplay: `tiles = [1, 2, 1, 3, 2]\nd = 3\nm = 2`,
    programCode: ROW_1_PROGRAM_CODE,
    sampleTestCase: `Input: tiles = [1, 2, 1, 3, 2], d = 3, m = 2\nValid groups: [1, 2] and [2, 1]`,
    computedOutput,
    wrongOutput,
    correctSide,
    leftLabel: computedOutput !== null ? String(correctSide === 'left' ? computedOutput : wrongOutput) : '?',
    rightLabel: computedOutput !== null ? String(correctSide === 'right' ? computedOutput : wrongOutput) : '?',
  };

  // Row 2 challenge (unlocked after completing Row 1)
  const row2Input = {
    tiles: [3, 1, 2, 2, 1, 3],
    d: 4,
    m: 2,
  };
  const row2ComputedOutput = solveRow1(row2Input.tiles, row2Input.d, row2Input.m);
  const row2WrongOutput = row2ComputedOutput !== null ? row2ComputedOutput + 1 : null;
  const row2CorrectSide = Math.random() < 0.5 ? 'left' : 'right';

  const row2 = {
    rowNumber: 2,
    unlocked: false,
    title: 'STAGE 02 // CONSECUTIVE TILE SUM',
    question: `You have reached the third stage of the Glass Bridge, where a collection of numbered glass tiles forms a special path.

To unlock the next section, you must select a group of consecutive glass tiles that satisfies two conditions:

1. The number of selected tiles must equal the required bridge length m.

2. The sum of their values must equal the target energy d.

Your task is to determine how many different consecutive groups of glass tiles satisfy both conditions.`,
    inputDisplay: `tiles = [3, 1, 2, 2, 1, 3]\nd = 4\nm = 2`,
    programCode: ROW_1_PROGRAM_CODE,
    sampleTestCase: `Input: tiles = [3, 1, 2, 2, 1, 3], d = 4, m = 2\nValid groups: [3, 1], [2, 2], and [1, 3]`,
    computedOutput: row2ComputedOutput,
    wrongOutput: row2WrongOutput,
    correctSide: row2CorrectSide,
    leftLabel: row2ComputedOutput !== null ? String(row2CorrectSide === 'left' ? row2ComputedOutput : row2WrongOutput) : '?',
    rightLabel: row2ComputedOutput !== null ? String(row2CorrectSide === 'right' ? row2ComputedOutput : row2WrongOutput) : '?',
  };

  // Row 3 challenge (unlocked after completing Row 2)
  const row3Input = {
    panels: [1, 2, 4, 5, 7, 9],
    target: 9,
  };
  const row3ComputedPairs = solveRow3(row3Input.panels, row3Input.target);
  const row3ComputedStr = row3ComputedPairs !== null ? JSON.stringify(row3ComputedPairs) : null;
  const row3WrongStr = row3ComputedPairs !== null ? '[[1,7],[4,5]]' : null;
  const row3CorrectSide = Math.random() < 0.5 ? 'left' : 'right';

  const row3 = {
    rowNumber: 3,
    unlocked: false,
    title: 'STAGE 03 // TARGET PAIR SUM',
    question: `You have reached the eighth stage of the Glass Bridge, where each glass panel contains a distinct positive integer arranged in increasing order.

To unlock the next checkpoint, you must identify pairs of glass panels whose values add up to a given target number.

Follow these rules:

- Select two different glass panels.
- The sum of their values must equal the target.
- The first value must be smaller than the second.
- Display all valid pairs in ascending order of the first value.

If no valid pairs exist, print an empty list [].`,
    inputDisplay: `panels = [1, 2, 4, 5, 7, 9]\ntarget = 9`,
    programCode: ROW_3_PROGRAM_CODE,
    sampleTestCase: `Input: panels = [1, 2, 4, 5, 7, 9], target = 9\nExpected Output: ${row3ComputedStr}`,
    computedOutput: row3ComputedStr,
    wrongOutput: row3WrongStr,
    correctSide: row3CorrectSide,
    leftLabel: row3ComputedStr !== null ? (row3CorrectSide === 'left' ? row3ComputedStr : row3WrongStr) : '?',
    rightLabel: row3ComputedStr !== null ? (row3CorrectSide === 'right' ? row3ComputedStr : row3WrongStr) : '?',
  };

  // Row 4 challenge (unlocked after completing Row 3)
  const row4Input = {
    initial: [10, 20, 30, 40],
    ops: [
      [1, 0, 5],
      [1, 3, 25],
      [2, 2],
    ],
  };
  const row4ComputedArr = solveRow4(row4Input.initial, row4Input.ops);
  const row4ComputedStr = row4ComputedArr !== null ? JSON.stringify(row4ComputedArr) : null;
  const row4WrongStr = row4ComputedArr !== null ? '[5,10,20,30,40]' : null;
  const row4CorrectSide = Math.random() < 0.5 ? 'left' : 'right';

  const row4 = {
    rowNumber: 4,
    unlocked: false,
    title: 'CHALLENGE 04 // THE GLASS BRIDGE PANEL OPERATIONS',
    question: `You are given a Glass Bridge consisting of N connected panels arranged in a doubly linked sequence. Each panel contains a value.

The bridge system supports two operations:

1. Insert (Type 1): Add a new glass panel with value V at position P.

2. Delete (Type 2): Remove the glass panel at position P.

After every operation, update the bridge connections correctly and return the head of the modified doubly linked list.`,
    inputDisplay: `initial = [10, 20, 30, 40]\nops = [[1, 0, 5], [1, 3, 25], [2, 2]]`,
    programCode: ROW_4_PROGRAM_CODE,
    sampleTestCase: `Input: initial = [10, 20, 30, 40], ops = [[1,0,5], [1,3,25], [2,2]]\nExpected Output: ${row4ComputedStr}`,
    computedOutput: row4ComputedStr,
    wrongOutput: row4WrongStr,
    correctSide: row4CorrectSide,
    leftLabel: row4ComputedStr !== null ? (row4CorrectSide === 'left' ? row4ComputedStr : row4WrongStr) : '?',
    rightLabel: row4ComputedStr !== null ? (row4CorrectSide === 'right' ? row4ComputedStr : row4WrongStr) : '?',
  };

  // Row 5 challenge (unlocked after completing Row 4)
  const row5Input = [4, 2, 6, 1, 3, 5, 7];
  const row5ComputedArr = solveRow5(row5Input);
  const row5ComputedStr = row5ComputedArr !== null ? JSON.stringify(row5ComputedArr) : null;
  const row5WrongStr = row5ComputedArr !== null ? '[22,26,13,28,25,18,7]' : null;
  const row5CorrectSide = Math.random() < 0.5 ? 'left' : 'right';

  const row5 = {
    rowNumber: 5,
    unlocked: false,
    title: 'CHALLENGE 05 // THE GREATER GLASS BRIDGE',
    difficulty: 'Medium Level',
    topic: 'BST – Reverse Inorder Traversal',
    question: `You are given a Binary Search Tree (BST) representing a network of glass panels.

Each panel contains a unique energy value. To activate the Greater Glass Bridge, update every panel's value using this rule:

New value = Original value + Sum of all original values greater than it.

Convert the given BST into a Greater Tree and return its root.`,
    inputDisplay: `root = [4, 2, 6, 1, 3, 5, 7]`,
    programCode: ROW_5_PROGRAM_CODE,
    sampleTestCase: `Input: root = [4, 2, 6, 1, 3, 5, 7]\nExpected Output: ${row5ComputedStr}`,
    computedOutput: row5ComputedStr,
    wrongOutput: row5WrongStr,
    correctSide: row5CorrectSide,
    leftLabel: row5ComputedStr !== null ? (row5CorrectSide === 'left' ? row5ComputedStr : row5WrongStr) : '?',
    rightLabel: row5ComputedStr !== null ? (row5CorrectSide === 'right' ? row5ComputedStr : row5WrongStr) : '?',
  };

  // Row 6 challenge (unlocked after completing Row 5)
  const row6Input = { ax1: -3, ay1: 0, ax2: 3, ay2: 4, bx1: 0, by1: -1, bx2: 9, by2: 2 };
  const row6ComputedOutput = solveRow6(
    row6Input.ax1,
    row6Input.ay1,
    row6Input.ax2,
    row6Input.ay2,
    row6Input.bx1,
    row6Input.by1,
    row6Input.bx2,
    row6Input.by2
  );
  const row6WrongOutput = row6ComputedOutput !== null ? row6ComputedOutput + 6 : null;
  const row6CorrectSide = Math.random() < 0.5 ? 'left' : 'right';

  const row6 = {
    rowNumber: 6,
    unlocked: false,
    title: 'CHALLENGE 06 // THE OVERLAPPING GLASS PLATFORMS',
    difficulty: 'Medium Level',
    topic: 'Geometry – Math',
    question: `You are given two rectangular glass platforms on a 2D bridge map.

Each rectangle is defined by its bottom-left and top-right coordinates.

Your task is to calculate the total area covered by both rectangles, including their overlapping region only once.

Return the total covered area.`,
    inputDisplay: `A = (-3, 0) to (3, 4)\nB = (0, -1) to (9, 2)`,
    programCode: ROW_6_PROGRAM_CODE,
    sampleTestCase: `Input: ax1=-3, ay1=0, ax2=3, ay2=4, bx1=0, by1=-1, bx2=9, by2=2\nExpected Output: ${row6ComputedOutput}`,
    computedOutput: row6ComputedOutput,
    wrongOutput: row6WrongOutput,
    correctSide: row6CorrectSide,
    leftLabel: row6ComputedOutput !== null ? String(row6CorrectSide === 'left' ? row6ComputedOutput : row6WrongOutput) : '?',
    rightLabel: row6ComputedOutput !== null ? String(row6CorrectSide === 'right' ? row6ComputedOutput : row6WrongOutput) : '?',
  };

  // Row 7 challenge (unlocked after completing Row 6)
  const row7Input = { word: 'dabdcbdcdcd', k: 2 };
  const row7ComputedOutput = solveRow7(row7Input.word, row7Input.k);
  const row7WrongOutput = row7ComputedOutput !== null ? row7ComputedOutput + 1 : null;
  const row7CorrectSide = Math.random() < 0.5 ? 'left' : 'right';

  const row7 = {
    rowNumber: 7,
    unlocked: false,
    title: 'CHALLENGE 07 // THE BALANCED GLASS BRIDGE',
    question: `To cross the Glass Bridge, participants must balance the frequency of different characters in a secret code.

You are given a string word and an integer k.

A string is called k-special if the difference between the frequencies of any two distinct characters is at most k.

You can delete characters from the string. Find the minimum number of deletions required to make the string k-special.`,
    inputDisplay: `word = "dabdcbdcdcd"\nk = 2`,
    programCode: ROW_7_PROGRAM_CODE,
    sampleTestCase: `Input: word = "dabdcbdcdcd", k = 2\nExpected Output: ${row7ComputedOutput}`,
    computedOutput: row7ComputedOutput,
    wrongOutput: row7WrongOutput,
    correctSide: row7CorrectSide,
    leftLabel: row7ComputedOutput !== null ? String(row7CorrectSide === 'left' ? row7ComputedOutput : row7WrongOutput) : '?',
    rightLabel: row7ComputedOutput !== null ? String(row7CorrectSide === 'right' ? row7ComputedOutput : row7WrongOutput) : '?',
  };

  // Row 8 challenge (unlocked after completing Row 7)
  const row8Input = { nums: [-2, 0, 2], s: 'RLL', d: 3 };
  const row8ComputedOutput = solveRow8(row8Input.nums, row8Input.s, row8Input.d);
  const row8WrongOutput = row8ComputedOutput !== null ? row8ComputedOutput + 2 : null;
  const row8CorrectSide = Math.random() < 0.5 ? 'left' : 'right';

  const row8 = {
    rowNumber: 8,
    unlocked: false,
    title: 'CHALLENGE 08 // THE ROBOT COLLISION GLASS BRIDGE',
    question: `Several robots are standing on an infinite Glass Bridge represented by a number line.

You are given:

- An integer array nums, representing the initial positions of robots.

- A string s, representing their movement directions.

- An integer d, representing the number of seconds.

Each robot moves one unit per second:

- 'L' – Moves left.

- 'R' – Moves right.

When two robots collide, they instantly change directions.

Calculate the sum of distances between every unique pair of robots after d seconds.

Return the result modulo 10^9+7.`,
    inputDisplay: `nums = [-2, 0, 2]\ns = "RLL"\nd = 3`,
    programCode: ROW_8_PROGRAM_CODE,
    sampleTestCase: `Input: nums = [-2, 0, 2], s = "RLL", d = 3\nExpected Output: ${row8ComputedOutput}`,
    computedOutput: row8ComputedOutput,
    wrongOutput: row8WrongOutput,
    correctSide: row8CorrectSide,
    leftLabel: row8ComputedOutput !== null ? String(row8CorrectSide === 'left' ? row8ComputedOutput : row8WrongOutput) : '?',
    rightLabel: row8ComputedOutput !== null ? String(row8CorrectSide === 'right' ? row8ComputedOutput : row8WrongOutput) : '?',
  };

  // Row 9 challenge (unlocked after completing Row 8)
  const row9Input = { s: ')()())' };
  const row9ComputedOutput = solveRow9(row9Input.s);
  const row9WrongOutput = row9ComputedOutput !== null ? row9ComputedOutput + 2 : null;
  const row9CorrectSide = Math.random() < 0.5 ? 'left' : 'right';

  const row9 = {
    rowNumber: 9,
    unlocked: false,
    title: 'CHALLENGE 09 // THE LONGEST SAFE GLASS SEQUENCE',
    question: `The Glass Bridge contains a sequence of opening and closing brackets represented by a string s.

- '(' represents an opening glass panel.

- ')' represents a closing glass panel.

A sequence is considered valid if every opening bracket has a matching closing bracket in the correct order.

Find the length of the longest valid parentheses substring in s.

Return 0 if no valid substring exists.`,
    inputDisplay: `s = ")()())"`,
    programCode: ROW_9_PROGRAM_CODE,
    sampleTestCase: `Input: s = ")()())"\nExpected Output: ${row9ComputedOutput}`,
    computedOutput: row9ComputedOutput,
    wrongOutput: row9WrongOutput,
    correctSide: row9CorrectSide,
    leftLabel: row9ComputedOutput !== null ? String(row9CorrectSide === 'left' ? row9ComputedOutput : row9WrongOutput) : '?',
    rightLabel: row9ComputedOutput !== null ? String(row9CorrectSide === 'right' ? row9ComputedOutput : row9WrongOutput) : '?',
  };

  // Row 10 challenge (unlocked after completing Row 9)
  const row10Input = { s: 'adceb', p: '*a*b' };
  const row10ComputedOutput = solveRow10(row10Input.s, row10Input.p);
  const row10WrongOutput = row10ComputedOutput !== null ? !row10ComputedOutput : null;
  const row10CorrectSide = Math.random() < 0.5 ? 'left' : 'right';

  const row10 = {
    rowNumber: 10,
    unlocked: false,
    title: 'CHALLENGE 10 // THE WILDCARD GLASS BRIDGE',
    difficulty: 'Medium',
    topic: 'String Matching / Dynamic Programming',
    question: `A participant must cross the Glass Bridge by matching a secret sequence s with a pattern p.

Each symbol in the pattern has a special meaning:

- '?' – Matches exactly one glass panel (any character).
- '*' – Matches zero or more glass panels (any sequence, including empty).
- Any lowercase letter – Must match the same character.

The participant succeeds only if the entire sequence matches the pattern.`,
    inputDisplay: `s = "adceb"\np = "*a*b"`,
    programCode: ROW_10_PROGRAM_CODE,
    sampleTestCase: `Input: s = "adceb", p = "*a*b"\nExpected Output: ${row10ComputedOutput}`,
    computedOutput: row10ComputedOutput,
    wrongOutput: row10WrongOutput,
    correctSide: row10CorrectSide,
    leftLabel: row10ComputedOutput !== null ? String(row10CorrectSide === 'left' ? row10ComputedOutput : row10WrongOutput) : '?',
    rightLabel: row10ComputedOutput !== null ? String(row10CorrectSide === 'right' ? row10ComputedOutput : row10WrongOutput) : '?',
  };

  return [row1, row2, row3, row4, row5, row6, row7, row8, row9, row10];
}
