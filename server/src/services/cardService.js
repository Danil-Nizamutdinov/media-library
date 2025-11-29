const { Card, User, Tab } = require("../models/models");
const ApiError = require("../exceptions/apiError");
const updateCardDto = require("./updateCardDto");

class CardService {
  async getCards(userId) {
    const cards = await Card.findAll({
      where: { userId },
      include: [
        {
          model: Tab,
          attributes: ["id", "name", "color"],
        },
      ],
    });
    if (!cards) throw ApiError.BadRequest("Cards не найдены");
    return cards;
  }

  async getCardsInTab(userId, tabId) {
    const cards = await Card.findAll({
      where: { userId, tabId },
      include: [
        {
          model: Tab,
          attributes: ["id", "name", "color"],
        },
      ],
    });
    if (!cards) throw ApiError.BadRequest("Cards не найдены");
    return cards;
  }

  async createCard(data, userId) {
    const { title, rating } = data;

    const user = await User.findByPk(userId);
    if (!user) throw ApiError.BadRequest("Пользователь не найден");

    if (!title || !rating || !userId) {
      throw ApiError.BadRequest("Обязательные поля: title, rating, userId");
    }

    const card = await Card.create({
      title,
      rating,
      userId,
      poster: data.poster || null,
      description: data.description || null,
      totalParts: data.totalParts || null,
      currentPart: data.currentPart || null,
      tabId: data.tabId || null,
    });

    return card;
  }

  async deleteCard(cardId, userId) {
    const card = await Card.findByPk(cardId);

    if (card.userId !== userId) {
      throw ApiError.BadRequest("Нет прав для редактирования этой карточки");
    }

    if (!card) throw ApiError.BadRequest("Карточка не найдена");

    await card.destroy();

    return {
      message: "Карточка успешно удалена",
      id: cardId,
    };
  }

  async updateCard(cardId, data, userId) {
    const card = await Card.findByPk(cardId);
    if (!card) throw ApiError.BadRequest("Карточка не найдена");

    if (card.userId !== userId) {
      throw ApiError.BadRequest("Нет прав для редактирования этой карточки");
    }

    const updateDto = new updateCardDto(data);
    const updateData = updateDto.toUpdateModel();

    if (Object.keys(updateData).length === 0) {
      throw ApiError.BadRequest("Нет данных для обновления");
    }

    await card.update(updateData);

    return {
      message: "Данные успешно обновились",
      id: cardId,
    };
  }
}

module.exports = new CardService();
