let printObjectDetails = (obj, loop) => {
    let arr=[]
    if(obj === null || Object.keys(obj).length === 0 ) return 'Invalid'
    if(loop === 'forin'){
        for (let key in obj){
            arr.push(`${key}: ${obj[key]}`)
        }
        return arr;
    }
    else if(loop === 'forofentries'){
        for(let  x of Object.entries(obj)){
            arr.push(`${x[0]}: ${x[1]}`)
        }
        return arr;
    }
    else if(loop === 'entriesDestructure'){
        return Object.entries(obj).map((val) => `${val[0]}: ${val[1]}`)
    }

    return "Invalid"

}

console.log(printObjectDetails({fruit:"Mango",price:50}, "forin"))
console.log(printObjectDetails({fruit:"Mango",price:50}, "forofentries"))
console.log(printObjectDetails({fruit:"Mango",price:50}, "entriesDestructure"))
console.log(printObjectDetails({}, "loopThrough"))
console.log(printObjectDetails({}, "forin"))