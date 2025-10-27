import express from "express";
import Listing from "../models/Listing.js";

const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const newListing = new Listing(req.body);
    await newListing.save();
    res.status(201).json(newListing);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


router.get("/", async (req, res) => {
  try {
    const listings = await Listing.find();
    res.json(listings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/add", async (req, res) => {
  try {
    const { name, price, location, description, available } = req.body;
    const newListing = new Listing({
      name,
      price,
      location,
      description,
      available: available ?? true,
    });

    await newListing.save();
    res.status(201).json({ message: "Listing added successfully!", listing: newListing });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
