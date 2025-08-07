import express, {Request, Response} from "express"


const app = express();

app.get("/", (req,res)=>{

    res.json("Hello World");
})

app.listen(8000, () => {
    console.log("Server is running on https://localhost:8000");
});