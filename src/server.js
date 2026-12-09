const express = require('express');
const { connectDatabase } = require('./database/database.js');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const authRouter = require('./routes/authRoute.js');
const profileRouter = require('./routes/profileRoute.js');

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({ origin: ['http://127.0.0.1:5500', 'http://localhost:5500'] }));


app.use('/auth', authRouter);
app.use('/', profileRouter)


setup();
async function setup() {
  await connectDatabase();
  app.listen(7777, () => {
    console.log('server is running on port 7777');
  });
}
