const { default: mongoose } = require('mongoose');

mongoose
  .connect(
    'mongodb+srv://shokhrukhdot_db_user:ESlnrWZFV2vrWscO@cluster0.zuufur8.mongodb.net/',
  )
  .then((res) => {
    console.log('databse connected');
  });
