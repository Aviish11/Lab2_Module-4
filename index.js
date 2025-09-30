const express = require("express")
const app = express()
const port = process.env.PORT || 3000
const fsp = require('fs').promises;

  // -------------------------------3. 
  function getName(cb) {
    setTimeout(function(){ 
    cb({ id: 11, name: "Veevek" });}, 1000);
  }
  
  app.get('/callback', function (req, res){
    getName(function (err, data) {
      if (err) {
        res.status(500).json({error: err.message});
      } else {
        res.json(data);
      }
    });
  });

  // -------------------------------3b. 
  function getName() {
    return new Promise(function (resolve) {
      setTimeout(function () {
        resolve({id: 11, name: "Veevek"});
      }, 1000);
    });
  }
  
  app.get('/promise', function (req, res){
    getName()
      .then(function (data){
        res.json(data);})
      .catch(function (err){
        console.error("Error:", err);
        res.status(500).send("Something went wrong");
      });
  });




  // -------------------------------4. 
  app.get('/async', async function (req, res) {
    try {
      const data = await getNamePromise();
      res.json(data);
    } catch (err) {
      console.error("Error:", err);
      res.status(500).send("Something went wrong");
    }
  });


  // -------------------------------5. 


  app.get("/file", async function (req, res) {
    try {
      const text = await fsp.readFile("text.txt", "utf8");
      res.type("text/plain").send(text);
    } catch (err) {
      console.error("Error:", err);
      res.status(500).send("Something went wrong");
    }
  });


  // -------------------------------6. 


  function simulateDelay(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms);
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
      res.status(500).send("Something went wrong");
    }
  });
  



  app.listen(port, function () {
    console.log("Server running at http://localhost:" + port);
});