import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  landlord: { type: String, required: true },
  image: { type: String } 
});

const Listing = mongoose.model("Listing", listingSchema);

export default Listing;
