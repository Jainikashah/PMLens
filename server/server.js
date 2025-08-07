const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require("uuid");
const fs = require('fs');
const path = require('path')
const dotenv = require('dotenv');

const app = express();
dotenv.config(); // Loads .env
const connectDB = require('./mongo.js'); // Assuming db.js is in the same directory
 
const PORT = process.env.PORT;

// Connect to MongoDB
connectDB();

const User = require('./data/user.js');
const { projectRouter } = require('./routers/project.js');
const { sprintRouter } = require('./routers/sprint.js');
const { taskRouter } = require('./routers/task.js');
const { labelRouter } = require('./routers/label.js');
const { utilRouter } = require('./routers/utils.js');

app.use(cors({
  origin: "*"
}))
app.use(express.json());
// app.use(express.static(path.join(__dirname,  'public', )))

app.use(projectRouter)
app.use(sprintRouter)
app.use(labelRouter);
app.use(utilRouter);
app.use(taskRouter);


app.get('/register/user', async (req, res) => {
  const user = await User.create({
    name: 'test',
    email: 'test.me@gmail.com',
    password: 'test.password',
  })
})

app.get('/signin/user', async (req, res) => {
})


app.listen(PORT, () => {
  console.log("Listening on port: ", PORT)
})