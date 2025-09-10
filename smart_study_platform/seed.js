const mongoose = require("mongoose");
require("dotenv").config();

const Student = require("./backend/models/Student");

// Sample student data
const students = [
  {
    studentId: "STU001",
    email: "dustbin472@gmail.com",
    materials: [
  "https://drive.google.com/drive/folders/1SRTLC7QJjNKZh3gVXcNsGGscxRJ5qQYu?usp=sharing",
  // other links...
  "https://example.com/notes/algorithms.pdf"
  ]
  },
  {
    studentId: "STU002",
    email: "student2@example.com",
    materials: [
      "https://example.com/notes/dbms.pdf",
      "https://drive.google.com/file/d/xyz456/view"
    ]
  },
  {
    studentId: "STU003",
    email: "student3@example.com",
    materials: [
      "https://example.com/notes/os.pdf",
      "https://example.com/notes/networking.pdf"
    ]
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected...");

    await Student.deleteMany({});
    console.log("Old data removed.");

    await Student.insertMany(students);
    console.log("Sample data inserted successfully.");

    mongoose.connection.close();
  } catch (error) {
    console.error(error);
    mongoose.connection.close();
  }
};

seedData();
