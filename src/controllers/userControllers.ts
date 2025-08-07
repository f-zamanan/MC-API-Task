import express, { Request, Response } from "express";
import users from "../mockData";


// Controller to get all users from mock data
const getAllUsers = (req: Request, res: Response) => {
    try {
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

// Controller to get a user by ID from mock data
const getUserById = (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = users.find(user => user.id === id);
       res.json(user)
    } catch (error) {
        console.error("Error fetching user by ID:", error);
        res.status(500).json({ message: "Internal Server Error" });   
    }
}

export {getAllUsers, getUserById};