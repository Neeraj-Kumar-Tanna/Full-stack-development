const express = require("express");
const cors = require("cors");
const path = require("node:path");
const mongoose = require("mongoose");

const app = express();

const frontend_path = path.join(__dirname , "../public");

app.use(express.json());
app.use(cors());
app.use(express.static(frontend_path));

const parents = require("./model/parents_model");

app.get("/api/health", (req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.status(connected ? 200 : 503).json({
        status: connected ? "ok" : "unavailable",
        database: connected ? "connected" : "disconnected"
    });
});

app.post("/api/parents" , async (req ,res)=>{
    try {
        const {father , mother , sister} = req.body;
        await parents.create({ father, mother, sister });
        res.status(200).json("data added");
    } catch (error) {
        console.error("POST /api/parents failed:", error.message);
        res.status(500).json("error in adding data");
    }
});

app.get("/api/parents" , async (req , res)=>{
    try {
        const data = await parents.find();
        res.status(200).json(data);
    } catch (error) {
        console.error("GET /api/parents failed:", error.message);
        res.status(500).json("error in fetching data");
    }
})

app.delete("/api/parents/:id" , async (req , res)=>{
    try {
        await parents.findByIdAndDelete(req.params.id);
        res.status(200).json("data is deleted");
    } catch (error) {
        console.error("DELETE /api/parents/:id failed:", error.message);
        res.status(500).json("failed to delete");
    }
})
 
            app.get("*wild" , async (req , res)=>{
                await res.sendFile(frontend_path , "/index")
                    .then(()=>console.log("wild sus"))
                    .catch(()=>console.log("wild fail"))
            });

module.exports = app;
