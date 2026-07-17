const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ================= Register =================

exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    if (!name || !email || !password || !phone || !role) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    db.query(
      "SELECT * FROM users WHERE email=?",
      [email],
      async (err, result) => {
        if (err) return res.status(500).json(err);

        if (result.length > 0) {
          return res.status(400).json({
            success: false,
            message: "Email already exists",
          });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
          "INSERT INTO users(name,email,password,phone,role) VALUES(?,?,?,?,?)",
          [name, email, hashedPassword, phone, role],
          (err) => {
            if (err) return res.status(500).json(err);

            res.status(201).json({
              success: true,
              message: "Registration Successful",
            });
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json(error);
  }
};

// ================= Login =================

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      const user = result[0];

      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(401).json({
          success: false,
          message: "Invalid Password",
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d",
        }
      );

      res.json({
        success: true,
        message: "Login Successful",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
        },
      });
    }
  );
};

// ================= Get Profile =================

exports.getProfile = (req, res) => {
  db.query(
    "SELECT id,name,email,phone,address,profile_image FROM users WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          success: false,
          message: "Database Error",
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      res.json(result[0]);
    }
  );
};

// ================= Update Profile =================

exports.updateProfile = (req, res) => {
  const { name, phone, address } = req.body;

  db.query(
    `UPDATE users
     SET
     name=?,
     phone=?,
     address=?
     WHERE id=?`,
    [name, phone, address, req.params.id],
    (err) => {
      if (err) {
        console.log(err);

        return res.status(500).json({
          success: false,
          message: "Database Error",
        });
      }

      res.json({
        success: true,
        message: "Profile Updated Successfully",
      });
    }
  );
};

// ================= Upload Profile Image =================
exports.uploadProfileImage = (req, res) => {
  try {
    const userId = req.params.id;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image",
      });
    }

    const image = req.file.filename;

    db.query(
      "UPDATE users SET profile_image=? WHERE id=?",
      [image, userId],
      (err) => {
        if (err) {
          console.log(err);

          return res.status(500).json({
            success: false,
            message: "Database Error",
          });
        }

        res.json({
          success: true,
          message: "Profile image uploaded successfully",
          image,
        });
      }
    );
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};