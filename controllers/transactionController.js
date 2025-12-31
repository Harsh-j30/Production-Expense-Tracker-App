const transectionModel = require("../models/transactionModel");
const moment = require("moment")

const getTransection= async(req,res)=>{
   
    try {
    const { frequencyy, selectedDate ,type} = req.body;

    const query = {
      userid: req.body.userid,   // ✔ FIXED
    };

    // ✔ If not custom – last X days
    if (frequencyy !== "custom") {
      query.date = {
        $gt: moment().subtract(Number(frequencyy), "d").toDate(),
      };
    } 
    
    // ✔ If custom – between two selected dates
    else {
      query.date = {
        $gte: selectedDate[0],
        $lte: selectedDate[1],
      };
    }

     if (type !== "all") {
      query.type = type;   // ✔ THIS WAS MISSING
    }

    const transections = await transectionModel.find(query)

    res.status(200).json(transections);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
}

const addTransection= async(req,res)=>{
    try{
        const newTransection = new transectionModel(req.body)
        await newTransection.save();
        res.status(200).send("Transection Created Successfully")
    }
    catch(error){
        console.log(error);
        res.status(500).send(error);
    }
}

const deleteTransection= async(req,res)=>{
  try{
    await transectionModel.findOneAndDelete({_id: req.body.transactionId})
    res.status(200).json("Transection Deleted Successfully")
  }
  catch(error){
    console.log(error);
    res.status(500).json(error);
  }
}

const editTransection= async(req,res)=>{
    try{
        await transectionModel.findOneAndUpdate({_id: req.body.transactionId},req.body.payload)
        res.status(200).json("Transection Updated Successfully")
    }
    catch(error){
        console.log(error);
        res.status(500).json(error);
    }
}

module.exports={getTransection,addTransection,editTransection,deleteTransection};