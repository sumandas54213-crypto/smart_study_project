const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");


dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

// Google Drive file serving route
const { getFileStream } = require('./utils/googleDriveService');
app.get('/api/materials/:fileId', async (req, res) => {
	const { fileId } = req.params;
	try {
		const fileStream = await getFileStream(fileId);
		fileStream.on('error', (err) => {
			res.status(500).send('Error streaming file');
		});
		fileStream.pipe(res);
	} catch (err) {
		res.status(404).send('File not found or access denied');
	}
});

// Routes
const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 9000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
