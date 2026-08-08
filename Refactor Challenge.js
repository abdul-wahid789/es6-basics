let calculateTotal = items => {
    let total = items.reduce((accumulator, item) =>{
        return accumulator+=item.price
    }, 0)
    return `Total ${total} Taka`

}

console.log(calculateTotal([{ price: 100 }, { price: 250 }]))