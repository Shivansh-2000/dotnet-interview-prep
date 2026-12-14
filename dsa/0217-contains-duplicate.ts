// 217. Contains Duplicate
// https://leetcode.com/problems/contains-duplicate/
// Pattern: Arrays and hashing

// Approach 1
// Time: 71ms
// Space: 78.4 MB

function containsDuplicate(nums: number[]): boolean {
    const sorted = [...nums].sort((a, b) => a - b);
    for (let i = 1; i < sorted.length; i++) {
        if (sorted[i] === sorted[i - 1]) return true;
    }
    return false;
}



console.log(containsDuplicate([1, 2, 3, 1]));          // true
console.log(containsDuplicate([1, 2, 3, 4]));          // false
console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3])); // true

// Approach 2
// Time: 29ms
// Space: 88.4 MB

function containsDuplicate2(nums: number[]): boolean {
    const seen = new Set<number>();
    for (const n of nums) {
        if (seen.has(n)) return true;
        seen.add(n);
    }
    return false;
}

console.log(containsDuplicate2([1, 2, 3, 1]));          // true
console.log(containsDuplicate2([1, 2, 3, 4]));          // false
console.log(containsDuplicate2([1, 1, 1, 3, 3, 4, 3])); // true