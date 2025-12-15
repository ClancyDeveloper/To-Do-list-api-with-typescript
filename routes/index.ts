import { Router } from "express";

const routes = Router();

routes.get("/ping", (req, res) => {
    res.json({
        message: "pong",
        status: 200
    })
})