// Image data with categories - Using reliable image sources
const imageData = [
    { id: 1, src: 'https://picsum.photos/800/600?random=1', category: 'nature', title: 'Mountain View', description: 'Beautiful mountain landscape' },
    { id: 2, src: 'https://picsum.photos/800/600?random=2', category: 'city', title: 'City Lights', description: 'Urban cityscape at night' },
    { id: 3, src: 'https://picsum.photos/800/600?random=3', category: 'abstract', title: 'Abstract Art', description: 'Colorful abstract pattern' },
    { id: 4, src: 'https://picsum.photos/800/600?random=4', category: 'nature', title: 'Forest Path', description: 'Serene forest trail' },
    { id: 5, src: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=800&h=600&fit=crop', category: 'animal', title: 'Wild Cat', description: 'Majestic wild cat' },
    { id: 6, src: 'https://picsum.photos/800/600?random=6', category: 'city', title: 'Urban Architecture', description: 'Modern city buildings' },
    { id: 7, src: 'https://picsum.photos/800/600?random=7', category: 'nature', title: 'Ocean Waves', description: 'Calming ocean view' },
    { id: 8, src: 'https://picsum.photos/800/600?random=8', category: 'abstract', title: 'Geometric Shapes', description: 'Modern abstract design' },
    { id: 9, src: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=800&h=600&fit=crop', category: 'animal', title: 'Bird in Flight', description: 'Graceful bird soaring' },
    { id: 10, src: 'https://picsum.photos/800/600?random=10', category: 'city', title: 'Metropolitan', description: 'Busy city street' },
    { id: 11, src: 'https://picsum.photos/800/600?random=11', category: 'nature', title: 'Sunset Valley', description: 'Stunning sunset colors' },
    { id: 12, src: 'https://picsum.photos/800/600?random=12', category: 'abstract', title: 'Color Splash', description: 'Vibrant color explosion' },
    { id: 13, src: 'https://images.unsplash.com/photo-1514846226882-28b324ef7f28?w=800&h=600&fit=crop', category: 'animal', title: 'Forest Deer', description: 'Gentle forest deer' },
    { id: 14, src: 'https://picsum.photos/800/600?random=14', category: 'nature', title: 'Waterfall', description: 'Natural waterfall scene' },
    { id: 15, src: 'https://picsum.photos/800/600?random=15', category: 'city', title: 'Skyline', description: 'City skyline view' },
    { id: 16, src: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=600&fit=crop', category: 'animal', title: 'Beautiful Dog', description: 'Cute and friendly dog' },
    { id: 17, src: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&h=600&fit=crop', category: 'animal', title: 'Lion King', description: 'Powerful lion in the wild' }
];

let currentImageIndex = 0;
let filteredImages = [...imageData];
let currentFilter = 'all';

// Initialize the gallery
function initGallery() {
    renderGallery();
    setupEventListeners();
}

// Render gallery items
function renderGallery() {
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = '';

    filteredImages.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.dataset.category = image.category;
        galleryItem.dataset.index = index;

        // Create fallback URLs for animal images if primary image fails
        const animalFallbacks = {
            5: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=800&h=600&fit=crop',
            9: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=800&h=600&fit=crop',
            13: 'https://images.unsplash.com/photo-1514846226882-28b324ef7f28?w=800&h=600&fit=crop',
            16: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=600&fit=crop',
            17: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800&h=600&fit=crop'
        };
        
        const fallbackUrl = animalFallbacks[image.id] || `https://picsum.photos/800/600?random=${image.id}`;
        
        galleryItem.innerHTML = `
            <img src="${image.src}" alt="${image.title}" loading="lazy" onerror="this.onerror=null; this.src='${fallbackUrl}'">
            <div class="image-info">
                <h3>${image.title}</h3>
                <p>${image.description}</p>
            </div>
        `;

        galleryItem.addEventListener('click', () => openLightbox(index));
        gallery.appendChild(galleryItem);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter images
            const filter = btn.dataset.filter;
            currentFilter = filter;
            
            if (filter === 'all') {
                filteredImages = [...imageData];
            } else {
                filteredImages = imageData.filter(img => img.category === filter);
            }

            renderGallery();
        });
    });

    // Lightbox controls
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.getElementById('closeBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPreviousImage);
    nextBtn.addEventListener('click', showNextImage);

    // Close lightbox on outside click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                showPreviousImage();
            } else if (e.key === 'ArrowRight') {
                showNextImage();
            }
        }
    });

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            showNextImage();
        }
        if (touchEndX > touchStartX + 50) {
            showPreviousImage();
        }
    }
}

// Open lightbox
function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const imageCounter = document.getElementById('imageCounter');

    lightboxImage.src = filteredImages[index].src;
    lightboxImage.alt = filteredImages[index].title;
    imageCounter.textContent = `${index + 1} / ${filteredImages.length}`;

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Close lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

// Show previous image
function showPreviousImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightboxImage();
}

// Show next image
function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    updateLightboxImage();
}

// Update lightbox image
function updateLightboxImage() {
    const lightboxImage = document.getElementById('lightboxImage');
    const imageCounter = document.getElementById('imageCounter');

    // Fade out
    lightboxImage.style.opacity = '0';

    setTimeout(() => {
        lightboxImage.src = filteredImages[currentImageIndex].src;
        lightboxImage.alt = filteredImages[currentImageIndex].title;
        imageCounter.textContent = `${currentImageIndex + 1} / ${filteredImages.length}`;
        
        // Fade in
        lightboxImage.style.opacity = '1';
    }, 150);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
} else {
    initGallery();
}
