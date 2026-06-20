const express = require('express');
const jwt = require('jsonwebtoken');
const UserModel = require("../model/UserModel");



const registerUser = async(req, res) => {
   

      try{
              const {email , password} = req.body;

             const user = await UserModel.create({
                email: email,
                password: password
              })
              res.status(201).json({
                message: "User created successfully",
                user: user
              })
      }
      catch(err){
        res.status(404).json({
            message: "create user failed"
        })
      }
      
}


const loginUser = async(req, res) => {

    const user = await UserModel.findOne({
        email: req.body.email,
        password: req.body.password
        
    })

    if(!user){
       return res.status(404).json({
            message: "User Not Found"
        })
    }

    if(user.password !== password){
        return res.status(401).json({
            message: "password invalid"
        })
    }

    const token = jwt.sign(
        {
            email: user.email
        },
        "secretKey",
        {
            expiresIn: "1h"
        }
    )
    res.json({
        message: "Login successfully",
        token
    })


    
}


const profileUser = async(req, res) => {
       res.json({
        message : "profile data",
        user: req.user,
       })
}

module.exports = {
    registerUser,
    loginUser,
    profileUser
}

