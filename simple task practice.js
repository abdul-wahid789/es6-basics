const getFormattedPrices = prices => prices.map(price => `$${price}`)

// const getAvailableProducts = products => products.filter(product => {
//     if (product.stock > 0) {
//         return product
//     }
// })

const getAvailableProducts = products => products.filter(product => product.stock > 0 ? product : false)

const findProductByName = (products, name) => products.find(product => product.name === name ? product : undefined)

const getTotalStockValue = products => products.reduce((total, product) => total += product.price * product.stock, 0)

// const getDiscountedTotalForCategory = (products, category) => products.filter(product => product.category === category ? product : false).map(
//     product => product.price -= (product.price * 10) / 100).reduce(((total, price) => total += price), 0)


const createIdGenerator = () => {
    let id = 0
    return function () {
        console.log(++id)
    }
}

const sortByPriceAscending = products => products.sort((a, b) => a.price - b.price)

const applyBonusPoints = (users, bonus) => users.map(user => ({ ...user, points: user.points + bonus }))

const isStrictMatch = (input, target) => input === target

const getTopSellingProduct = orders => {
    const mostUnitSold = Math.max(...orders.map(order => order.unitsSold))
    const topProducts = orders.reduce((productsName, order) => {
        mostUnitSold === order.unitsSold ? productsName.push(order.product) : false
        return productsName
    }, [])

    return topProducts
}

// console.log(getFormattedPrices([100, 250, 75]))
// console.log(getAvailableProducts([{ name: "Pen", stock: 5 }, { name: "Bag", stock: 0 }, { name: "Notebook", stock: 2 }]))
// console.log(findProductByName([{ name: "Pen", price: 10 }, { name: "Bag", price: 500 }], name = "Bag"))
// console.log(getTotalStockValue([{ price: 50, stock: 4 }, { price: 20, stock: 10 }]))
// console.log(getDiscountedTotalForCategory(products = [{ name: "Pen", category: "stationery", price: 100 }, { name: "Bag", category: "accessory", price: 500 }, { name: "Notebook", category: "stationery", price: 60 }], category = "stationery"))

// const nextId = createIdGenerator();
// nextId();
// nextId();
// nextId();


// console.log(sortByPriceAscending([{ name: "Bag", price: 500 }, { name: "Pen", price: 10 }, { name: "Notebook", price: 60 }]))
// users = [{ name: "Rafi", points: 20 }], bonus = 5
// console.log(applyBonusPoints(users, bonus))
// console.log(users)

// console.log(isStrictMatch("18",18))
// console.log(isStrictMatch(18,18))

console.log(getTopSellingProduct([{ product: "Pen", unitsSold: 30 }, { product: "Bag", unitsSold: 30 }, { product: "Pen", unitsSold: 25 }]))