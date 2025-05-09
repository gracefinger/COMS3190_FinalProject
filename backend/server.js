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

   app.post("/artists", async (req, res) => {
    try {
        // Validate if body contains data
        if (!req.body || Object.keys(req.body).length === 0) {
            const msg = "POST:Bad request: No data provided.";
            console.log(msg);
            return res.status(400).send({ error: msg });
        }
        // Check if the table exists
        const [tableExists] = await db.query("SHOW TABLES LIKE 'artists'");
        if (tableExists.length === 0) {
            const msg = "POST:Table does not exist";
            console.log(msg);
            return res.status(404).send({ error: msg });
        }
        // Check if the 'product' exists
        const itemId = req.body.id;
        const [productExists] = await db.query("SELECT * FROM artists WHERE id = ?", [itemId]);
        if (productExists.length > 0) {
            // Item exists
            const msg = "POST:Item already exists";
            console.log(msg);
            return res.status(409).send({ error: msg });
        }
        // Proceed to add new item
        console.log(req.body);
        const { id, name, description, genre, url, topSongs0, topSongs1, topSongs2, submittedBy, adminSubmission } = req.body;
        const insertSql = "INSERT INTO artists (id, name, description, genre, url, topSongs0, topSongs1, topSongs2, submittedBy, adminSubmission) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        const insertResult = await db.query(insertSql, [id, name, description, genre, url, topSongs0, topSongs1, topSongs2, submittedBy, adminSubmission]);
        // success
        const msg = "POST:Success in Posting MySQL" + insertResult;
        console.log(msg);
        return res.status(200).send({ success: msg });
    } catch (err) {
        // Handle any error
        const msg = "POST: An error occurred while adding artist" + err;
        console.error(msg);
        res.status(500).send({ error: msg });
    }
});
