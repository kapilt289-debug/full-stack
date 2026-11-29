import express from "express"
import cors from "cors"

const app = express()

app.use(express.json())
app.use(cors(
    {
        origin:[
        "http://localhost:5173",
        "http://localhost:5174"
        ],
        credentials: true,
        // methods:["GET","POST"],
        // allowedHeaders:["Content-Type", "Authorization"]
    }
))


// API route 
app.get("/api/message", (req,res) => {
    res.json({message:"hello kapil your server is runing"})
});


const PORT = 3000
app.listen(PORT,"0.0.0.0", () => 
    console.log(`server is runing at http://localhost:${PORT}`),
);
