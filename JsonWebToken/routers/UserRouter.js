const { registerUser, loginUser, profileUser } = require("../controller/UserController");
const router = require("express").Router();


router.post('/register', registerUser);

router.post('/login', loginUser);

router.post('/profile', profileUser)


module.exports = router;