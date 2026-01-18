const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: DataTypes.STRING,

  email: {
    type: DataTypes.STRING,
    unique: true,
    validate: {
      isEmail: true   
    }
  },

  password: {
    type: DataTypes.STRING,
    validate: {
      checkPasswordLength(value) {   
        if (value.length <= 6) {
          throw new Error("Password too short");
        }
      }
    }
  },

  role: {
    type: DataTypes.ENUM("user", "admin")
  }

}, {
  hooks: {
    beforeCreate(user) {   
      if (user.name.length <= 2) {
        throw new Error("Name too short");
      }
    }
  }
});

module.exports = User;
