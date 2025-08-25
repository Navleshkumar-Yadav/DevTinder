// middlewares/auth.js
const adminAuth = (req, res, next) => {
    console.log("Admin auth is getting checked!!");
    const token = "xyz";
    const isAdminAuthorized = token === "xyz";
    if (!isAdminAuthorized) {
        return res.status(401).send("Unauthorized request");
    }
    next();
};

const userAuth = (req, res, next) => {
    console.log("User auth is getting checked!!");
    const token = "xyz";
    const isAdminAuthorized = token === "xyz";
    if(!isAdminAuthorized){
        req.status(401).send("Unauthorized request");

    }
    else{
        next();

    }
    // same logic as adminAuth, or customize for users
    
};

module.exports = {
    adminAuth,
    userAuth
};
