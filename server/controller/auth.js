import mongoose from "mongoose";
import user from "../models/auth.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const Signup = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const exisitinguser = await user.findOne({ email });
    if (exisitinguser) {
      return res.status(409).json({ message: "User already exist" }); //resource conflict status code
    }

    const hashpassword = await bcrypt.hash(password, 12);
    const newuser = await user.create({
      name,
      email,
      password: hashpassword,
    });

    const token = jwt.sign( //issue token after the user is created
      { email: newuser.email, id: newuser._id, tokenVersion: newuser.tokenVersion },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    // Prevent password hash exposure
        const userData = newuser.toObject();
        delete userData.password;
    
    //test token
    //console.log(jwt.decode(token))

    res.status(201).json({ data: userData, token }); //new resource created status code
  } catch (error) {
    console.log(error)
    res.status(500).json({
      message: 'Something went wrong'
    });
    return;
  }
};
export const Login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const exisitinguser = await user.findOne({ email }).select("+password");
    if (!exisitinguser) {
      return res.status(404).json({ message: "User does not exist" });
    }

    const ispasswordcrct = await bcrypt.compare(
      password,
      exisitinguser.password
    );
    if (!ispasswordcrct) {
      return res.status(400).json({ message: "Invalid password" });
    }
    const token = jwt.sign(
      { 
        email: exisitinguser.email, 
        id: exisitinguser._id, 
        tokenVersion: exisitinguser.tokenVersion 
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );
    
    // Remove password hash from response
        const userData = exisitinguser.toObject();
        delete userData.password;
    
    //test token
    //console.log(jwt.decode(token))
        
    res.status(200).json({ data: userData, token });
  } catch (error) {
    res.status(500).json("something went wrong..");
    return;
  }
};
export const getallusers = async (req, res) => {
  try {
    const alluser = await user.find();
    res.status(200).json({ data: alluser });
  } catch (error) {
    res.status(500).json("something went wrong..");
    return;
  }
};

export const updateprofile = async (req, res) => {
    try {
        const { id: _id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(_id)) {
            return res.status(400).json({
                message: "User unavailable"
            });
        }

        // Ensure users can only modify their own profile
        if (_id !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not authorized to update this profile"
            });
        }

        if (!req.body?.editForm) {
            return res.status(400).json({
                message: "Profile details are required"
            });
        }

        const { name, about, tags } = req.body.editForm;

        const updatedProfile = await user.findByIdAndUpdate(
            _id,
            {
                $set: { name, about, tags }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProfile) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            data: updatedProfile
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Something went wrong"
        });
    }
};
