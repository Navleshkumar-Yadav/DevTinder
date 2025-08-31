const express = require("express");
require("./config/database");
const app = express();
const User = require("./models/user");
app.use(express.json()); 
app.post("/singup",async(req,res)=>{
    const user = new User({
        firstName: "Akshay",
        lastName: "Yadav",
        emailId: "navleshkumar604@gmail.com",
        password: "navlesh123"

    });
    try{
    await user.save(); 
    res.send("user added sucessfully")


    }
    catch(err){
        res.status(400).send("Error saving the user"+err.message);


    }
    /// promise
    // creating a new instanmces of the user models
    // const user = new User(userObj);
});// route handler

// require("./config/database");
// require("./config/database");

// const { adminAuth, userAuth } = require("./middlewares/auth");

// Apply middlewares
// app.use("/admin", adminAuth);
// app.get("/user",userAuth,(req,res)=>{
//         res.send("User Data Sent");
// })

// app.post("user/login",(req,res)=>{
//         res.send("User logged in successfully");
// });

// app.get("/getUserData",(req,res)=>{
//     // logic of Dtaa call and get user data
   
//     throw new Error("dvvdghadvHJS");

//     res.send("User Data Sent");
// })
// // app.get("/user/data",userAuth,(req,res)=>{
// //         res.send("User Data Sent");
// // });

// // app.use("/user", userAuth);

// // Routes
// // app.get("/admin/getAllData", (req, res) => {
// //     res.send("All Data Sent");
// // });

// // app.get("/admin/deleteUser", (req, res) => {
// //     res.send("Deleted the user");
// // });

// //Start server
// app.use("/",(err,req,res,next)=>{
//     if(err){
//         res.status(500).send("something went wrong");
//     }
// })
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