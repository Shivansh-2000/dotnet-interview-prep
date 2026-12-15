// 1. Two Sum
// https://leetcode.com/problems/two-sum/
// Pattern: Arrays and hashing

// Approach 1 (brute force)
// Time: 57ms
// Space: 62.07MB

function twoSum(nums: number[], target: number): number[] {
    for(let r=0; r<nums.length; r++){
        for(let j= r+1; j<nums.length+1; j++){
            const result = nums[r] + nums[j]
            if(result === target){
                return [r, j];
            }
        }
    }
    return [0,0];
};

// Checks (run: npx tsx dsa/0001-two-sum.ts)
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSum([3, 2, 4], 6));      // [1, 2]
console.log(twoSum([3, 3], 6));         // [0, 1]

 
console.log('---------------------------------------------------------------');


// Approach 2 (Map)
// Time: 2ms
// Space: 62.33MB

function twoSum2(nums: number[], target: number): number[] {
    const twoNum = new Map<number, number>();
    for(let i=0; i<nums.length; i++){
        const result = target - nums[i];
        if(twoNum.has(result)){
             return [twoNum.get(result)!, i]
        } else{
            twoNum.set(nums[i], i);
        }
    }
    return [];
};


console.log(twoSum2([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSum2([3, 2, 4], 6));      // [1, 2]
console.log(twoSum2([3, 3], 6));         // [0, 1]


