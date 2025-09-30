const express = require("express")
const app = express()
const port = process.env.PORT || 3000
const fsp = require('fs').promises;

  // -------------------------------3. 
  function getNameCallback(cb) {
    setTimeout(function(){ 
      cb(null, { id: 11, name: "Veevek" });
    }, 1000);
  }
  
  app.get('/callback', function (req, res){
    getNameCallback(function (err, data){
      if (err) {
        res.status(500).json({error: err.message});
      } else {
        res.json(data);
      }
    });
  });

  // -------------------------------3b. 
  function getNamePromise() {
    return new Promise(function (resolve, reject){
      setTimeout(function () {
        resolve({id: 11, name: "Veevek"}); }, 1000);
    });
  }
  
  app.get('/promise', function (req, res){
    getNamePromise()
      .then(function (data){
        res.json(data);
      })
      .catch(function (err){
        console.error("Error:", err);
        res.status(500).send("Error");
      });
  });

  // -------------------------------4. 
  app.get('/async', async function (req, res){
    try {
      const data = await getNamePromise();
      res.json(data);
    } catch (err) {
      console.error("Error:", err);
      res.status(500).send("Error");
    }
  });

  // -------------------------------5. 
  app.get("/file", async function (req, res){
    try {
      const text = await fsp.readFile("text.txt", "utf8");
      res.type("text/plain").send(text);
    } catch (err) {
      console.error("Error:", err);
      res.status(500).send("Error");
    }
  });

  // -------------------------------6. 
  function simulateDelay(ms) {
    return new Promise(function (resolve) { 
      setTimeout(resolve, ms);
    });
  }
  
  app.get("/chain", async function (req, res) {
    try {
      const i = [];
  
      await simulateDelay(500);
      i.push("Login complete");
  
      await simulateDelay(500);
      i.push("Fetched user data");
  
      await simulateDelay(500);
      i.push("Rendered UI");
  
      res.json({ i: i });
    } catch (err) {
      console.error("Error:", err);
      res.status(500).send("Error");
    }
  });

  app.listen(port, function () {
    console.log("Server running at http://localhost:" + port);
  });
