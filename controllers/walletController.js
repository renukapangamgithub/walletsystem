import Wallet from "../models/Wallet.js";

export const getWalletBalance = async (req, res) => {
    try {
        const client_id = req.headers["client-id"];

        const wallet = await Wallet.findOne({ client_id });

        if (!wallet) {
            return res.json({ balance: 0 });
        }

        res.json({
            client_id,
            balance: wallet.balance
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};