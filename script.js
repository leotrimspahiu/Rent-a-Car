function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

function bookCar(carType) {
    document.getElementById('carType').value = carType;
    scrollToSection('booking');
}

document.getElementById('bookingForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const carType = document.getElementById('carType').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (new Date(startDate) >= new Date(endDate)) {
        alert('End date must be after start date.');
        return;
    }
    
    alert(`Booking confirmed for ${carType} from ${startDate} to ${endDate}.`);
    // Here you could send the data to a server
});