// npm init

//  npm run command_name
//  node file_name 

// npm i name_of _the_module
// npm -g name_of_the_module
// npm uninstall name_of_the_module

// dependencies tam vse biblioteki lezat, 
// poetomu pri otpravle fajla vse biblioteki ne nado wysylat, oni vse v dependencies
// npm i - togda vse biblioteki iz dependencies budut ustanovleny



// let num = 50
// console.log(num + 10)




// vstroennye moduli

// Модуль os предоставляет информацию об операционной системе, 
// на которой выполняется Node.js. Он позволяет получить доступ к различным функциям операционной системы, 
// таким как информация о процессоре, памяти, сетевых интерфейсах и т.д.

// const os = require('os') // require() the most important command in node js
// let res = os.platform()  // method: platform()
// console.log(res)

// // Examples of os methods

// console.log('Информация o системе:')
// console.log('  Тип OC:', os.type())
// console.log('  Платформа:', os.platform())
// console.log('  Архитектура:', os.arch())
// console.log('  Свободная память:', os.freemem() / (1024 * 1024), 'МБ')
// console.log('  Общая память:', os.totalmem() / (1024 * 1024), 'МБ')
// console.log('  Имя хоста:', os.hostname())
// console.log('  Домашняя директория:', os.homedir())




// // import vstroenyh funkcij

// const math = require('./math') // ./path to the file; how to write path to folderand than to file?

// let res1 = math.add(3, 4)
// let res2 = math.drob(100, 5)
// let res3 = math.minus(34, 4)
// let res4 = math.per(20, 10)

// console.log(res1, res2, res3, res4)




// // Creating and reading files
// // fs its file system

// // Модуль fs предоставляет API для работы с файловой системой. 
// // Он позволяет выполнять различные операции, такие как чтение, 
// // запись, создание, удаление файлов и каталогов, а также получать информацию о файлах и каталогах.

// const fs = require('fs')

// // Модуль fs предоставляет как синхронные, так и асинхронные методы. 
// // Асинхронные методы предпочтительнее, так как они не блокируют основной поток выполнения Node.js. 
// // Синхронные методы следует использовать с осторожностью, так как они могут замедлить работу вашего приложения.


// // fs.readFile(path, options, callback): Читает содержимое файла асинхронно.
// // path: Путь к файлу.
// // options: Опции (например, кодировка utf8).
// // callback(err, data): Функция, которая будет вызвана после завершения чтения файла. 
// // err - объект ошибки (если произошла ошибка), data - содержимое файла.

// const read = fs.readFileSync('some.txt', 'utf-8')
// console.log(read)

// fs.writeFileSync('some.txt', read + '\nHello')

// // 3 parametr => callback function
// fs.readFile('some.txt', 'utf-8', (err, data)=>{
//     fs.writeFile('some.txt', data + '\nIZI', (err, data) => {
//         console.log('Well done')
//     })
// })


// // Creating folder

// // 1

// fs.mkdirSynk('test-folder')


// // 2 

// fs.mkdir('test-text', () => {
//     fs.writeFile('test-text/some.txt', 'kek', () => {})
// })

// // Delete folders
// // firstly we del file and than del folder

// // fs.unlink('./test-text/some.txt', () => {
// //     fs.rmdir('./test-text', () => {})
// // })

// fs.readdir('./test-text')

// // fs.stat(path, callback): Получает информацию о файле или каталоге асинхронно.

// fs.stat('myFile.txt', (err, stats) => {
//   if (err) {
//     console.error('Ошибка получения информации о файле:', err)
//   } else {
//     console.log('Размер файла:', stats.size, 'байт')
//     console.log('Дата создания:', stats.birthtime)
//   }
// })

// // fs.readdir(path, options, callback): Читает содержимое каталога асинхронно.
// // callback(err, files): Функция, которая будет вызвана после завершения чтения каталога. 
// // err - объект ошибки (если произошла ошибка), files - массив имен файлов и каталогов.

// fs.readdir('myDirectory', (err, files) => {
//   if (err) {
//     console.error('Ошибка чтения каталога:', err)
//   } else {
//     console.log('Содержимое каталога:', files)
//   }
// })








const http = require('http')
const fs = require('fs')


// req — объект запроса (метод, URL, заголовки, тело).
// res — объект ответа (статус, заголовки, тело).
// listen(3000) — сервер слушает порт 3000.
let server = http.createServer((req, res) => {

    
  // 1. 
  res.writeHead(200, {"Content-Type": 'text/plain; charset=utf-8'})
  res.end('Hello, Andron!')

  // 2. 
  // res.writeHead(200, {"Content-Type": 'text/html; charset=utf-8'})
  // res.end('<html><head>BAD ONE</head><body></body></html>')
  

  res.writeHead(200, {"Content-Type": 'text/html; charset=utf-8'})
  // const stream = fs.createReadStream('./index.html')
  // stream.pipe(res)

  if (req.url==='/')
      fs.createReadStream('./index.html').pipe(res)
  else if (req.url==='/about')
      fs.createReadStream('./about.html').pipe(res)



  })


 

  
  // 3. Роутинг (Routing)
  //Роутинг — это способ направить запросы на разные обработчики в зависимости от URL и метода.

  // if (req.method === "GET" && req.url === "/") {
  //   res.end("Главная страница")
  // } else if (req.method === "GET" && req.url === "/about") {
  //   res.end("О сайте")
  // } else if (req.method === "POST" && req.url === "/users") {
  //   res.end("Создание пользователя")
  // } else {
  //   res.writeHead(404)
  //   res.end("Страница не найдена")
  // }




  // поток 
  // В Node.js поток (stream) — это способ работать с большими данными частями, 
  // а не загружать их целиком в память.

  // Пример: у тебя есть видео на 2 ГБ. Если читать его через fs.readFile, 
  // Node.js попытается загрузить весь файл в память → сервер может упасть.
  // А fs.createReadStream читает его порциями (чанками), что экономит память.
  
  // 4.



const PORT = 3000

const HOST = 'localhost'  

server.listen(PORT, HOST, () => {
    console.log(`http://${PORT}:${HOST}`)
})


// Работа с запросами (Request)
// Когда клиент (браузер, фронтенд-приложение) отправляет запрос на сервер, 
// в Node.js он попадает в объект req (request).

// Что есть у req:
// req.method → метод запроса (GET, POST, PUT, DELETE и др.).
// req.url → путь запроса (/, /users, /api/products).
// req.headers → заголовки (Content-Type, Authorization и др.).
// req.body → тело запроса (данные в формате JSON, FormData и др.).

// const http = require("http")

// const server2 = http.createServer((req, res) => {
//   console.log("Метод:", req.method) // GET, POST
//   console.log("Путь:", req.url)    // /users
//   console.log("Заголовки:", req.headers)

//   let body = ""
//   req.on("data", chunk => {
//     body += chunk;
//   })

//   // req.on("end", () => {...})

//   // Срабатывает один раз, когда все данные получены.
//   // Именно здесь обычно парсят JSON или форму.

//   req.on("end", () => {
//     console.log("Тело запроса:", body)
//     res.end("Запрос получен")
//   })
// })

// server2.listen(5000)


// // Работа с ответами (Response)
// // Объект res (response) используется, чтобы отправить ответ клиенту.

// // Основные методы:
// // res.writeHead(statusCode, headers) → установить статус и заголовки.
// // res.end(data) → завершить ответ и отправить данные.
// // (Express) res.send(), res.json(), res.status().


// const server3 = http.createServer((req, res) => {
//   if (req.url === "/json") {
//     res.writeHead(200, {"Content-Type": "application/json"})
//     res.end(JSON.stringify({ message: "Привет!" }))               // *
//   } else {
//     res.writeHead(200, {"Content-Type": "text/plain"})
//     res.end("Привет из Node.js сервера!")
//   }
// })

// server3.listen(5000)







// 🔥 1. Постоянно используемые (каждый проект / почти ежедневно)

// Эти штуки встречаются в любой практике с Node.js:

// Запуск и флаги node file.js, --inspect → базовая работа и отладка.
// Системы модулей (require / import) → без этого никуда.
// process.env + переменные окружения → почти всегда: ключи, конфиги, NODE_ENV.
// Таймеры (setTimeout, setImmediate, промисы) → базовая асинхронка.
// fs + fs/promises → работа с файлами и конфигами.
// path / url → правильное построение путей.
// console и util.inspect → для логов и дебага.
// fetch + URL → API-запросы и парсинг ссылок.
// EventEmitter → внутри модулей, для сигналов и уведомлений.

// 👉 Эти инструменты реально нужны каждому разработчику Node.js, даже в маленьких проектах.

// ⚡ 2. Часто применяемые (зависит от типа проекта)

// Потоки (stream) → если есть работа с файлами, логами, большими данными.
// Буферы (Buffer) → при работе с бинарными протоколами, файлами, криптой.
// zlib (gzip/deflate) → если есть компрессия файлов/HTTP-ответов.
// crypto → почти везде, где нужны токены, пароли, подписи, UUID.
// child_process → для запуска скриптов или внешних утилит.
// readline/CLI → для утилит и консольных приложений.
// perf_hooks → когда нужна оптимизация и замер производительности.
// Сигналы SIGINT, graceful shutdown → в продакшн-сервисах.

// 👉 Эти вещи встречаются регулярно, но не во всех проектах — чаще в инструментах, 
// серверных приложениях, девопс-скриптах.

// 🛠️ 3. Редко используемые (нишевые, спец-задачи)

// worker_threads → только если реально есть CPU-тяжёлые задачи (шифрование, расчёты).
// net, tls, dns → в проектах, где пишут свой протокол/прокси/брокер.
// http2 → нужно редко (обычно остаются на HTTP/1.1 или используют прокси-серверы типа Nginx).
// vm → запуск кода в песочнице (очень специфично, напр. SaaS-платформы).
// inspector API, async_hooks → в инструментах мониторинга и отладки, а не в прикладном коде.
// node --prof, --trace-gc → только при сложных проблемах в продакшне.

// 👉 Эти инструменты нужно знать в теории, чтобы в случае задачи не паниковать. 
// Но на практике ими пользуются либо DevOps/архитекторы, либо разработчики библиотек и платформ.







//     res.end(`<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Document</title>
// </head>
// <body>
//     <h1> <b>Nice</b></h1>
// </body>
// </html>`)

// async function fetchData(url) {
//   try {
//     const response = await fetch(url) // Ожидаем выполнения fetch
//     const data = await response.json() // Ожидаем выполнения response.json()
//     return data
//   } catch (error) {
//     console.error("Ошибка получения данных:", error)
//     throw error // Важно пробрасывать ошибку дальше
//   }
// }

// fetchData(`http://${PORT}:${HOST}`)
//   .then((data) => console.log("Данные:", data))
//   .catch((error) => console.error("Ошибка обработки:", error))




// 1. Function Declaration (объявление функции)
// Особенности:
// Поддерживает hoisting → можно вызвать до определения.
// Создаётся на уровне блока/области видимости.
// Имеет своё this (динамический контекст).
// Может использоваться как конструктор (new). 

// greet('kek')
// function greet(name) {
//   console.log(`Привет, ${name}`)
// }


// // 2. Function Expression (функциональное выражение)
// const greet = function(name) {
//   return `Привет, ${name}`
// }
// // ✅ Особенности:
// // Функция создаётся во время выполнения (после строки с кодом).
// // Не поднимается полностью (hoisting действует только на переменную, но не на тело функции).
// // Может быть анонимной или именованной:

// const f = function foo() { return "ok"; };
// f();   // работает
// foo(); // ReferenceError (имя видно только внутри самой функции)


// // 3. Arrow Function (стрелочные функции)
// const greet = name => `Привет, ${name}`;

// // ✅ Особенности:
// // Нет собственного this, берут его из внешнего контекста (лексический this).
// // Нет объекта arguments.
// // Нельзя использовать как конструктор (new greet() → ошибка).
// // Короткий синтаксис:

// const sum = (a, b) => a + b;
// const square = n => n * n;


// // 📌 Отличие от обычной:

// const obj = {
//   name: "JS",
//   normal() { console.log(this.name); }, // "JS"
//   arrow: () => console.log(this.name)   // undefined (берёт this из внешнего)
// };
// obj.normal();
// obj.arrow();