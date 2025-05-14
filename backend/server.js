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

// Get all artists
app.get("/artists", async (req, res) => {
  try {
    const query = "SELECT * FROM artists";
    const [result] = await db.query(query); // Execute the query and wait for the result
    console.log("Success in Reading MySQL");
    res.status(200).send(result); // Send the results as the response
  } catch (err) {
    console.error("Error in Reading MySQL :", err);
    res.status(500).send({ error: "An error occurred while fetching items." });
  }
});

// Create new artist
app.post("/artists", async (req, res) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      const msg = "POST: Bad request: No data provided.";
      console.log(msg);
      return res.status(400).send({ error: msg });
    }

    const [tableExists] = await db.query("SHOW TABLES LIKE 'artists'");
    if (tableExists.length === 0) {
      const msg = "POST: Table does not exist";
      console.log(msg);
      return res.status(404).send({ error: msg });
    }

    const itemId = req.body.id;
    const [productExists] = await db.query(
      "SELECT * FROM artists WHERE id = ?",
      [itemId]
    );
    if (productExists.length > 0) {
      const msg = "POST: Item already exists";
      console.log(msg);
      return res.status(409).send({ error: msg });
    }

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

    const msg = "POST: Success in Posting MySQL " + insertResult;
    console.log(msg);
    return res.status(200).send({ success: msg });
  } catch (err) {
    const msg = "POST: An error occurred while adding artist " + err;
    console.error(msg);
    res.status(500).send({ error: msg });
  }
});

// Update artist details
app.put("/artists/:id", async (req, res) => {
  try {
    const itemId = req.params.id;
    const [productExists] = await db.query(
      "SELECT * FROM artists WHERE id = ?",
      [itemId]
    );
    if (productExists.length <= 0) {
      const msg = "PUT: Item does NOT exist";
      console.log(msg);
      return res.status(409).send({ error: msg });
    }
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
    const msg = "Success in UPDATE item :" + updateResult;
    console.log(msg);
    return res.status(200).send({ success: msg });
  } catch (err) {
    const msg = "PUT: An ERROR occurred in Update " + err;
    console.error(msg);
    res.status(500).send({ error: msg });
  }
});

// Delete artist
app.delete("/artists/:id", async (req, res) => {
  try {
    const itemId = req.params.id;
    console.log("DELETE ", itemId);

    const [rows] = await db.query("SELECT * FROM artists WHERE id = ?", [
      itemId,
    ]);
    if (rows.length <= 0) {
      const msg = "DELETE: Item " + itemId + " does NOT exist";
      console.log(msg);
      return res.status(409).send({ error: msg });
    }

    await db.query("DELETE FROM artists WHERE id= ?", [itemId]);

    const msg = "Success in DELETE item :" + itemId;
    console.log(msg);
    return res.status(200).send({ success: msg });
  } catch (err) {
    const msg = "DELETE: An ERROR occurred in Delete" + err;
    console.error(msg);
    res.status(500).send({ error: msg });
  }
});

// Get all users
app.get("/users", async (req, res) => {
  try {
    const query = "SELECT * FROM users";
    const [result] = await db.query(query); // Execute the query and wait for the result
    console.log("Success in Reading MySQL");
    res.status(200).send(result); // Send the results as the response
  } catch (err) {
    console.error("Error in Reading MySQL :", err);
    res.status(500).send({ error: "An error occurred while fetching items." });
  }
});

// Get one user
app.get("/users/:username", async (req, res) => {
  try {
    const itemUsername = req.params.username;
    const query = "SELECT * FROM users WHERE username= ?";
    const [result] = await db.query(query, [itemUsername]); // Execute the query and wait for the result
    console.log("Success in Reading MySQL");
    res.status(200).send(result); // Send the results as the response
  } catch (err) {
    console.error("Error in Reading MySQL :", err);
    res.status(500).send({ error: "An error occurred while fetching items." });
  }
});

// Create new user
app.post("/users", async (req, res) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      const msg = "POST: Bad request: No data provided.";
      console.log(msg);
      return res.status(400).send({ error: msg });
    }
    const [tableExists] = await db.query("SHOW TABLES LIKE 'users'");
    if (tableExists.length === 0) {
      const msg = "POST: Table does not exist";
      console.log(msg);
      return res.status(404).send({ error: msg });
    }
    const itemUsername = req.body.username;
    const [productExists] = await db.query(
      "SELECT * FROM users WHERE username = ?",
      [itemUsername]
    );
    if (productExists.length > 0) {
      const msg = "POST: Item already exists";
      console.log(msg);
      return res.status(409).send({ error: msg });
    }
    const {
      id,
      username,
      email,
      password,
      isLoggedIn,
      isAdmin
    } = req.body;
    const insertSql =
      "INSERT INTO users (id, username, email, password, isLoggedIn, isAdmin) VALUES(?, ?, ?, ?, ?, ?)";
    const insertResult = await db.query(insertSql, [
      id,
      username,
      email,
      password,
      isLoggedIn,
      isAdmin
    ]);
    const msg = "POST: Success in Posting MySQL " + insertResult;
    console.log(msg);
    return res.status(200).send({ success: msg });
  } catch (err) {
    const msg = "POST: An error occurred while adding user " + err;
    console.error(msg);
    res.status(500).send({ error: msg });
  }
});

// Update user details
app.put("/users/:id", async (req, res) => {
  try {
    const itemId = req.params.id;
    console.log(itemId);
    const [productExists] = await db.query(
      "SELECT * FROM users WHERE id = ?",
      [itemId]
    );
    if (productExists.length <= 0) {
      const msg = "PUT: Item does NOT exist";
      console.log(msg);
      return res.status(409).send({ error: msg });
    }
    const {
      id,
      isLoggedIn,
    } = req.body;
    const updateSql =
      "UPDATE users SET isLoggedIn= ? WHERE id= ? ";

    const updateResult = await db.query(updateSql, [
      isLoggedIn,
      id
    ]);
    const msg = "Success in UPDATE item :" + updateResult;
    console.log(msg);
    return res.status(200).send({ success: msg });
  } catch (err) {
    const msg = "PUT: An ERROR occurred in Update " + err;
    console.error(msg);
    res.status(500).send({ error: msg });
  }
});

// Logout Route
app.post("/logout", async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).send({ error: "Username is required." });
    }

    await db.query("UPDATE users SET isLoggedIn = 0 WHERE username = ?", [
      username,
    ]);

    return res
      .status(200)
      .send({ success: `User '${username}' logged out successfully!` });
  } catch (err) {
    console.error("Error during logout:", err);
    return res.status(500).send({ error: "An error occurred during logout." });
  }
});

// Admin Toggle Route
app.put("/admin", async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).send({ error: "Username is required" });
    }

    const [user] = await db.query("SELECT * FROM users WHERE username = ?", [
      username,
    ]);

    if (user.length === 0) {
      return res.status(404).send({ error: "User not found" });
    }

    const isAdmin = user[0].isAdmin === 1 ? 0 : 1;

    await db.query("UPDATE users SET isAdmin = ? WHERE username = ?", [
      isAdmin,
      username,
    ]);

    res
      .status(200)
      .send({ success: `User ${username}'s admin status has been updated.` });
  } catch (err) {
    console.error("Error toggling admin status:", err);
    res
      .status(500)
      .send({ error: "An error occurred while updating admin status." });
  }
});
