const express = require("express");
const router = express.Router();
const parkingController = require("../controllers/parkingController");

// CRUD Parkings
router.get("/", parkingController.getAllParkings);
router.get("/:id", parkingController.getParkingById);
router.post("/", parkingController.createParking);
router.put("/:id", parkingController.updateParking);
router.delete("/:id", parkingController.deleteParking);

// CRUD Réservations
router.get("/:id/reservations", parkingController.getReservationsByParking);
router.get("/:id/reservations/:idreservation", parkingController.getReservationById);
router.post("/:id/reservations", parkingController.createReservation);
router.put("/:id/reservations/:idreservation", parkingController.updateReservation);
router.delete("/:id/reservations/:idreservation", parkingController.deleteReservation);

module.exports = router;
