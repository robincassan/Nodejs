let parkings = require("../../parkings.json");
let reservations = require("../../reservations.json");

// ---------------- PARKINGS ----------------

exports.getAllParkings = () => parkings;

exports.getParkingById = (id) => parkings.find(p => p.id === Number(id));

exports.createParking = (data) => {
    // Générer un ID si non fourni
    const newId = data.id || (parkings.length ? Math.max(...parkings.map(p => p.id)) + 1 : 1);
    const parking = { id: newId, ...data };
    parkings.push(parking);
    console.log("Parkings en mémoire :", parkings);
    return parking;
};

exports.updateParking = (id, data) => {
    const parking = parkings.find(p => p.id === Number(id));
    if (!parking) return null;
    // Ignorer l'id envoyé dans le body
    const { id: _, ...fields } = data;
    Object.assign(parking, fields);
    console.log("Parking modifié :", parking);
    return parking;
};

exports.deleteParking = (id) => {
    const index = parkings.findIndex(p => p.id === Number(id));
    if (index === -1) return null;
    const deleted = parkings.splice(index, 1)[0];
    return deleted;
};

// ---------------- RESERVATIONS ----------------

exports.getReservationsByParking = (parkingId) => {
    const parkingExists = parkings.some(p => p.id === Number(parkingId));
    if (!parkingExists) return null;
    return reservations.filter(r => r.parkingId === Number(parkingId));
};

exports.getReservationById = (parkingId, reservationId) =>
    reservations.find(r => r.parkingId === Number(parkingId) && r.id === Number(reservationId));

exports.createReservation = (parkingId, data) => {
    const parking = parkings.find(p => p.id === Number(parkingId));
    if (!parking) return null;

    // Générer un ID unique pour la réservation
    const newId = data.id || (reservations.length ? Math.max(...reservations.map(r => r.id)) + 1 : 1);

    const reservation = {
        id: newId,
        parkingId: parking.id,
        parking: parking.name,
        city: parking.city,
        clientName: data.clientName || "",
        vehicle: data.vehicle || "",
        licensePlate: data.licensePlate || "",
        checkin: data.checkin || null,
        checkout: data.checkout || null,
        ok: data.ok !== undefined ? data.ok : true
    };

    reservations.push(reservation);
    console.log("Réservations en mémoire :", reservations);
    return reservation;
};

exports.updateReservation = (parkingId, reservationId, data) => {
    const reservation = reservations.find(
        r => r.parkingId === Number(parkingId) && r.id === Number(reservationId)
    );
    if (!reservation) return null;

    // Mettre à jour uniquement les champs définis
    if (data.clientName !== undefined) reservation.clientName = data.clientName;
    if (data.vehicle !== undefined) reservation.vehicle = data.vehicle;
    if (data.licensePlate !== undefined) reservation.licensePlate = data.licensePlate;
    if (data.checkin !== undefined) reservation.checkin = data.checkin;
    if (data.checkout !== undefined) reservation.checkout = data.checkout;
    if (data.ok !== undefined) reservation.ok = data.ok;

    console.log("Réservation modifiée :", reservation);
    return reservation;
};

exports.deleteReservation = (parkingId, reservationId) => {
    const index = reservations.findIndex(
        r => r.parkingId === Number(parkingId) && r.id === Number(reservationId)
    );
    if (index === -1) return null;
    const deleted = reservations.splice(index, 1)[0];
    return deleted;
};
