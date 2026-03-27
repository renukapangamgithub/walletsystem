import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    client_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    amount: Number,
    fulfillmentId: String,
    status: {
        type: String,
        default: "created"
    }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);