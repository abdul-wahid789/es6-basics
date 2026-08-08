function manageInventoryObject(obj, action) {

    if(action.includes('delete')){
        let [actionType, key] = action.split(":")
        delete obj[key];
        return obj
    }
    if (!['keys', 'entries', 'values', 'seal', 'freeze'].includes(action) ||
        typeof Object.values(obj) !== 'object' || obj === null) {
        return "Invalid"
    }

    return Object[action](obj)
}

console.log(manageInventoryObject({a:1,b:2,c:3}, "keys"))
console.log(manageInventoryObject({a:1,b:2,c:3}, "entries"))
console.log(manageInventoryObject({ a: 1, b: 2, c: 3 }, "delete:c"))
console.log(manageInventoryObject({a:1}, "shrink"))