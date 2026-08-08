let extractUserInfo = (userObj) => {
    if(typeof userObj !== "object" || typeof userObj.user.name !== 'string' ||
        userObj.user.name === ""){
            return 'Invalid'
        }
    const {name, age: old} = userObj.user;
    const [hobbie = 'nothing yet'] = userObj.hobbies;
    return `${name} (${old}) likes ${hobbie}`
}

console.log(extractUserInfo({ user: { name: "Sadia", age: 22 }, hobbies: ["reading", "coding"] }))
console.log(extractUserInfo({user:{name:"Rafi",age:19}, hobbies:[]}))
console.log(extractUserInfo({user:{age:30}, hobbies:[]}))