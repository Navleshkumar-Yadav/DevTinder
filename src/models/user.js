const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
        firstName: {
                type: String
        },
        secondName: {
                type: String
        },
        emailId: {
                type: String
        },
        password: {
                type: String
        },
        age: {
                type: Number
        },
        gender: {
                type: String
        }




});// mongoose,model
// const UserModel = mongoose.model("User",UserSchema);
// module.exports = userModel;
module.exports = mongoose.model("User",UserSchema);