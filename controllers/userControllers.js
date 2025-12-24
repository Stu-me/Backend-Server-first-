const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

//@desc Register user
//@routes POST /api/user/register
//@access private

const registerUser = asyncHandler(async (req, res) => {
  const { userName, email, password } = req.body;
  if (!userName || !email || !password) {
    res.status(400);
    throw new Error("Fill all the fields to register");
  }
  const userAvailable = await User.findOne({ email });
  if (userAvailable) {
    res.status(400);
    throw new Error("User already registered");
  }
  const hashedPassword = await bcrypt.hash(password, 13);
  console.log("hashed password is :", hashedPassword);
  // created an object of the model based on the User or schema values are thier in user
  // now before creating we have made email unique so it will search before pushing the values in the db with schema model user
  const user = await User.create({
    userName,
    email,
    password: hashedPassword,
  });
  console.log(`User created ${user}`);
  if (user) {
    // all data thier
    res.status(201).json({ _id: user.id, email: user.email });
  } else {
    res.status(400);
    throw new Error("User data not valid");
  }
});

//@desc Login user
//@routes POST /api/user/login
//@access private

const loginUser = asyncHandler(async (req, res) => {
    // handle missing elements 
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("Enter both email and password");
  }
  // checking validation in the databse through User schema 
  const user = await User.findOne({ email });
  // valid user 
  if (user && (await bcrypt.compare(password, user.password))) {

    // creating a custom token for the user
    const accessToken = jwt.sign(
      {
        user: {
          //payload
          userName: user.userName,
          email: user.email,
          id: user._id,
        },
      },
      //secret
      process.env.ACCESS_TOKEN_SECRET,
      //OPTIONS
      { expiresIn: "20m" }
    );
    res.status(200).json({accessToken});
  }else{
    res.status(401);
    throw new Error("Your credentials where not correct")
  }
  res.send(400);
  throw new Error("user not found");
  // compare password given with the hashed
  res.send("user logined");
});

//@desc Current user info
//@routes GET /api/user/current
//@access private

const currentUser = asyncHandler(async (req, res) => {
  res.json(req.user.id);
});

module.exports = { registerUser, loginUser, currentUser };
