import mongoose from "mongoose";

const walletSchema = new mongoose.Schema({
    client_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    balance: {
        type: Number,
        default: 0
    }
});

export default mongoose.model("Wallet", walletSchema);