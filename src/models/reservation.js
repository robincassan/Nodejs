class Reservation {
    constructor(id, parkingId, clientName, vehicle, licensePlate, checkin, checkout, ok) {
        this.id = id;
        this.parkingId = parkingId;
        this.clientName = clientName;
        this.vehicle = vehicle;
        this.licensePlate = licensePlate;
        this.checkin = checkin;
        this.checkout = checkout;
        this.ok = ok;
    }
}

module.exports = Reservation;
