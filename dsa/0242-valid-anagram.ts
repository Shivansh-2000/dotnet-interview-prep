// 242. Valid Anagram
// https://leetcode.com/problems/valid-anagram/
// Pattern: Arrays and hashing

// Approach 1
// Time: 29ms
// Space: 65.5MB

function isAnagram(s: string, t: string): boolean {
    const sArray = s.split("");
    const tArray = t.split("");
    const sSort = sArray.sort();
    const tSort = tArray.sort();
    if(sSort.length !== tSort.length){
      return false;
    } 
     for(let w = 0; w < sSort.length; w++){
      if(sSort[w] !== tSort[w]){
         return false;
      }
     }
       return true;
};

console.log(isAnagram("anagram", "nagaram")); // true
console.log(isAnagram("rat", "car"));         // false
console.log(isAnagram("aaab", "abbb"));       // false


// Approach 2
// Time: 7ms
// Space: 63.1MB

function isAnagram2(s: string, t: string): boolean {
    const sArray = s.split("");
    const tArray = t.split("");
  const wordDb = new Map<string, number>()
if(sArray.length !== tArray.length){
      return false;
    }
  const bump = (letter: string, change: number)=>{
    const count = (wordDb.get(letter) ?? 0) + change;
    if (count === 0) {
      wordDb.delete(letter);
    } else {
      wordDb.set(letter, count);
    }
  };

  for(let w=0; w<sArray.length; w++){
    bump(sArray[w],+1);
    bump(tArray[w],-1);
  }

  return wordDb.size === 0;
};
console.log(isAnagram2("anagram", "nagaram")); // true
console.log(isAnagram2("rat", "car"));         // false
console.log(isAnagram2("aaab", "abbb"));       // false