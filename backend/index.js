const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userModel = require('./model/UserSchema');
const bcrypt = require('bcryptjs');



const app = express();

mongoose.connect("mongodb://laila:laila123@ac-cqehmqf-shard-00-00.og9eq8k.mongodb.net:27017,ac-cqehmqf-shard-00-01.og9eq8k.mongodb.net:27017,ac-cqehmqf-shard-00-02.og9eq8k.mongodb.net:27017/usermanagement?ssl=true&replicaSet=atlas-rjacr0-shard-0&authSource=admin&appName=Cluster0")
.then(()=>{
    console.log("Database connected successfully");
})
.catch((err)=>{
    console.error("Database connection error:", err);
});
app.use(cors());
app.use(express.json());

app.post('/signup', async (req, res) => {
    // res.status(200).json({
    //     message:"Signup successful"
    // });
    try {
        const data = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);
        const hashedconfirmPassword = await bcrypt.hash(data.confirmPassword, salt);

        const userdata=await userModel.create({
            firstName:data.firstName,
            lastName:data.lastName,
            username:data.username,
            email:data.email,   
            phone:data.phone,
            password:hashedPassword,
            confirmPassword:hashedconfirmPassword,
            dob:data.dob
        });
        if(userdata){
        res.status(200).json({message:"User created successfully"})
    }
    else{
        res.status(404).json({message:"User creation failed"})
    }
    } catch (error) {
        res.status(500).json({message:"error during user creation",error: error.message
        })
    }
});
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;   

        console.log("Login Data:", { email, password });

        const user = await userModel.findOne({ email: email });

    console.log("User found:", user);

        if (!user) {
          return res.status(400).json({
                 success: false,
                  message: "Invalid email or password" });
        }
     const isMatch = await bcrypt.compare(password, user.password);
     if (!isMatch) {
            return res.status(406).json({ message: "Invalid credentials" });
        }
        
          res.status(200).json({
                 success: true,
                  message: "Login successful" });
        
    } catch (error) {
       return res.status(500).json({
            success: false,
             message: "Server error"});
    }
});



app.listen(5007, () => {
    console.log("Server is running ");
})