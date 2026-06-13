const User = require("../models/userModel");
const { hashPassword } = require("../utils/password");

class UserService {
  async getAllUsers() {
    return User.find().select("-password").sort({ createdAt: -1 });
  }

  async getUserById(id) {
    return User.findById(id).select("-password");
  }

  async createUser(userData) {
    return User.create({
      ...userData,
      password: hashPassword(userData.password),
    });
  }

  async updateUser(id, userData) {
    const update = { ...userData };

    if (update.password) {
      update.password = hashPassword(update.password);
    }

    return User.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    }).select("-password");
  }

  async deleteUser(id) {
    return User.findByIdAndDelete(id);
  }
}

module.exports = new UserService();
