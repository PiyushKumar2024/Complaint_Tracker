const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { getJwtSecret } = require('./utils/jwt');
const app = require('./app');

dotenv.config();
getJwtSecret();
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[Server]: Listening on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(`[Health Check]: http://localhost:${PORT}/api/health`);
});
