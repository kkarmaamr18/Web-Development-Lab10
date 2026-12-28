const mongoose = require("mongoose");
const app = require("./app");

const port = process.env.PORT || 5000;

app.listen(port, "0.0.0.0", () => console.log(`Listening on ${port}`));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.log(error));
