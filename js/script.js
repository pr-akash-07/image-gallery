/**
 * Beginner-Friendly Image Gallery Script
 * 
 * This file contains the JavaScript code needed to run the gallery's
 * interactive features, including:
 * 1. Image Dataset (An array of objects)
 * 2. Dynamic Image Rendering
 * 3. Search and Category Filter functionality
 * 4. Lightbox (Modal Popup) with keyboard and click navigation
 */

/* ==========================================================================
   1. Image Dataset
   ========================================================================== */
// This is an array of objects. Each object represents a single image card in the gallery.
// For beginners, this is a clean way to manage page data without hardcoding HTML.
const images = [
    { 
        id: 1, 
        src: 'images/nature_1.png', 
        category: 'nature', 
        title: 'Alpine Lake Sunrise', 
        alt: 'A beautiful morning sun rising behind alpine mountain peaks and reflecting on a calm blue lake' 
    },
    { 
        id: 2, 
        src: 'images/nature_2.png', 
        category: 'nature', 
        title: 'Golden Forest Pathway', 
        alt: 'Lush green forest pathway with warm golden sunlight filtering through the tall trees' 
    },
    { 
        id: 3, 
        src: 'images/animal_1.png', 
        category: 'animals', 
        title: 'Savanna Lion Portrait', 
        alt: 'A close-up shot of a majestic lion resting in the dry grass of the African savanna' 
    },
    { 
        id: 4, 
        src: 'images/animal_2.png', 
        category: 'animals', 
        title: 'Red Panda in Trees', 
        alt: 'A cute red panda sitting on a mossy branch in a misty forest looking at the camera' 
    },
    { 
        id: 5, 
        src: 'images/city_1.png', 
        category: 'cities', 
        title: 'Neon Tokyo Street', 
        alt: 'A vibrant neon-lit street in Tokyo at night with glowing signs reflecting on wet asphalt' 
    },
    { 
        id: 6, 
        src: 'images/city_2.png', 
        category: 'cities', 
        title: 'Eiffel Tower Sunset', 
        alt: 'A panoramic view of the Eiffel Tower during sunset with warm orange colors in the sky' 
    },
    { 
        id: 7, 
        src: 'images/nature_3.png', 
        category: 'nature', 
        title: 'Reflective Mountain Waters', 
        alt: 'Snow-capped peaks reflecting on a crystal-clear blue lake during daytime' 
    },
    { 
        id: 8, 
        src: 'images/nature_4.png', 
        category: 'nature', 
        title: 'Mystical Green Woods', 
        alt: 'A dense forest with tall trees and thick green canopy letting rays of light shine through' 
    },
    { 
        id: 9, 
        src: 'images/animal_3.png', 
        category: 'animals', 
        title: 'Majestic African Lion', 
        alt: 'A profile view of a resting lion with a large mane' 
    },
    { 
        id: 10, 
        src: 'images/animal_4.png', 
        category: 'animals', 
        title: 'Red Panda Curiosity', 
        alt: 'Red panda climbing down a mossy branch and gazing curious' 
    },
    { 
        id: 11, 
        src: 'images/city_3.png', 
        category: 'cities', 
        title: 'Tokyo Night Reflections', 
        alt: 'Modern skyscrapers in Tokyo with neon light accents reflecting on puddles' 
    },
    { 
        id: 12, 
        src: 'images/city_4.png', 
        category: 'cities', 
        title: 'Paris Seine Riverfront', 
        alt: 'Eiffel Tower framed from the banks of the Seine river during a golden sunset' 
    }
];

/* ==========================================================================
   2. Global State Variables
   ========================================================================== */
// We store variables that represent the current active state of the web application.
let currentFilteredImages = [...images];  // Holds the images currently showing after search or filters
let currentLightboxIndex = 0;            // Stores the index of the image currently open in the lightbox
let activeCategory = 'all';              // Keeps track of the current selected filter button
let searchQuery = '';                    // Keeps track of the current typed search characters

/* ==========================================================================
   3. DOM Elements Selector
   ========================================================================== */
// Selecting elements from index.html using their ID names so we can read or change them.
const galleryGrid = document.getElementById('galleryGrid');
const searchInput = document.getElementById('searchInput');
const filterButtonsContainer = document.getElementById('filterButtons');
const noResultsMessage = document.getElementById('noResultsMessage');

// Lightbox modal elements
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const closeBtn = document.getElementById('closeBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

/* ==========================================================================
   4. Gallery Rendering Function
   ========================================================================== */
/**
 * Renders the image gallery list into the HTML grid container.
 */
function renderGallery() {
    // 1. Clear whatever content is inside the grid first
    galleryGrid.innerHTML = '';
    
    // 2. If no images match the search/filters, show the no results message
    if (currentFilteredImages.length === 0) {
        noResultsMessage.style.display = 'block';
        return;
    }
    
    // Hide the no results message when images are present
    noResultsMessage.style.display = 'none';
    
    // 3. Loop through each image object and build the HTML card element
    currentFilteredImages.forEach((image, index) => {
        // Create a wrapper div element for the card
        const cardElement = document.createElement('div');
        cardElement.classList.add('gallery-card');
        
        // Define the inner HTML structure of our card element
        cardElement.innerHTML = `
            <div class="card-img-container">
                <img src="${image.src}" alt="${image.alt}" loading="lazy">
            </div>
            <div class="card-info">
                <span class="card-category">${image.category}</span>
                <h3 class="card-title">${image.title}</h3>
            </div>
        `;
        
        // Add a click event to the card to open it in the lightbox modal
        cardElement.addEventListener('click', () => {
            openLightbox(index);
        });
        
        // Append the card into the main grid wrapper
        galleryGrid.appendChild(cardElement);
    });
}

/* ==========================================================================
   5. Search and Filter Logic
   ========================================================================== */
/**
 * Filters the images list based on selected category AND typed search query.
 */
function filterAndSearchImages() {
    currentFilteredImages = images.filter(image => {
        // A. Category matching: check if filter is "all" OR matches image category
        const matchesCategory = (activeCategory === 'all' || image.category === activeCategory);
        
        // B. Search matching: check if search text exists in image title or category text
        const matchesSearch = image.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              image.category.toLowerCase().includes(searchQuery.toLowerCase());
        
        // Return true only if BOTH conditions are met
        return matchesCategory && matchesSearch;
    });
    
    // Re-draw the gallery with the newly filtered list
    renderGallery();
}

// Event listener for keystrokes in search bar
searchInput.addEventListener('input', (event) => {
    searchQuery = event.target.value;
    filterAndSearchImages();
});

// Event listener for Category Filter Button clicks
filterButtonsContainer.addEventListener('click', (event) => {
    // Check if the clicked element is actually a filter button
    if (event.target.classList.contains('filter-btn')) {
        // 1. Remove the 'active' class from all other filter buttons
        const allButtons = filterButtonsContainer.querySelectorAll('.filter-btn');
        allButtons.forEach(btn => btn.classList.remove('active'));
        
        // 2. Add 'active' class to the clicked button
        event.target.classList.add('active');
        
        // 3. Update the global active category state from the data-category attribute
        activeCategory = event.target.getAttribute('data-category');
        
        // 4. Run the combined filter logic
        filterAndSearchImages();
    }
});

/* ==========================================================================
   6. Lightbox Modal Navigation
   ========================================================================== */
/**
 * Updates the image source and caption inside the lightbox.
 */
function updateLightboxContent() {
    const imageInfo = currentFilteredImages[currentLightboxIndex];
    lightboxImg.src = imageInfo.src;
    lightboxImg.alt = imageInfo.alt;
    lightboxCaption.textContent = imageInfo.title;
}

/**
 * Opens the Lightbox modal.
 * @param {number} index - Index of the image in the filtered list.
 */
function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxContent();
    
    // Add the class 'show' to show the modal (toggles CSS display/opacity styles)
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
    
    // Prevent background scrolling when lightbox is open
    document.body.style.overflow = 'hidden';
}

/**
 * Closes the Lightbox modal.
 */
function closeLightbox() {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    
    // Restore normal background scrolling
    document.body.style.overflow = 'auto';
}

/**
 * Navigates to the next image.
 */
function showNextImage() {
    // Increment the index. If it goes past the end of the array, wrap it around to 0.
    currentLightboxIndex++;
    if (currentLightboxIndex >= currentFilteredImages.length) {
        currentLightboxIndex = 0;
    }
    updateLightboxContent();
}

/**
 * Navigates to the previous image.
 */
function showPrevImage() {
    // Decrement the index. If it goes below 0, wrap it around to the last index of the array.
    currentLightboxIndex--;
    if (currentLightboxIndex < 0) {
        currentLightboxIndex = currentFilteredImages.length - 1;
    }
    updateLightboxContent();
}

// --- Lightbox Event Listeners ---

// Close click event
closeBtn.addEventListener('click', closeLightbox);

// Navigation clicks
nextBtn.addEventListener('click', showNextImage);
prevBtn.addEventListener('click', showPrevImage);

// Close lightbox when clicking outside the image content (on the dark backdrop overlay)
lightbox.addEventListener('click', (event) => {
    // If the click is directly on the overlay backdrop container (lightbox wrapper), close it
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard Navigation support
window.addEventListener('keydown', (event) => {
    // Only capture keys if the lightbox is currently open
    if (lightbox.classList.contains('show')) {
        if (event.key === 'Escape') {
            closeLightbox();
        } else if (event.key === 'ArrowRight') {
            showNextImage();
        } else if (event.key === 'ArrowLeft') {
            showPrevImage();
        }
    }
});

/* ==========================================================================
   7. Page Initializer
   ========================================================================== */
// Execute the render function to draw the gallery once the JS loads
renderGallery();
