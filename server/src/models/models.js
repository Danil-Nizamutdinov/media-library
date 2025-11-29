const User = require("./user/User");
const LoginAttempt = require("./user/LoginAttempt");
const TempUser = require("./user/TempUser");
const Token = require("./user/Token");

const Card = require("./card/Card");
const Tab = require("./card/Tab");

require("./associations")({
  User,
  Token,
  Card,
  Tab,
});

module.exports = {
  User,
  LoginAttempt,
  TempUser,
  Token,

  Card,
  Tab,
};
