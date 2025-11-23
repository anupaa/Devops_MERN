import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors())
app.use(express.json());


const PORT = process.env.PORT || 8500
const URL = process.env.MONGODB_URL

mongoose.connect(URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("MONGODB CONNECTED SUCCESSFULLY..."))
    .catch(err => console.log(err))

const FormModel = mongoose.model("FORMS", new mongoose.Schema({
    userName: String,
    password: String,
}))

app.get("/", (req, res) => {
    res.send("Gotcha, Server Working")
})
app.post("/api/form-submit", async (req, res) => {
    try {
        {/* I KNOW WE NEED TO STORE THE PASSWORD IN ENCRYPTED FORMAT. */ }
        console.log(req.body)
        const data = new FormModel(req.body);
        await data.save();
        return res.status(201).json({ status: "success", message: "User LoggedIN Successfully." })
    } catch (error) {
        console.log("err:", error)
        return res.status(500).json({ status: "error", message: "Unable to signIN." })
    }
})

app.listen(PORT, function () { console.log(`Server running on port ${PORT}`) })