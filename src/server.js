// Remove dotenv from here
import app from './app.js';

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running in port - ${PORT}`);
});