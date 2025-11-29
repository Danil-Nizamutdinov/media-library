const ApiError = require("../exceptions/apiError");
const { Tab } = require("../models/models");

class TabService {
  async getTabs(userId) {
    const tabs = await Tab.findAll({ where: { userId } });
    return tabs;
  }
  async createTab(userId, name, color) {
    const tab = await Tab.create({
      name,
      color,
      userId,
    });

    return tab;
  }
  async updateTab(userId, tabId, name, color) {
    const tab = await Tab.findByPk(tabId);

    if (tab.userId !== userId) {
      throw ApiError.BadRequest("Нет прав для редактирования этой карточки");
    }
    if (!tab) {
      throw ApiError.NotFound("Вкладка не найдена");
    }
    await tab.update({
      name,
      color,
    });

    return tab;
  }
  async deleteTab(userId, tabId) {
    const tab = await Tab.findByPk(tabId);

    if (tab.userId !== userId) {
      throw ApiError.BadRequest("Нет прав для редактирования этой карточки");
    }
    if (!tab) {
      throw ApiError.NotFound("Вкладка не найдена");
    }

    await tab.destroy();

    return {
      message: "Вкладка успешно удалена",
      id: tabId,
    };
  }
}

module.exports = new TabService();
