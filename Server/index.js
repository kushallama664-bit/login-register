const express = require("express")
const mongoose= require("mongoose")
const cors = require ("cors")
const EmployeeModel= require('./models/Employee')

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect("mongodb://127.0.0.1:27017/register")
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  EmployeeModel.findOne({ email: email })
    .then(user => {

      if (!user) {
        return res.json("No record existed");
      }

      if (user.password === password) {
        return res.json("success");
      } else {
        return res.json("the password is incorrect");
      }

    })
    .catch(err => {
      res.json(err);
    });
});
app.post('/register', (req, res) => {
  EmployeeModel.create(req.body)
    .then(employee => {
      console.log("Saved Successfully:", employee);
      res.json(employee);
    })
    .catch(err => {
      console.log("Error:", err);
      res.json(err);
    });
});
app.listen(3001,()=>{
    console.log("server is running")
})