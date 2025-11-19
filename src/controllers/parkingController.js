const parkingService = require("../services/parkingService");

exports.getAllParkings = (req, res) => {
    const parkings = parkingService.getAllParkings();
    res.status(200).json(parkings);
};

exports.getParkingById = (req, res) => {
    const parking = parkingService.getParkingById(parseInt(req.params.id));
    if (!parking) return res.status(404).json({ message: "Parking non trouvé" });
    res.status(200).json(parking);
};

exports.createParking = (req, res) => {
    const parking = parkingService.createParking(req.body);
    res.status(201).json(parking);
};

exports.updateParking = (req, res) => {
    const parking = parkingService.updateParking(parseInt(req.params.id), req.body);
    if (!parking) return res.status(404).json({ message: "Parking non trouvé" });
    res.status(200).json(parking);
};

exports.deleteParking = (req, res) => {
    const deleted = parkingService.deleteParking(parseInt(req.params.id));
    if (!deleted) return res.status(404).json({ message: "Parking non trouvé" });
    res.status(200).json(deleted);
};

// -------------------- Réservations --------------------

exports.getReservationsByParking = (req, res) => {
    const reservations = parkingService.getReservationsByParking(parseInt(req.params.id));
    if (!reservations) return res.status(404).json({ message: "Parking non trouvé" });
    res.status(200).json(reservations);
};

exports.getReservationById = (req, res) => {
    const reservation = parkingService.getReservationById(
        parseInt(req.params.id),
        parseInt(req.params.idreservation)
    );
    if (!reservation) return res.status(404).json({ message: "Réservation non trouvée" });
    res.status(200).json(reservation);
};

exports.createReservation = (req, res) => {
    const reservation = parkingService.createReservation(parseInt(req.params.id), req.body);
    if (!reservation) return res.status(404).json({ message: "Parking non trouvé" });
    res.status(201).json(reservation);
};

exports.updateReservation = (req, res) => {
    const reservation = parkingService.updateReservation(
        parseInt(req.params.id),
        parseInt(req.params.idreservation),
        req.body
    );
    if (!reservation) return res.status(404).json({ message: "Réservation non trouvée" });
    res.status(200).json(reservation);
};

exports.deleteReservation = (req, res) => {
    const deleted = parkingService.deleteReservation(
        parseInt(req.params.id),
        parseInt(req.params.idreservation)
    );
    if (!deleted) return res.status(404).json({ message: "Réservation non trouvée" });
    res.status(200).json(deleted);
};
