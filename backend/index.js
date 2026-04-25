require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { adminRoute } = require("./routes/admin");
const { userRoute } = require("./routes/user");
const { courseRoute } = require("./routes/course");
const { wishlistRoute } = require("./routes/wishlist"); 
const { paymentRoute } = require("./routes/payment");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/v1/user", userRoute);
app.use("/api/v1/admin", adminRoute);
app.use("/api/v1/course", courseRoute);
app.use("/api/v1/wishlist", wishlistRoute); 
app.use("/api/v1/payment", paymentRoute);
async function main() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected");
        const port = process.env.PORT || 3000;
        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });
    } catch (e) {
        console.error("Database connection failed:", e.message);
    }
}
main();