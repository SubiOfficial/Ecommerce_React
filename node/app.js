const express = require("express");
const app = express();

const port = 2000;

app.get("/res",(req,res)=>{
    res.send("Hello ");
})


app.listen(port,()=>{
    console.log(`Server running in ${port} port`);
})