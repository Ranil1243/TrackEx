const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');

require('dotenv').config({ path: "./config.env" });
const port = process.env.PORT || 5000;

// use middlewares
app.use(cors());
app.use(express.json());

// Request logging middleware - log all incoming requests
app.use((req, res, next) => {
    console.log('\n==================== INCOMING REQUEST ====================');
    // console.log('Timestamp:', new Date().toISOString());
    console.log('Method:', req.method);
    console.log('URL:', req.url);
    console.log('Original URL:', req.originalUrl);
    console.log('Base URL:', req.baseUrl);
    console.log('Path:', req.path);
    console.log('Protocol:', req.protocol);
    console.log('IP Address:', req.ip);
    console.log('User Agent:', req.get('User-Agent'));
    
    console.log('\n--- HEADERS ---');
    console.log(JSON.stringify(req.headers, null, 2));
    
    console.log('\n--- QUERY PARAMETERS ---');
    console.log(JSON.stringify(req.query, null, 2));
    
    console.log('\n--- ROUTE PARAMETERS ---');
    console.log(JSON.stringify(req.params, null, 2));
    
    console.log('\n--- REQUEST BODY ---');
    console.log(JSON.stringify(req.body, null, 2));
    
    console.log('\n--- COOKIES ---');
    console.log(JSON.stringify(req.cookies, null, 2));
    
    console.log('========================================================\n');
    
    next();
});

// MongoDB Connection
const con = require('./db/connection');

// Using Routes
app.use(require('./routes/route'));

if (process.env.NODE_ENV == 'production') {
    // app.use(express.static(path.join(__dirname, '../client/build')));

    // app.get('/', function(req, res){
    //     res.sendFile('D: /Study/My Projects/MERN Expense Tracker/client/build/index.html');
    // });
    app.get('/', function (req, res) {
        res.send('API running');
    });
}
else {
    app.get('/', function (req, res) {
        res.send('API running');
    });
}

con.then(db => {
    if (!db) return process.exit(1);
    else {
        // listen to the http server
        app.listen(port, function (err) {
            if (err) { console.error(err); }
            else {
                console.log(`Server is running on: http://localhost:${port}`);
            }
        });
        app.on('error', err => console.log("Failed to Connect with HTTP Server: " + err));
    }
    // error in mongodb connection
}).catch(error => {
    console.log("Connection failed...!" + error);
})
