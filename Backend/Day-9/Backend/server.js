require("dotenv").config();

const app = require("./src/app");
const connectToDB = require("./src/config/parents_db");

const startServer = async () => {
    try {
        await connectToDB();

        const port = process.env.PORT || 3000;
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();