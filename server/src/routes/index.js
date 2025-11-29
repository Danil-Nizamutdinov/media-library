const Router = require("express");
const router = new Router();
const userRouter = require("./userRouter");
const cardRouter = require("./cardRouter");
const tabRouter = require("./tabRouter");

router.use("/auth", userRouter);
router.use("/cards", cardRouter);
router.use("/tabs", tabRouter);

module.exports = router;
