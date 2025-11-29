const ApiError = require("../exceptions/apiError");

class UpdateCardDto {
  constructor(data = {}) {
    if (!data || typeof data !== "object") {
      throw ApiError.BadRequest("Некорректные данные для обновления");
    }
    this.title = data.title;
    this.poster = data.poster;
    this.rating = data.rating;
    this.description = data.description;
    this.totalParts = data.totalParts;
    this.currentPart = data.currentPart;
    this.tabId = data.tabId;

    this.validate();
  }

  validate() {
    if (this.rating && (this.rating < 1 || this.rating > 10)) {
      throw ApiError.BadRequest("Рейтинг должен быть от 1 до 10");
    }

    if (this.totalParts !== undefined && this.totalParts < 1) {
      throw ApiError.BadRequest(
        "Общее количество частей должно быть не менее 1"
      );
    }

    if (this.currentPart !== undefined && this.currentPart < 0) {
      throw ApiError.BadRequest("Текущая часть не может быть отрицательной");
    }

    if (this.totalParts !== undefined && this.currentPart !== undefined) {
      if (this.currentPart > this.totalParts) {
        throw ApiError.BadRequest(
          "Текущая часть не может превышать общее количество частей"
        );
      }
    }
  }

  toUpdateModel() {
    const updateData = {};

    if (this.title !== undefined) {
      updateData.title = this.title;
    }

    if (this.poster !== undefined) {
      updateData.poster = this.poster;
    }

    if (this.rating !== undefined) {
      updateData.rating = parseInt(this.rating);
    }

    if (this.description !== undefined) {
      updateData.description = this.description;
    }

    if (this.totalParts !== undefined) {
      updateData.totalParts = this.totalParts;
    }

    if (this.currentPart !== undefined) {
      updateData.currentPart = this.currentPart;
    }

    if (this.tabId !== undefined) {
      updateData.tabId = this.tabId;
    }

    return updateData;
  }
}

module.exports = new UpdateCardDto();
