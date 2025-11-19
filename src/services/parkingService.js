const parkingRepository = require("../repositories/parkingRepository");

// ---------------- PARKINGS ----------------
exports.getAllParkings = () => parkingRepository.getAllParkings();

exports.getParkingById = (id) => parkingRepository.getParkingById(id);

exports.createParking = (data) => parkingRepository.createParking(data);

exports.updateParking = (id, data) => parkingRepository.updateParking(id, data);

exports.deleteParking = (id) => parkingRepository.deleteParking(id);

// ---------------- RESERVATIONS ----------------
exports.getReservationsByParking = (parkingId) => parkingRepository.getReservationsByParking(parkingId);

exports.getReservationById = (parkingId, reservationId) =>
    parkingRepository.getReservationById(parkingId, reservationId);

exports.createReservation = (parkingId, data) =>
    parkingRepository.createReservation(parkingId, data);

exports.updateReservation = (parkingId, reservationId, data) =>
    parkingRepository.updateReservation(parkingId, reservationId, data);

exports.deleteReservation = (parkingId, reservationId) =>
    parkingRepository.deleteReservation(parkingId, reservationId);
