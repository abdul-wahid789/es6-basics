const calculateBill = (amount, taxRate = 0.05) => (amount * taxRate) + amount

const buildProfileCard = user => `${user.name}\n${user.title} at ${user.company}`

const getLowestPrice = prices => Math.min(...prices)

const swapValues = (a, b) => [b, a] = [a, b]

// const getEmployeeDept = employee => {
//     let { job } = employee
//     return job
// }
const getEmployeeDept = ({ job }) => job

const promoteEmployee = (employee, newTitle) => ({ ...employee, title: newTitle })

const sumAllPrices = (prices) => prices.reduce((accumulator, price) => accumulator += price, 0)

const getManagerName = (employee) =>  employee?.manager?.name

const splitFirstRest = ([arr, ...rest]) => ({first: arr, rest})

const cloneAndUpdate = ([...arr], index, newValue) => {
    arr[index]=newValue
    return arr
}

// console.log(calculateBill(1000,0.10))
// console.log(buildProfileCard({ name: "Arif", title: "Developer", company: "Programming Hero" }))
// console.log(getLowestPrice([340, 120, 560, 90]))
// console.log(swapValues(5, 10))
// console.log(getEmployeeDept({ name: "Nadia", job: { title: "PM", department: "Product" } }))
// const employee = { name: "Rafi", title: "Junior Dev" }
// console.log(promoteEmployee(employee, "Senior Dev"))
// console.log(employee)

// console.log(sumAllPrices([100, 250, 75]))

// console.log(getManagerName({ name: "Mim", manager: { name: "Tanvir" } }))
// console.log(getManagerName({ name: "Rafi" }))

// console.log(splitFirstRest([10, 20, 30, 40]))

// const arr=[5, 10, 15]
// console.log(cloneAndUpdate(arr, 1, 99))
// console.log(arr)