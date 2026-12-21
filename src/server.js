const express = require('express');
const { connectDatabase } = require('./database/database.js');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const authRouter = require('./routes/authRoute.js');
const profileRouter = require('./routes/profileRoute.js');
const connectionRouter = require('./routes/connection.js');
const userRouter = require('./routes/userRoute.js');
const postRouter = require('./routes/postRoute.js');

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({ origin: ['http://127.0.0.1:5173', 'http://localhost:5173'] }));

app.use('/health', (req, res)=>{
  res.json({
    status: 'server is running...',
    time: new Date().toLocaleTimeString('uz')
  })
})

app.use('/auth', authRouter);
app.use('/profile', profileRouter)
app.use('/connection', connectionRouter)
app.use('/user/', userRouter)
app.use('/post', postRouter)

setup();
async function setup() {
  await connectDatabase();
  app.listen(7777, () => {
    console.log('server is running on port 7777');
  });
}




