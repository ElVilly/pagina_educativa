// Mostrar modal inmediatamente al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    const userType = localStorage.getItem('userType');
    const firstName = localStorage.getItem('userFirstName');
    const lastName = localStorage.getItem('userLastName');
    
    // Si no hay usuario guardado, mostrar modal
    if (!userType) {
        const modal = document.getElementById('welcomeModal');
        modal.style.display = 'flex';
        document.getElementById('firstName').focus();
    } else {
        // Si ya hay usuario, mostrar bienvenida
        showUserWelcome(userType, firstName, lastName);
    }
});

// Manejar el formulario
document.getElementById('userForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    
    if (firstName && lastName) {
        // Guardar en localStorage
        localStorage.setItem('userFirstName', firstName);
        localStorage.setItem('userLastName', lastName);
        localStorage.setItem('userType', 'registered');
        
        // Cerrar modal y mostrar bienvenida
        closeModalAndWelcome(firstName + ' ' + lastName);
    }
});

// Manejar botón de invitado
document.getElementById('guestBtn').addEventListener('click', function() {
    localStorage.setItem('userType', 'guest');
    localStorage.setItem('userFirstName', 'Invitado');
    
    closeModalAndWelcome('Invitado');
});

function closeModalAndWelcome(userName) {
    // Cerrar modal
    document.getElementById('welcomeModal').style.display = 'none';
    
    // Mostrar solo el nombre del usuario (sin "Bienvenido/a")
    document.getElementById('userName').textContent = userName;
    document.getElementById('userWelcome').style.display = 'block';
}

function showUserWelcome(userType, firstName, lastName) {
    let fullName = firstName;
    if (userType === 'registered' && lastName) {
        fullName = firstName + ' ' + lastName;
    }
    
    document.getElementById('userName').textContent = fullName;
    document.getElementById('userWelcome').style.display = 'block';
}