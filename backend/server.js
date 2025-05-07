const express = require("express");
const db = require("./db.js");
const cors = require("cors");

const app = express();

const PORT = 8080;
app.use(cors());
app.use(express.json());

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});

app.get("/artists", async (req, res) => {
    try {
    const query = "SELECT * FROM artists";
    const [result] = await db.query(query); // Execute the query and wait for the result
    console.log("Success in Reading MySQL");
    res.status(200).send(result); // Send the results as the response
    } catch (err) {
    // If an error occurs, catch it and send an appropriate error response
    console.error("Error in Reading MySQL :", err);
    res.status(500).send({ error: 'An error occurred while fetching items.' });
    }
   });
