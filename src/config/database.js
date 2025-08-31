const mongoose = require("mongoose");
const connectDB = async()=>{
        await mongoose.connect(
        "mongodb+srv://kumarnavlesh604_db_user:jBtQDLESs7HGI0zb@cluster0.1ewxoxg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0" // cluster // return promise

     );
};
connectDB()
  .then(()=>{
        console.log("Database is successfully");
})
.catch((err) =>{
        console.error("Databse cannot be connected!");

});

