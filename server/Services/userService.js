const userModel = require("../Models/userModel");
const { createRandomHexColor } = require("./helperMethods");
const { generateToken } = require("../Middlewares/auth"); // Import here

const register = async (user, callback) => {
    const newUser = userModel({ ...user, color: createRandomHexColor() });
    await newUser
        .save()
        .then((result) => {
            const token = generateToken(result._id, result.email); // Generate token
            return callback(false, { message: "User created successfully!", token, user: result });
        })
        .catch((err) => {
            return callback({ errMessage: "Email already in use!", details: err });
        });
};

const login = async (email, callback) => {
    try {
        let user = await userModel.findOne({ email });
        if (!user) return callback({ errMessage: "Your email/password is wrong!" });
        
        const token = generateToken(user._id, user.email); // Generate token
        return callback(false, { ...user.toJSON(), token }); 
    } catch (err) {
        return callback({ errMessage: "Something went wrong", details: err.message });
    }
};

module.exports = { register, login, getUser: require("./userService").getUser, getUserWithMail: require("./userService").getUserWithMail };
const getUser = async (id, callback) => {
  try {
    let user = await userModel.findById(id);
    if (!user) return callback({ errMessage: "User not found!" });
    return callback(false, { ...user.toJSON() });
  } catch (err) {
    return callback({
      errMessage: "Something went wrong",
      details: err.message,
    });
  }
};

const getUserWithMail = async (email, callback) => {
  try {
    let user = await userModel.findOne({ email });
    if (!user)
      return callback({
        errMessage: "There is no registered user with this e-mail.",
      });
    return callback(false, { ...user.toJSON() });
  } catch (error) {
    return callback({
      errMessage: "Something went wrong",
      details: error.message,
    });
  }
};

module.exports = {
  register,
  login,
  getUser,
  getUserWithMail,
};