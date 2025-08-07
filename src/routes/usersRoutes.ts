import { Router } from "express";
import { getAllUsers, getUserById } from "../controllers/userControllers";


const usersRouter = Router();

//GET ALL USERS
usersRouter.get("/", getAllUsers);
//GET USER BY ID
usersRouter.get("/:id", getUserById);

export default usersRouter;