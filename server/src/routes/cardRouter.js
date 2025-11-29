const Router = require("express");
const cardController = require("../controllers/cardController");
const authMiddleware = require("../middleware/authMiddleware");
const router = new Router();

router.get("/", authMiddleware(), cardController.getCards);
router.get("/tab", authMiddleware(), cardController.getCardsInTab);
router.post("", authMiddleware(), cardController.createCards);
router.delete("/:id", authMiddleware(), cardController.deleteCard);
router.patch("/:id", authMiddleware(), cardController.updateCard);

module.exports = router;
