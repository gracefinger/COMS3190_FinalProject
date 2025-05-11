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
    res.status(500).send({ error: "An error occurred while fetching items." });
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
    const [productExists] = await db.query(
      "SELECT * FROM artists WHERE id = ?",
      [itemId]
    );
    if (productExists.length > 0) {
      // Item exists
      const msg = "POST:Item already exists";
      console.log(msg);
      return res.status(409).send({ error: msg });
    }
    // Proceed to add new item
    console.log(req.body);
    const {
      id,
      name,
      description,
      genre,
      url,
      topSongs0,
      topSongs1,
      topSongs2,
      submittedBy,
      adminSubmission,
    } = req.body;
    const insertSql =
      "INSERT INTO artists (id, name, description, genre, url, topSongs0, topSongs1, topSongs2, submittedBy, adminSubmission) VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    const insertResult = await db.query(insertSql, [
      id,
      name,
      description,
      genre,
      url,
      topSongs0,
      topSongs1,
      topSongs2,
      submittedBy,
      adminSubmission,
    ]);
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

app.put("/artists/:id", async (req, res) => {
  try {
    // Read id from frontend and verify if item exists
    const itemId = req.params.id;
    const [productExists] = await db.query(
      "SELECT * FROM artists WHERE id = ?",
      [itemId]
    );
    if (productExists.length <= 0) {
      // Item does NOT exist
      const msg = "PUT:Item does NOT exist";
      console.log(msg);
      return res.status(409).send({ error: msg });
    }
    // Load body in local variables
    const id = req.body.id;
    const name = req.body.name;
    const description = req.body.description;
    const genre = req.body.genre;
    const url = req.body.url;
    const topSongs0 = req.body.topSongs0;
    const topSongs1 = req.body.topSongs1;
    const topSongs2 = req.body.topSongs2;
    const submittedBy = req.body.submittedBy;
    const adminSubmission = req.body.adminSubmission;
    // all fields at once
    // const { id, title, price, description, category, image, rating } = req.body;
    // Update MySQL
    console.log(topSongs2);
    const updateSql =
      "UPDATE artists SET description =?, genre =?, url =?, topSongs0 =?, topSongs1 =?, topSongs2 =?, submittedBy =?, adminSubmission =? WHERE id =? ";
    const updateResult = await db.query(updateSql, [
      description,
      genre,
      url,
      topSongs0,
      topSongs1,
      topSongs2,
      submittedBy,
      adminSubmission,
      id,
    ]);
    // success
    const msg = "Success in UPDATE item :" + updateResult;
    console.log(msg);
    return res.status(200).send({ success: msg });
  } catch (err) {
    // Handle any error
    const msg = "PUT: An ERROR occurred in Update" + err;
    console.error(msg);
    res.status(500).send({ error: msg });
  }
});

app.delete("/artists/:id", async (req, res) => {
  try {
    const itemId = req.params.id;
    // Verify if item already exists
    console.log("DELETE ", itemId);
    const [rows] = await db.query("SELECT * FROM artists WHERE id = ?", [
      itemId,
    ]);
    if (rows.length <= 0) {
      // Item does NOT exist
      const msg = "DELETE:Item " + itemId + " does NOT exist";
      console.log(msg);
      return res.status(409).send({ error: msg });
    }
    // Proceed to delete it
    const id = req.params.id;
    await db.query("DELETE FROM artists WHERE id= ?", [id]);
    // success
    const msg = "Success in DELETE item :" + id;
    console.log(msg);
    return res.status(200).send({ success: msg });
  } catch (err) {
    // Handle any error
    const msg = "DELETE: An ERROR occurred in Delete" + err;
    console.error(msg);
    res.status(500).send({ error: msg });
  }
});

// SIGNUP ROUTE
app.post("/signup", async (req, res) => {
  try {
    const { username, email, password, confirmPassword } = req.body;

    // Basic validation
    if (!username || !email || !password || !confirmPassword) {
      return res.status(400).send({ error: "All fields are required." });
    }

    if (password !== confirmPassword) {
      return res.status(400).send({ error: "Passwords do not match." });
    }

    // Check if user already exists
    const [existingUser] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(409).send({ error: "User already exists." });
    }

    // Insert new user (default isLoggedIn = 0, isAdmin = 0)
    await db.query(
      "INSERT INTO users (username, email, password, isLoggedIn, isAdmin) VALUES (?, ?, ?, 0, 0)",
      [username, email, password]
    );

    console.log(`User '${username}' registered successfully.`);
    res.status(200).send({ success: "User registered successfully." });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).send({ error: "Server error during signup." });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).send({ error: "Username and password required." });
    }

    const [users] = await db.query(
      "SELECT * FROM users WHERE username = ? AND password = ?",
      [username, password]
    );

    if (users.length === 0) {
      return res.status(401).send({ error: "Invalid username or password." });
    }

    await db.query("UPDATE users SET isLoggedIn = 1 WHERE username = ?", [
      username,
    ]);

    return res.status(200).send({ success: "Login successful!" });
  } catch (err) {
    console.error("Error during login:", err);
    return res.status(500).send({ error: "An error occurred during login." });
  }
});
