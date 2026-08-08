function bookTicket(movie, seats = 1, pricePerSeat = 300) {
    if (typeof movie !== 'string' ||
        // typeof seats !== 'number' ||
        // typeof pricePerSeat !== 'number' ||
        seats < 0 || pricePerSeat < 0) {
        return "Invalid"
    }
    return `${movie}: ${seats} seat(s), Total ৳${seats * pricePerSeat}`
}

console.log(bookTicket("Dune"))
console.log(bookTicket("Dune", 3))
console.log(bookTicket("Dune", 2, 450))
console.log(bookTicket(123, 2))