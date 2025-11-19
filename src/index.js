const express = require("express");
const app = express();
const parkingRoutes = require("./routes/parkingRoutes");
const errorHandler = require("./middlewares/errorHandler");

// Middleware pour parser le JSON
app.use(express.json());

// Middleware CORS
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "PUT, GET, POST, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

// Routes /api
app.use("/api/parkings", parkingRoutes);

// Gestion des routes inexistantes
app.use((req, res, next) => {
    res.status(404).json({ message: "Route non trouvée" });
});

// Gestion globale des erreurs
app.use(errorHandler);

// Démarrage du serveur
const PORT = 8080;
app.listen(PORT, () => console.log(`Serveur à l'écoute sur le port ${PORT}`));
