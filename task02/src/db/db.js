const mongoose = require("mongoose")


async function connectDB() {

    await mongoose.connect("mongodb+srv://vishakhajha1407_db_user:CyNpXwdhlfY3i7gF@cluster0.bnu5qrw.mongodb.net/notes")

    console.log("Connected to DB")
}

module.exports = connectDB