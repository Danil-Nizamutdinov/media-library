const tabService = require("../services/tabService");

class TabController {
  async getTabs(req, res, next) {
    try {
      const { id: userId } = req.user;
      const tabs = await tabService.getTabs(userId);
      return res.json(tabs);
    } catch (e) {
      next(e);
    }
  }
  async createTab(req, res, next) {
    try {
      const { name, color } = req.body;
      const { id: userId } = req.user;
      const result = await tabService.createTab(userId, name, color);
      return res.json(result);
    } catch (e) {
      next(e);
    }
  }
  async deleteTab(req, res, next) {
    try {
      const { id: tabId } = req.params;
      const { id: userId } = req.user;
      const result = await tabService.deleteTab(userId, tabId);
      return res.json(result);
    } catch (e) {
      next(e);
    }
  }
  async updateTab(req, res, next) {
    try {
      const { id: tabId } = req.params;
      const { name, color } = req.body;
      const { id: userId } = req.user;
      const result = await tabService.updateTab(userId, tabId, name, color);
      return res.json(result);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new TabController();
