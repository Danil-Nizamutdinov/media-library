module.exports = associations = (models) => {
  const { User, Token, Card, Tab } = models;

  User.hasOne(Token, { foreignKey: "userId" });
  Token.belongsTo(User, { foreignKey: "userId" });

  User.hasMany(Tab, { foreignKey: "userId" });
  Tab.belongsTo(User, { foreignKey: "userId" });

  User.hasMany(Card, { foreignKey: "userId" });
  Card.belongsTo(User, { foreignKey: "userId" });

  Tab.hasMany(Card, { foreignKey: "tabId" });
  Card.belongsTo(Tab, { foreignKey: "tabId" });
};
