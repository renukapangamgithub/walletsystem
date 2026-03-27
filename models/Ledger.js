import mongoose from "mongoose";

const ledgerSchema = new mongoose.Schema({
    client_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    type: String, // credit or debit
    amount: Number
}, { timestamps: true });

export default mongoose.model("Ledger", ledgerSchema);