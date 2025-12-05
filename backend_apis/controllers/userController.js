const authMiddleware = require("../../middlewares/authMiddleware");
const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

const userController = {
    signUp: async (req, res) => {
        const {name, mobile, email, password, account_type, role} = req.body;
        try {
            const isUserExistWithName = await User.findOne({where: {mobile: mobile}});
            if(isUserExistWithName){
                return res.status(400).json({
                    success: false,
                    message: `User already exists with name ${mobile}`
                })
            }
            const newUser = await User.create({name, mobile, email, password, account_type, role});
            const token = authMiddleware.generateToken(newUser.id);
            authMiddleware.setTokenCookie(res, token);
            delete newUser.password;
            
            res.status(200).json({
                success: true,
                message: `User created successfully with name ${name}`,
                user: newUser,
                token
            })
        } catch (error) {
            console.error("Error creating user:", error);
            res.status(500).json({
                success: false,
                message: `Error creating user, please try again later!`
            })
        }
    },

    login: async (req, res) => {
        const {email, password} = req.body;
        try {
            const user = await User.findOne({where: {email}});
            if(!user){
                return res.status(404).json({
                    success: false,
                    message: `User not found with given ${email}!`
                })
            }

            const isPasswordValid = await bcrypt.compare(password, user.password);
            if(!isPasswordValid){
                return res.status(401).json({
                    success: false,
                    message: `User not authorized, Password is invalid!`,
                    userId: user.id
                })
            }
            const token = authMiddleware.generateToken(user.id);
            authMiddleware.setTokenCookie(res, token);
            const response = user.toJSON();
            delete user.password;
            res.status(200).json({
                success: true,
                message: `Hey ${user.name}! You logged in successfully.`,
                user: response,
                token: token
            })
        } catch (error) {
            console.log("Error login user:", error);
            res.status(500).json({
                success: false,
                message: `Error login you account, try again later!`
            })
        }
    },

    getAllUsers: async(req, res) => {
        try {
            const users = await User.findAll({
                attributes: {exclude: ["password"]}
            });
            const response = users.filter(user => user.id !== req.user.id);
            res.status(200).json({
                success: true,
                message: "Users fetched successfully!",
                users: response
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Error fetching users!",
                error: error.message
            })
        }
    },

    getUserDetailsById: async (req, res) => {
        const {id} = req.user
        try {
            const user = await User.findByPk(id);
            if(!user){
                return res.status(404).json({
                    success: false,
                    message: `User not found with given id ${id}`
                });
            };
            const response = user.toJSON();
            delete response.password;

            res.status(200).json({
                success: true,
                message: "User profile fetched successfully.",
                data: response
            })
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Error fetching user profile!",
                error: error.message
            })   
        }
    },

    update: async (req, res) => {
      const { id } = req.user;
      try {
        const user = await User.findByPk(id);
        if (!user) {
          return res.status(404).json({
            success: false,
            message: `User not found with given id ${id}`,
          });
        }
        await user.update(req.body);
        user.save();
        
        res.status(200).json({
            success: true,
            message: "User profile updated successfully.",
            data: user
        })
      } catch (error) {
            res.status(500).json({
                success: false,
                message: "Error updating user profile!",
                error: error.message
            })  
      }
    }
};

module.exports = userController;