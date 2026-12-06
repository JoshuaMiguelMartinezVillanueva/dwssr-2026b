import getHomeViewModel from "./home.service.js";

// GET '/about' - Página de información
export const about = (req, res) => {
  res.send("⚠️ UNDER CONSTRUCTION: GET /about ⚠️");
};

// GET '/', '/home', '/index' - Página de inicio
export const renderHome = (req, res) => {
  const viewModel = getHomeViewModel();
  res.render("index", viewModel);
};