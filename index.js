import express from "express";
import cors from "cors";
import db from "./DB/database.js";
import router from "./routes/userRoutes.js";

const app = express();
 
app.use(express.json());
app.use(cors());

 
app.use('/api/users', router);


app.get('/', async (req, res) => {
    try {
        await db.query("SELECT 1");
        res.send("Server & DB working");
    } catch (error) {
        console.error(error);
        res.status(500).send("DB error");
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});