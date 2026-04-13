import { Router, type IRouter } from "express";
import healthRouter from "./health";
import githubRouter from "./github";
import contactRouter from "./contact";

const router: IRouter = Router();

router.use(healthRouter);
router.use(githubRouter);
router.use(contactRouter);

export default router;
