const express = require("express");
const app = express();

const { adminAuth, userAuth } = require("./middlewares/auth");

// Apply middlewares
app.use("/admin", adminAuth);
// app.get("/user",userAuth,(req,res)=>{
//         res.send("User Data Sent");
// })

app.post("user/login",(req,res)=>{
        res.send("User logged in successfully");
});

app.get("/user/data",userAuth,(req,res)=>{
        res.send("User Data Sent");
});

// app.use("/user", userAuth);

// Routes
app.get("/admin/getAllData", (req, res) => {
    res.send("All Data Sent");
});

app.get("/admin/deleteUser", (req, res) => {
    res.send("Deleted the user");
});

// Start server
app.listen(3000, () => {
    console.log("Server is successfully listening on port 3000");
});

// app.use((req,res,next)=>{
//         // res.send("kya kar rahe ho bhai");
//         console.log("How are you");
//         // res.send("Hello");
//         next();
        
//        },
//         (req,res,next1)=>{
//                 next1();
//                 // res.send("2nd response");
//         },
//           (req,res)=>{
//                 res.send("3rd response");
//         }

// );
// // app.use("/hello",(req,res)=>{
//         res.send("kya kar rahe ho bhai");
// })
// app.use("/hello/2",(req ,res)=>{
//         res.send("kaise ho");
// });
// app.use("/how",(req,res)=>{
//         res.send("kya kar rahe ho bhai");
// })
// app.use((req,res)=>{
//         res.send("kya kar rahe ho");
// })
// app.get("/user/:userId/:name/:password",(req,res)=>{
//         console.log(req.params);
//         res.send({firstName: "Navlesh", middleName:"Kumar" ,lastName : "Yadav"});
// });
// app.post("/user",(req,res)=>{
//         res.send("Data is Saved successfully");
// });
// app.delete("/user",(req,res)=>{
//         res.send("Data deleted successfully");
// })
// app.put("/user",(req,res)=>{
//         res.send({firstName: "Ranjesh" , middleName: "Yadav" });
// })
// app.patch("/user",(req,res)=>{
//         res.send({"FirstName": "Ramkaran"});
// })
// export



// routes maintain the orders