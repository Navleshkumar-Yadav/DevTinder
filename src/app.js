const express = require("express");
const app = express();

// app.use((req,res)=>{
//         res.send("kya kar rahe ho bhai");
// });
app.use("/test",(req,res)=>{
        res.send("kya kar rahe ho bhai");
})
app.use((req,res)=>{
        res.send("kya kar rahe ho");
})

app.listen(3000,()=>{
        console.log("Server is successfully listening on port 3000");
});