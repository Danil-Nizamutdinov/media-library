const cardService = require("../services/cardService");
const fileService = require("../services/fileService");

class CardController {
  async getCards(req, res, next) {
    try {
      const { id: userId } = req.user;
      const cards = await cardService.getCards(userId);
      return res.json(cards);
    } catch (e) {
      next(e);
    }
  }
  async getCardsInTab(req, res, next) {
    try {
      const { tabId } = req.query;
      const { id: userId } = req.user;
      const cards = await cardService.getCardsInTab(userId, tabId);
      return res.json(cards);
    } catch (e) {
      next(e);
    }
  }
  async createCards(req, res, next) {
    try {
      const data = req.body;
      const { poster } = req.files;
      const { id: userId } = req.user;

      const posterName = fileService.moveFile(poster);

      data.poster = posterName;

      const card = await cardService.createCard(data, userId);
      return res.json(card);
    } catch (e) {
      next(e);
    }
  }
  async deleteCard(req, res, next) {
    try {
      const { id } = req.params;
      const { id: userId } = req.user;
      const result = await cardService.deleteCard(id, userId);
      return res.json(result);
    } catch (e) {
      next(e);
    }
  }
  async updateCard(req, res, next) {
    try {
      const { id: cardId } = req.params;
      const { poster } = req.files;
      const data = req.body;

      const posterName = fileService.moveFile(poster);

      data.poster = posterName;

      const { id: userId } = req.user;
      const result = await cardService.updateCard(cardId, data, userId);
      return res.json(result);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new CardController();
