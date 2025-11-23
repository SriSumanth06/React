// const express = require("express");
// const sql = require("mssql");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Data Source=DESKTOP-SRISUMA;Integrated Security=True;Persist Security Info=False;Pooling=False;MultipleActiveResultSets=False;Encrypt=False;TrustServerCertificate=False;Command Timeout=0
// // const config = {
// //   server: "localhost",
// //   database: "crud",
// //   authentication: {
// //     type: "ntlm",
// //     options: {
// //       domain: "DESKTOP-SRISUMA",
// //       userName: "win-10",
// //       password: " "    // blank password
// //     }
// //   },
// //   options: {
// //     encrypt: false,
// //     trustServerCertificate: true
// //   }
// // };

// const config = {
//     server: "DESKTOP-SRISUMA",
//     database: "crud",
//     driver: "msnodesqlv8",
//     options: {
//         trustedConnection: true,
//         trustServerCertificate: true,
//     }
// };




// // DEFAULT ROUTE
// app.get("/", (req, res) => {
//     res.send("Backend is running!");
// });

// // GET USERS
// app.get("/users", async (req, res) => {
//     try {
//         const pool = await sql.connect(config);
//         const result = await pool.request().query("SELECT * FROM users");
//         res.json(result.recordset);  // MUST RETURN ARRAY
//     } catch (err) {
//         res.status(500).send(err.message);
//     }
// });

// // ADD USER
// app.post("/users", async (req, res) => {
//     try {
//         const { name, email } = req.body;

//         const pool = await sql.connect(config);
//         await pool.request()
//             .input("name", sql.VarChar, name)
//             .input("email", sql.VarChar, email)
//             .query("INSERT INTO users (name, email) VALUES (@name, @Email)");

//         res.send("User added");
//     } catch (err) {
//         res.status(500).send(err.message);
//     }
// });

// // UPDATE USER
// app.put("/users/:id", async (req, res) => {
//     try {
//         const { name, email } = req.body;
//         const id = req.params.id;

//         const pool = await sql.connect(config);
//         await pool.request()
//             .input("id", sql.Int, id)
//             .input("name", sql.VarChar, name)
//             .input("email", sql.VarChar, email)
//             .query("UPDATE users SET name=@name, email=@email WHERE id=@id");

//         res.send("User updated");
//     } catch (err) {
//         res.status(500).send(err.message);
//     }
// });

// // DELETE USER
// app.delete("/users/:id", async (req, res) => {
//     try {
//         const id = req.params.id;

//         const pool = await sql.connect(config);
//         await pool.request()
//             .input("id", sql.Int, id)
//             .query("DELETE FROM users WHERE id=@id");

//         res.send("User deleted");
//     } catch (err) {
//         res.status(500).send(err.message);
//     }
// });

// app.listen(3001, () => {
//     console.log("Backend running on port 3001");
// });


const express = require("express");
const sql = require("mssql/msnodesqlv8");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// SQL SERVER CONFIG
const config = {
    server: "DESKTOP-SRISUMA",
    database: "cruddb",
    driver: "msnodesqlv8",
    options: {
        trustedConnection: true,
    }
};

// DEFAULT ROUTE
app.get("/", (req, res) => {
    res.send("Backend is running!");
});

// GET ALL USERS
app.get("/Users", async (req, res) => {
    try  {
        debugger
        const pool = await sql.connect(config);
        console.log("Connected running query");
        const result = await pool.request().query("SELECT * FROM Users");
        console.log("Connected ran query");
        console.log (result);
        res.json(result.recordset);
    }catch (err) {
    debugger
    console.log("🔥 BACKEND SQL ERROR:", err);
    res.status(500).send(err.message);
}

});

// ADD USER
app.post("/Users", async (req, res) => {
    try {
        const { name, email } = req.body;

        const pool = await sql.connect(config);
        await pool.request()
  .input("name", sql.VarChar, name)
  .input("email", sql.VarChar, email)
  .query("INSERT INTO dbo.Users (name, email) VALUES (@name, @email)");


        res.send("User added");
   }catch (err) {
    console.log("🔥 BACKEND SQL ERROR:", err);
    res.status(500).send(err.message);
}
});

// UPDATE USER
app.put("/Users/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { name, email } = req.body;

        const pool = await sql.connect(config);
        await pool.request()
            .input("id", sql.Int, id)
            .input("name", sql.VarChar, name)
            .input("email", sql.VarChar, email)
            .query("UPDATE Users SET name=@name, email=@email WHERE id=@id");

        res.send("User updated");
    }catch (err) {
    console.log("🔥 BACKEND SQL ERROR:", err);
    res.status(500).send(err.message);
}
});

// DELETE USER
app.delete("/Users/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const pool = await sql.connect(config);
        await pool.request()
            .input("id", sql.Int, id)
            .query("DELETE FROM Users WHERE id=@id");

        res.send("User deleted");
    }catch (err) {
    console.log("🔥 BACKEND SQL ERROR:", err);
    res.status(500).send(err.message);
}
});

// START SERVER
app.listen(3001, () => {
    console.log("Backend running on port 3001");
});
