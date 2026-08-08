let mergeInventory = (arr1, arr2) => Array.isArray(arr1) || Array.isArray(arr2)? [...arr1, ...arr2]: "Invalid"
let highestScore = arr => Array.isArray(arr)? Math.max(...arr): "Invalid"
console.log(mergeInventory([1,2],[3,4]))
console.log(highestScore([3,7,2,9,4]))
console.log(highestScore("3,7,2"))