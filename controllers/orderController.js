import mongoose from "mongoose";
import Wallet from "../models/Wallet.js";
import Order from "../models/Order.js";
import axios from "axios";

// CREATE ORDER
export const createOrder = async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const client_id = req.headers["client-id"];
        const { amount } = req.body;

        const wallet = await Wallet.findOne({ client_id }).session(session);

        if (!wallet || wallet.balance < amount) {
            throw new Error("Insufficient balance");
        }

        // Deduct wallet
        wallet.balance -= amount;
        await wallet.save({ session });

        // Create Order
        const order = await Order.create([{
            client_id,
            amount
        }], { session });

        // Call Fulfillment API
        const response = await axios.post(
            "https://jsonplaceholder.typicode.com/posts",
            {
                userId: client_id,
                title: order[0]._id
            }
        );

        const fulfillmentId = response.data.id;

        order[0].fulfillmentId = fulfillmentId;
        await order[0].save({ session });

        await session.commitTransaction();
        session.endSession();

        res.status(201).json(order[0]);

    } catch (err) {
        await session.abortTransaction();
        session.endSession();
        res.status(500).json({ message: err.message });
    }
};


// GET ORDER DETAILS
export const getOrder = async (req, res) => {
    try {
        const client_id = req.headers["client-id"];

        const order = await Order.findOne({
            _id: req.params.id,
            client_id
        });

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.json(order);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};