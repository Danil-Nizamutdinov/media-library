const Router = require("express");
const tabController = require("../controllers/tabController");
const authMiddleware = require("../middleware/authMiddleware");
const router = new Router();

router.get("/", authMiddleware(), tabController.getTabs);
router.post("/", authMiddleware(), tabController.createTab);
router.patch("/:id", authMiddleware(), tabController.updateTab);
router.delete("/:id", authMiddleware(), tabController.deleteTab);

module.exports = router;
