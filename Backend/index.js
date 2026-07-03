import 'dotenv/config'
import app from "./src/app.js"
import dbConnect from "./src/config/db.js"
import cloudinary from "./src/config/claudinary.js"

dbConnect()
    .then(() => {
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);

            // Asynchronously test Cloudinary credentials with an authenticated Admin API call
            console.log("Checking Cloudinary API credentials...");
            cloudinary.api.resources({ max_results: 1 })
                .then((result) => {
                    console.log("✅ Cloudinary credentials verified successfully!");
                })
                .catch((err) => {
                    console.error("❌ Cloudinary credentials check failed! Please review your API_KEY and API_SECRET in .env:", err.message || err);
                });
        })
    })
    .catch((err) => {
        console.log("error in db	", err)
    })


