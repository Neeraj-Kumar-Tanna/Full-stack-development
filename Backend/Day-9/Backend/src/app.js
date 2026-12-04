const express = require("express");
const cors = require("cors");
const path = require("node:path");

const app = express();

const frontend_path = path.join(__dirname , "../public");

app.use(express.json());
app.use(cors());
app.use(express.static(frontend_path));

const parents = require("./model/parents_model");


app.post("/api/parents" , async (req ,res)=>{
    const {father , mother , sister} = req.body;
    await parents.create({
        father,
        mother,
        sister
    })
    .then(()=>{
        res.status(200).json("data added");
    })
    .catch(()=>{
        res.status(500).json("error in adding data");
    })
    
});

app.get("/api/parents" , async (req , res)=>{
    const data = await parents.find();
    
    res.status(200).json(data);
})

app.delete("/api/parents/:id" , async (req , res)=>{
    await parents.findByIdAndDelete(req.params.id)
    .then(()=>{
            
            res.status(200).json("data is deleted")
        })
        .catch(()=>{
            res.status(500).json("failed to delete");
        })
})
 
            app.get("*wild" , async (req , res)=>{
                await res.sendFile(frontend_path , "/index")
                    .then(()=>console.log("wild sus"))
                    .catch(()=>console.log("wild fail"))
            });

module.exports = app;
