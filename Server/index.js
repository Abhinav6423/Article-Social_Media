const express = require('express');
const app = express();
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const AuthRoutes = require('./routes/AuthRoutes')
const PostRoutes = require('./routes/PostRoutes')
const { connectDB } = require('./config/Dbconfig');
const cors = require('cors');

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))


//By default, Express only accepts request bodies up to ~100kb. You need to increase the body parser limit.
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use(cookieParser())


const port = process.env.PORT || 5000

dotenv.config()

connectDB()

app.get('/', (req, res) => {
    res.send('Hello World')
})


app.use('/api/auth', AuthRoutes)
app.use('/api/post', PostRoutes)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})