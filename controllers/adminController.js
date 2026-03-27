import Wallet from "../models/Wallet.js";
import Ledger from "../models/Ledger.js";

export const creditWallet = async (req, res) => {
    try {
        const { client_id } = req.body;
        const amount = Number(req.body.amount);

        if (!amount) {
            return res.status(400).json({ message: "Invalid amount" });
        }

        let wallet = await Wallet.findOne({ client_id });

        if (!wallet) {
            wallet = new Wallet({ client_id, balance: 0 });
        }

        wallet.balance += amount;
        await wallet.save();

        await Ledger.create({
            client_id,
            type: "credit",
            amount
        });

        res.json({ message: "Wallet credited", wallet });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const debitWallet = async (req, res) => {
    try {
        const { client_id } = req.body;
        const amount = Number(req.body.amount); 

        const wallet = await Wallet.findOne({ client_id });

        if (!wallet || wallet.balance < amount) {
            return res.status(400).json({ message: "Insufficient balance" });
        }

        wallet.balance -= amount;
        await wallet.save();

        await Ledger.create({
            client_id,
            type: "debit",
            amount
        });

        res.json({ message: "Wallet debited", wallet });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};