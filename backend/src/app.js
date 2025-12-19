import express from "express";
import cors from "cors";
import authRoute from "./routes/auth.route.js";
import topupRoute from "./routes/topup.route.js";
import adminRoute from "./routes/admin.routes.js";
import notFound from "./middlewares/notfound.middleware.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoute);
app.use("/api/topup", topupRoute);
app.use("/api/admin", adminRoute);

// 404
app.use(notFound);
// error handler
app.use(errorHandler);

export default app;
