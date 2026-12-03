
const express = require("express");
const cors = require("cors");
const path = require("node:path");


const app = express();
app.use(express.json());
app.use(cors());

const std_model = require("./models/cllg_student");
const frontendDistPath = path.resolve(__dirname, "../dist");
app.use(express.static(frontendDistPath));



app.post("/names" , async (req , res)=>{ 
    const {name , section , age} = req.body;

    const std_data = await std_model.create({
        name , 
        section,
        age
    });

    res.status(201).json(std_data);
})

app.get("/names" , async (req , res)=>{
    const data = await std_model.find();
    res.status(201).json(data);
});

app.delete("/names/:id", async (req , res)=>{
    const data = await std_model.findByIdAndDelete(req.params.id);
    res.status(200).json(data);
});


app.get("*random" , async (req , res)=>{
    res.sendFile(frontendDistPath , "/index");
});

module.exports = app;