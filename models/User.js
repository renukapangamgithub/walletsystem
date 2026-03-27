import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    role: {
        type: String,
        enum: ["admin", "client"],
        default: "client"
    }
});

export default mongoose.model("User", userSchema);