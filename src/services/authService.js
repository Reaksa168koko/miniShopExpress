const User = require("../models/userModel");
const { hashPassword, comparePassword } = require("../utils/password");
const { createToken } = require("../utils/token");

class AuthService {
  async setupAdmin({ name, email, password }) {
    const userCount = await User.countDocuments();

    if (userCount > 0) {
      const error = new Error("Setup already completed");
      error.statusCode = 403;
      throw error;
    }

    const user = await User.create({
      name,
      email,
      password: hashPassword(password),
      role: "admin",
    });

    return this.createAuthResponse(user, "Admin setup successful");
  }

  async register({ name, email, password, role = "cashier" }) {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      const error = new Error("Email already exists");
      error.statusCode = 409;
      throw error;
    }

    const user = await User.create({
      name,
      email,
      password: hashPassword(password),
      role,
    });

    return this.createAuthResponse(user, "Register successful");
  }

  async login({ email, password }) {
    const user = await User.findOne({ email }).select("+password");

    if (!user || !comparePassword(password, user.password)) {
      const error = new Error("Invalid email or password");
      error.statusCode = 401;
      throw error;
    }

    if (!user.isActive) {
      const error = new Error("User is inactive");
      error.statusCode = 403;
      throw error;
    }

    return this.createAuthResponse(user, "Login successful");
  }

  createAuthResponse(user, message) {
    return {
      message,
      token: createToken({
        id: user._id.toString(),
        role: user.role,
      }),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}

module.exports = new AuthService();
