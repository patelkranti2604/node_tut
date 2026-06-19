require('dotenv').config({ quiet: true });
const connectToDB = require('./src/config/db');
const app = require('./src/app');
const port = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectToDB();

        app.listen(port, () => {
            console.log('server is running on port:', port);
        });
    } catch (err) {
        console.error('failed to start server:', err.message);
        process.exit(1);
    }
}

startServer();
