import express from "express";
import { MENU } from "./menu.js";

const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("🍜 Хоолны цэсний server ажиллаж байна!");
});

app.get("/menu", (req, res) => {
  res.json(MENU);
});

app.get("/count", (req, res) => {
  res.json({ count: MENU.length });
});

app.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * MENU.length);
  res.json(MENU[randomIndex]);
});

app.get("/names", (req, res) => {
  const names = MENU.map((item) => item.name);
  res.json(names);
});

app.get("/drinks", (req, res) => {
  const drinks = MENU.filter((item) => item.type === "drink");
  res.json(drinks);
});

app.get("/cheap", (req, res) => {
  const cheapItems = MENU.filter((item) => item.price <= 5000);
  res.json(cheapItems);
});

app.get("/popular", (req, res) => {
  const popularItems = MENU.filter((item) => item.popular === true);
  res.json(popularItems);
});

app.get("/prices", (req, res) => {
  const prices = MENU.map((item) => ({
    name: item.name,
    price: item.price,
  }));
  res.json(prices);
});

app.get("/today", (req, res) => {
  const randomIndex = Math.floor(Math.random() * MENU.length);
  const dish = MENU[randomIndex];
  res.json({
    message: `Өнөөдөр ${dish.name} идээрэй ${dish.emoji}`,
  });
});

app.get("/stats", (req, res) => {
  const stats = {
    total: MENU.length,
    main: MENU.filter((item) => item.type === "main").length,
    soup: MENU.filter((item) => item.type === "soup").length,
    drink: MENU.filter((item) => item.type === "drink").length,
    dessert: MENU.filter((item) => item.type === "dessert").length,
  };
  res.json(stats);
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Server: http://localhost:${PORT}`);
});
