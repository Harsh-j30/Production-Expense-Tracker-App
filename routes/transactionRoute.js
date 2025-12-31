const express = require('express')
const { getTransection, addTransection,editTransection ,deleteTransection} = require('../controllers/transactionController')

//router object 
const router =express.Router()

//route for getTransection
router.post('/get-transection',getTransection)
//route for editTransection
router.post('/edit-transection',editTransection)
//route for addTransection
router.post('/add-transection',addTransection)
//route for deleteTransection
router.post('/delete-transection',deleteTransection)

module.exports= router