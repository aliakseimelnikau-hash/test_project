const add = (a, b) => {
    return a + b
}

const per = (a, b) => {
    return a * b
}

const minus = (a, b) => {
    return a - b
}

const drob = (a, b) => {
    return a / b
}

// 1

// module.exports.add = add


// 2 

module.exports = {
    add: add,
    per: per,
    minus: minus,
    drob: drob
}
