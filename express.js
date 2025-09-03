// npm install express


// 1. Импорт Express
// const express = require('express') 

// 2. Создание экземпляра приложения
const app0 = express()
const port = 3000 

// 3. Определение маршрута  для корневого URL
app0.get('/', (req, res) => {
  // req - объект запроса (request)
  // res - объект ответа (response)
  res.send('Hello World from Express!')
})

// 4. Запуск сервера
app0.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`)
})




//  Маршрутизация


const express = require('express')
const path = require('path')

const app = express()
app.use(express.static(path.join(__dirname, "public")))

// function get() allows us to otslezyvat URL adresa
// Mthod send() is needed to show ethier text or file information on page it's sendFile() method

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html')
})

app.get('/about', (req, res) => {
    res.send('About us page')
})

// Параметры URL (req.params): Для захвата параметров из URL (например, :id).

// app.get('/user/:username/:id', (req, res) => {
//     res.send(`Name: ${req.params.username}, Id: ${req.params.id}`)
// })


// // Параметры запроса (req.query): Для обработки параметров, передаваемых в URL после знака ? (query string).

// app.get('/search', (req, res) => {  // *
//   const searchTerm = req.query.q // Получаем значение параметра 'q'
//   const page = req.query.page  // Получаем значение параметра 'page' или 1 по умолчанию
//   res.send(`Поиск по запросу "${searchTerm}" на странице ${page}`)
// })
// Запрос: GET /search?q=express&page=2 → Ответ: Поиск по запросу "express" на странице 2



const PORT = 3000

app.listen(PORT, () => {
    console.log(`Server has started: http://localhost:${PORT}`)
})




// Middleware (промежуточное ПО) - это функции, которые имеют доступ к объекту запроса (req), 
// объекту ответа (res) и следующей middleware-функции в конвейере запроса. 
// Middleware могут выполнять следующие действия:

// Выполнять любой код.
// Изменять объекты запроса и ответа.
// Завершать цикл “запрос-ответ”.
// Вызывать следующую middleware-функцию в стеке.


// Функциональность app.use():
// Before all there is this function

// app.use() используется для установки middleware на уровне приложения. 
// Это означает, что middleware, установленное с помощью app.use(), 
// будет выполняться для каждого запроса, поступающего в ваше приложение 
// (если не указаны дополнительные условия, как, например, путь).
// 

// const express = require('express')
// const app2 = express()
// const port2 = 3000

// // --- Наше собственное middleware ---
// // Это функция, которая принимает req, res и next
// const requestTimestampMiddleware = (req, res, next) => {
//   // 1. Получаем текущее время
//   const timestamp = new Date().toISOString()

//   // 2. Добавляем свойство 'timestamp' к объекту запроса (req)
//   // Теперь это свойство будет доступно во всех последующих middleware и в обработчике маршрута
//   req.requestTime = timestamp

//   // 3. Вызываем next(), чтобы передать управление следующей middleware-функции
//   // Если мы не вызовем next(), запрос "зависнет"
//   next()
// }
// // --- Конец нашего middleware ---

// // --- Применяем наше middleware ---
// // app.use() применяет middleware ко всем запросам, которые приходят после этой строки.
// // Если бы мы хотели применить его только к определенному пути, мы бы написали:
// // app.use('/api', requestTimestampMiddleware);
// app2.use(requestTimestampMiddleware)

// // --- Обработчик для корневого URL '/' ---
// app2.get('/', (req, res) => {
//   // Здесь мы можем получить доступ к свойству 'requestTime', которое добавило наше middleware
//   const time = req.requestTime
//   res.send(`Привет! Время вашего запроса: ${time}`)
// })

// // --- Обработчик для другого URL '/about' ---
// app2.get('/about', (req, res) => {
//   const time = req.requestTime // Мы можем получить доступ к нему и здесь!
//   res.send(`Это страница "О нас". Время запроса: ${time}`)
// })

// // --- Запускаем сервер ---
// app2.listen(port2, () => {
//   console.log(`Сервер запущен на http://localhost:${port2}`)
// })


// // set() is neede to set different setings for the application, like shablony

// app.set()

// app.use(express.static('public'))