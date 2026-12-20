const bcrypt = require("bcryptjs"); // 1. Missing import add kiya
const jwt = require("jsonwebtoken"); // 2. Missing import add kiya
let Insert = require("./Model");

// Signup Logic
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let Hashmaped = await bcrypt.hash(password, 10);

    
    let user = await Insert.create({
      name,
      email,
      password: Hashmaped,
    });

    res.status(201).json({ message: "ye ban gya hai", userid: user._id });
  } catch (error) {
    res.status(400).json({ error: "ye galat hai" });
  }
};

// Login Logic
exports.login = async (req, res) => {
  try { 
    let { email, password } = req.body;

    let find = await Insert.findOne({ email });
    if (!find) {
      return res.status(404).json({ error: "ye find nhi ho rha hai bhai" }); //  Status 2 jagah 404
    }

    let Match = await bcrypt.compare(password, find.password);
    if (!Match) {
      return res.status(400).json({ error: "ye bhi match error hai" }); 
    }

    
    let token = jwt.sign({ id: find._id }, "expression@123", { expiresIn: "1d" });
    
    res.status(200).json({ message: "login sccesfully", token });
  } catch (error) {
    res.status(500).json({ error: "Server error aa gaya hai" }); 
  }
}; 
