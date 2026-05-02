const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.get('/about', (req, res) => {
  res.sendFile(__dirname + '/about.html');
});

app.get('/contact', (req, res) => {
  res.sendFile(__dirname + '/contact.html');
});

app.get('/product/:id', (req, res) => {
  res.send(`Product ID: ${req.params.id} <br> Category: ${req.query.category}`);
});

app.use('/', (req, res) => {
  res.status(404);
  res.send('404 Not Found');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})




// const http = require('http');
// const fs = require('fs');

// const renderHTML = (path, res) => {
//     fs.readFile(path, (err, data) => {
//         if (err) {
//             res.writeHead(404);
//             res.write('Error: File Not Found');
//         } else {
//             res.write(data);     
//         }
//         res.end();
//     });
// }

// const server = http.createServer((req, res) => {
//     const url = req.url;
//     console.log(`Received request for: ${url}`);
//     res.writeHead(200, { 'Content-Type': 'text/html' });

//     if (url === '/about') {
//         renderHTML('./about.html', res);
//     } else if (url === '/contact') {
//         renderHTML('./contact.html', res);
//     } else {
//         renderHTML('./index.html', res);
//     }
// });

// server.listen(3000, () => {
//     console.log('Server is running on port 3000...');
// });