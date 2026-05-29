const express = require("express");
const Cart = require("../models/Cart");
const auth = require("../middleware/auth");

const router = express.Router();

// Add product to cart
router.post("/cart", auth, async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const cartItem = await Cart.create({
            productId,
            quantity,
            userId: req.user.id
        });
        res.status(201).json(cartItem);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.put("/cart/:id", auth, async (req, res) => {
    try {
        const updatedCart = await Cart.findByIdAndUpdate(
            req.params.id,
            {
                quantity: req.body.quantity
            },
            {
                new: true
            }
        );

        if (!updatedCart) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json(updatedCart);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.delete("/cart/:id", auth, async (req, res) => {
    try {
        const deletedCart =
            await Cart.findByIdAndDelete(
                req.params.id
            );

        if (!deletedCart) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            message: "Cart item deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }

});

module.exports = router;