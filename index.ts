let stringg: string = '4'
console.log(stringg + 1)



// Specialnye TIPY

// 1. any, 

let smth: any 

smth = 8
smth = []
smth = {}
smth = ''

// any lomaet tipizaciu, vsu sut typescripta



// 2. unknown

function login(data: unknown) {
    let value: string
    if (typeof data === 'string')
        value = data
        console.log(data)
}

console.log(login('kek'))


// eto bezopasnyj sposob kogda my nie znaem kakoj tip ozydaetsia na vhod,
// sdelat ego nieizviestnym i potom za scet proverok bezopasno ego abrobotat


// 3. never

type sth = string & number

// const value: sth 


// 4. void
// funkcija niczego nie vozvrashaet

function fn() {
    console.log()

}

fn()


// Sostavnye tipy 

// type

type Adress = {
    street: string,
    house: string,
    coords: number[]
}



// interface

interface User {
    frstname: string,
    age: number
    Adress: Adress
}

const user: User = {
    frstname: 'Andron',
    age: 16,
    Adress: {
        street: 'jh',
        house: 'kjs',
        coords: [23, 43]
    }

}

console.log(user)

// esli dobavit ? to pole budet nie obiazatelnym dla vypolnienia


//  LITERALY
// konkretnye znaczenija kotorye ispolzujutsia kak tip

type Color = 'red' | 'blue' | 'green'

const color: Color = 'blue'

function paint(color: Color) {

}

paint(color)



//  as const    delaet peremennuju read-only

const values = {
    color: 'green'

} as const

// values.color = 'sjsndjkz'


interface Usss {
    readonly o: 'ghjkjh'
}

// Szablonye strokovye literaly

type Eventname = 'click' | 'change'

type EvetHandler = `on${Eventname}`



// Generiki

interface gener_ex <T> {
    status: 'error' | 'success',
    requestid: string,
    // data: Order
}




// Preobrazovanie

interface Person {
    name: string,
    age: number,
    //lok: string
}

const Obj = <Person> {
    name: 'Oleg',
    age: 35
} 


// nie luczshij sposob, mozno dobavlat raznuju hren i niczego ne skaget TS
const Obj2 = {
    name: 'Oleg',
    age: 35
} as Person

// satisfies  lish proveriaet sootvetstvie
// budet oshibka jesli nie budet polia ukazannogo

const Obj3 = {
    name: 'Oleg',
    age: 35
} satisfies Person


// typeof & keyof

const obj = {
    name: 'AL',
    age: 25,
    coord: 30
}

type Per = typeof obj

// mozno i obycznuju peremennuy tak objavit, jesli budet    let   to dobavit as const nado


// enum perecislenija


// const Colors = {
//     Red: 'RED',
//     Green: ' GREEN'
// }

enum Colors  {
    Red = 'RED',
    Green = ' GREEN'
}

function col( color: Colors ) {

}
col(Colors.Red)




// difference between type & interface

type heh = 'red' | 'blue'
type u = number

// interface yu =  number 

interface test {
    name: string,
    age: number
}

interface guy extends test {
    passw: number
}

type Guy = test & {
    passw: number
}

// interface can union but type no

interface test {
    time: string
}