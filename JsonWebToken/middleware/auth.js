const jwt = require("jsonwebtoken");
const auth = (req, res, next) => {

     const token = req.headers.authorization?.split(' ')[1];

     if(!token){
       return res.status(401).json({
            message: "token is not found"   
        })
     }
      
     try{    
     const decoded = jwt.verify(token, secretKey)
       req.user = decoded
       next();
     }
     catch(err){
        res.status(401).json({
            message : "invalid token"
        })
     }
}



module.exports = auth;