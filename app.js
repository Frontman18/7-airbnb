//Core Module
const path = require('path');
 
 
 //External Module
const express = require("express");
const bodyParser = require('body-parser');

//Local Module
const hostRouter = require('./routers/hostRouter');
const storeRouter = require('./routers/storeRouter');
// const rootDir = require('./util/path-util');
const rootDir = require('./util/path-util.js');

const app = express();

app.use(express.static(path.join(rootDir, "public")));

app.use(bodyParser.urlencoded({extended: true}));
app.use(storeRouter);
app.use("/host", hostRouter);

app.use((req, res, next) => {
    res.statusCode = 404;
    res.write
  (`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <title>Page Not Found</title>
        </head>
        <body>
            <h1>404 page not found</h1>
        </body>
        </html>
        `);
  res.end();
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running at : http://localhost:${PORT}`);
});





// {
//   "name": "airbnb",
//   "version": "1.0.0",
//   "description": "",
//   "license": "ISC",
//   "author": "",
//   "type": "commonjs",
//   "main": "app.js",
//   "scripts": {
//     "test": "echo \"Error: no test specified\" && exit 1",
//     "start": "nodemon app.js",
//   },
//     "devDependencies": {
//     "nodemon": "^3.1.7"
//   },
//   "dependencies": {
//     "body-parser": "^2.2.2",
//     "express": "^5.2.1"
//   }
// }
