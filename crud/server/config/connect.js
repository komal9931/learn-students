const mongoose = require("mongoose");

const dbconnect = async () => {
  await mongoose.connect(process.env.mongdb_url);
};
module.exports = dbconnect;
