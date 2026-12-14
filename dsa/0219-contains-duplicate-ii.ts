// 219. Contains Duplicate II
// https://leetcode.com/problems/contains-duplicate-ii/
// Pattern: Arrays and hashing
// Time: 37ms
// Space: 88.6MB

function containsNearbyDuplicate(nums: number[], k: number): boolean {
    const setNum = new Set<number>();
    for(let i=0; i<nums?.length; i++){
        if(setNum.has(nums[i])){
            return true;
        } 
        setNum.add(nums[i]);
        if(setNum.size > k){
            setNum.delete(nums[i-k]);
        }
    }
  return false;
};


// Checks (run: npx tsx dsa/0219-contains-duplicate-ii.ts)
console.log(containsNearbyDuplicate([1, 2, 3, 1], 3));       // true
console.log(containsNearbyDuplicate([1, 0, 1, 1], 1));       // true
console.log(containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2)); // false
