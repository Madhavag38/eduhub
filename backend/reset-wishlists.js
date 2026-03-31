require('dotenv').config();
const mongoose = require('mongoose');
const { WishlistModel, Usermodel } = require('./database/db');
async function resetWishlists() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to MongoDB\n');
        await WishlistModel.deleteMany({});
        console.log('✅ Cleared all existing wishlists\n');
        const users = await Usermodel.find({});
        console.log(`Found ${users.length} users\n`);
        for (const user of users) {
            await WishlistModel.create({
                userId: user._id,
                courses: []
            });
            console.log(`✅ Created empty wishlist for user: ${user.email}`);
        } 
        console.log('\n✅ All wishlists reset successfully!');
        await mongoose.disconnect();
    } catch (error) {
        console.error('Error:', error.message);
    }
}
resetWishlists();