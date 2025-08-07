import express, {Request, Response} from "express"
import users from "./mockData";


const app = express();

app.get("/", (req,res)=>{

    res.json("Hello World");
})

// get all users

app.get("/users", (req,res)=>{

    res.json(users);
})
app.get("/users/:id", (req,res)=>{
    const {id} = req.params;
    const user = users.find(u => u.id === id
        
    );
    res.json(user);
})

app.listen(8000, () => {
    console.log("Server is running on https://localhost:8000");
});