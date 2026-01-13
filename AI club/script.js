document.addEventListener('DOMContentLoaded', function() {
    const diamondContainerAbout = document.getElementById('diamondContainerAbout');
    const diamondContainerEvents = document.getElementById('diamondContainerEvents');
    const squareContainerIncharge = document.getElementById('squareContainerIncharge');
    const squareContainerTeam = document.getElementById('squareContainerTeam');

    // Function to create diamonds
    function createDiamond(container) {
        const diamond = document.createElement('div');
        diamond.className = 'diamond';

        // Set random size for the diamond
        const size = Math.random() * 40 + 10; // Size between 10px and 50px
        diamond.style.width = `${size}px`;
        diamond.style.height = `${size}px`;
        diamond.style.left = `${Math.random() * 100}vw`; // Random position from the left

        container.appendChild(diamond);

        // Start animation
        diamond.style.animation = `diamond-fly ${Math.random() * 3 + 3}s linear forwards`;
        
        // Remove the diamond after animation ends
        diamond.addEventListener('animationend', () => {
            diamond.remove();
        });
    }

    // Function to create squares
    function createSquare(container) {
        const square = document.createElement('div');
        square.className = 'square';

        // Set random size for the square
        const size = Math.random() * 60 + 20; // Size between 10px and 50px
        square.style.width = `${size}px`;
        square.style.height = `${size}px`;
        square.style.left = `${Math.random() * 100}vw`; // Random position from the left

        container.appendChild(square);

        // Start animation
        square.style.animation = `square-fly ${Math.random() * 3 + 4}s linear forwards`;
        
        // Remove the square after animation ends
        square.addEventListener('animationend', () => {
            square.remove();
        });
    }

    // Create diamonds in both "About" and "Events" sections
    setInterval(() => createDiamond(diamondContainerAbout), 1000);
    setInterval(() => createDiamond(diamondContainerEvents), 1000);

    // Create squares in both "Incharge" and "Student Coordinators" sections
    setInterval(() => createSquare(squareContainerIncharge), 1000);
    setInterval(() => createSquare(squareContainerTeam), 1000);
});

// Function to create circles for the gallery section
function createCircle(container) {
    const circle = document.createElement('div');
    circle.className = 'circle';

    // Set random size for the circle
    const size = Math.random() * 60 + 30; // Size between 10px and 50px
    circle.style.width = `${size}px`;
    circle.style.height = `${size}px`;
    circle.style.left = `${Math.random() * 100}vw`; // Random position from the left

    container.appendChild(circle);

    // Start animation
    circle.style.animation = `circle-fly ${Math.random() * 6 + 4}s linear forwards`;
    
    // Remove the circle after animation ends
    circle.addEventListener('animationend', () => {
        circle.remove();
    });
}

// Create circles in the "Gallery" section
setInterval(() => createCircle(document.getElementById('circleContainerGallery')), 1000);
