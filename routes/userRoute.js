const { loginController, registerController } = require("../controllers/userController")

const express = require('express')

//router object 
const router =express.Router()

//route for user Login
router.post('/login',loginController);
//route for user registration
router.post('/register',registerController);

module.exports= router