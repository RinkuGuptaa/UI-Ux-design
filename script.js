// Navigation history for back button
        let pageHistory = ['home-page'];

        // Cart data
        let cart = {
            items: [],
            discount: 0,
            discountCode: ''
        };

        // Location data
        let userLocation = {
            name: '',
            address: ''
        };

        // Page navigation functions
        function showPage(pageId) {
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');

            // Update navigation active state
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('onclick') === `showPage('${pageId}'); return false;`) {
                    link.classList.add('active');
                }
            });

            // Add to history
            if (pageHistory[pageHistory.length - 1] !== pageId) {
                pageHistory.push(pageId);
            }

            // Update cart summary when opening cart page
            if (pageId === 'cart-page') {
                updateCartSummary();
            }
        }

        function goBack() {
            if (pageHistory.length > 1) {
                pageHistory.pop(); // Remove current page
                const previousPage = pageHistory[pageHistory.length - 1];
                showPage(previousPage);
            } else {
                showPage('home-page');
            }
        }

        function showVendor(vendorId) {
            // Set vendor details based on vendorId
            const vendors = {
                'shri-govind': {
                    name: 'Shri Govind Fresh Vegetables',
                    category: 'Fresh Vegetables & Fruits',
                    rating: '★5.0',
                    reviews: '128',
                    distance: '1.2 KM',
                    delivery: '30 min',
                    about: 'Shri Govind Fresh Vegetables has been serving fresh, quality produce for over 10 years. We source directly from local farms to ensure the freshest products reach our customers.',
                    address: 'Shop No-39 Sec, 16bB, 2, Greater Noida West, Uttar Pradesh'
                },
                'muskaan': {
                    name: 'Muskaan Vegetable And Fruits',
                    category: 'Fresh Vegetables & Fruits',
                    rating: '★5.0',
                    reviews: '76',
                    distance: '0.8 KM',
                    delivery: '25 min',
                    about: 'Muskaan Vegetable And Fruits is committed to providing the highest quality fresh produce. We take pride in our wide selection and friendly service.',
                    address: 'B2, Haibatpur, Shahberi, Ghaziabad, Uttar Pradesh'
                },
                'green-fresh': {
                    name: 'Green Fresh Vegetable Market',
                    category: 'Fresh Vegetables & Fruits',
                    rating: '★3.9',
                    reviews: '116',
                    distance: '2.1 KM',
                    delivery: '40 min',
                    about: 'Green Fresh Vegetable Market offers a wide variety of fresh vegetables and fruits at competitive prices. We ensure quality and freshness in every product.',
                    address: 'Shop 20, Alg Park Avenue Tower-1, 21, Noida, Uttar Pradesh'
                },
                'delicious-foods': {
                    name: 'Delicious Foods',
                    category: 'Packaged Foods & Snacks',
                    rating: '★4.5',
                    reviews: '89',
                    distance: '0.5 KM',
                    delivery: '20 min',
                    about: 'Delicious Foods offers a wide range of packaged foods, snacks, and beverages. We focus on quality and variety to satisfy all your food cravings.',
                    address: 'Shop 25, Sector 18, Noida, Uttar Pradesh'
                },
                'super-grocery': {
                    name: 'Super Grocery Store',
                    category: 'Grocery Items',
                    rating: '★4.2',
                    reviews: '156',
                    distance: '1.2 KM',
                    delivery: '35 min',
                    about: 'Super Grocery Store provides all your daily grocery needs with a wide selection of products at competitive prices. We focus on quality and customer satisfaction.',
                    address: 'D-123, Sector 12, Noida, Uttar Pradesh'
                }
            };

            const vendor = vendors[vendorId];
            if (vendor) {
                document.getElementById('vendor-name').textContent = vendor.name;
                document.getElementById('vendor-category').textContent = vendor.category;
                document.getElementById('vendor-rating').textContent = vendor.rating;
                document.getElementById('vendor-reviews').textContent = vendor.reviews;
                document.getElementById('vendor-distance').textContent = vendor.distance;
                document.getElementById('vendor-delivery').textContent = vendor.delivery;
                document.getElementById('vendor-about').textContent = vendor.about;
                document.getElementById('vendor-address').innerHTML = `<i class="fas fa-map-marker-alt"></i> ${vendor.address}`;
                document.getElementById('vendor-page-title').textContent = vendor.name;

                showPage('vendor-page');
            }
        }

        function showService(serviceId) {
            // Set service details based on serviceId
            const services = {
                'home-services': {
                    name: 'Home Services',
                    category: 'Maintenance & Repair',
                    description: 'Comprehensive home maintenance and repair services including plumbing, electrical, carpentry, and more. Our certified professionals ensure quality workmanship.'
                },
                'food-delivery': {
                    name: 'Food Delivery',
                    category: 'Meal Services',
                    description: 'Get your favorite meals from local restaurants delivered to your doorstep. Wide variety of cuisines available for breakfast, lunch, and dinner.'
                },
                'medicine-delivery': {
                    name: 'Medicine Delivery',
                    category: 'Healthcare',
                    description: 'Fast and reliable medicine delivery service. Get your prescriptions filled and delivered to your home within hours. We work with licensed pharmacies.'
                },
                'premium-services': {
                    name: 'Premium Services',
                    category: 'Exclusive Offerings',
                    description: 'Exclusive premium services for our valued customers. Priority delivery, personal shopping assistance, and special members-only benefits.'
                },
                'home-solutions': {
                    name: 'Home Solutions',
                    category: 'Complete Home Services',
                    description: 'Your one-stop solution for all home service needs. From repairs to renovations, our trained professionals deliver quality service with guaranteed satisfaction.'
                }
            };

            const service = services[serviceId];
            if (service) {
                document.getElementById('service-name').textContent = service.name;
                document.getElementById('service-category').textContent = service.category;
                document.getElementById('service-description').textContent = service.description;
                document.getElementById('service-page-title').textContent = service.name;

                showPage('service-page');
            }
        }

        // Toast notification system
        function showToast(message, type = 'info') {
            const toast = document.createElement('div');
            toast.className = `toast ${type}`;
            
            let icon = 'info-circle';
            switch(type) {
                case 'success':
                    icon = 'check-circle';
                    break;
                case 'error':
                    icon = 'exclamation-circle';
                    break;
                case 'info':
                    icon = 'info-circle';
                    break;
            }
            
            toast.innerHTML = `
                <div>
                    <i class="fas fa-${icon}"></i>
                    <span>${message}</span>
                </div>
            `;
            
            document.getElementById('toast-container').appendChild(toast);
            
            // Remove the toast after animation
            setTimeout(() => {
                toast.remove();
            }, 3000);

            // Click to dismiss
            toast.addEventListener('click', () => {
                toast.remove();
            });
        }

        function showProduct(productId) {
            // In a real app, this would show product details
            showToast(`Viewing details for ${productId}`, 'info');
        }

        // Location functions
        function showLocationModal() {
            document.getElementById('location-modal').classList.add('active');
        }

        function closeLocationModal() {
            document.getElementById('location-modal').classList.remove('active');
            document.getElementById('location-search').style.display = 'none';
        }

        function detectLocation() {
            // Simulate location detection
            document.getElementById('current-location').textContent = 'Detecting location...';

            setTimeout(() => {
                userLocation = {
                    name: 'Current Location',
                    address: 'Ajnara Homes Tower-K, Block B, Greater Noida'
                };

                document.getElementById('current-location').textContent = 'Ajnara Homes Tower-K, B...';
                document.getElementById('footer-location').textContent = 'Ajnara Homes Tower-K, B...';

                closeLocationModal();
                alert('Location set to: ' + userLocation.address);
            }, 1500);
        }

        function showLocationSearch() {
            document.getElementById('location-search').style.display = 'block';
        }

        function selectSearchedLocation() {
            const locationInput = document.getElementById('location-input').value;

            if (locationInput) {
                userLocation = {
                    name: 'Custom Location',
                    address: locationInput
                };

                document.getElementById('current-location').textContent = locationInput.length > 20 ? locationInput.substring(0, 20) + '...' : locationInput;
                document.getElementById('footer-location').textContent = locationInput;

                closeLocationModal();
                showToast('Location set to: ' + locationInput, 'success');
            } else {
                showToast('Please enter a location', 'error');
            }
        }

        function selectLocation(name, address) {
            userLocation = {
                name: name,
                address: address
            };

            document.getElementById('current-location').textContent = address.length > 20 ? address.substring(0, 20) + '...' : address;
            document.getElementById('footer-location').textContent = address;

            closeLocationModal();
            alert('Location set to: ' + address);
        }

        // Login functions
        function requestOTP() {
            const mobile = document.getElementById('mobile').value;
            if (mobile.length === 10) {
                alert(`OTP has been sent to ${mobile}`);
                // In a real app, you would verify the OTP here
            } else {
                alert('Please enter a valid 10-digit mobile number');
            }
        }

        // Cart functions
        function addToCart(name, price, unit) {
            // Check if product already in cart
            const existingItem = cart.items.find(item => item.name === name);

            if (existingItem) {
                existingItem.quantity += 1;
                if (document.getElementById(`${existingItem.id}-quantity`)) {
                    document.getElementById(`${existingItem.id}-quantity`).value = existingItem.quantity;
                }
            } else {
                // Add new item to cart
                const id = name.toLowerCase().replace(/\s+/g, '-');
                cart.items.push({
                    id: id,
                    name: name,
                    price: price,
                    unit: unit,
                    quantity: 1
                });
            }

            // Update cart count
            updateCartCount();

            // Show confirmation
            showToast(`${name} added to cart!`, 'success');

            // Update cart summary if on cart page
            if (document.getElementById('cart-page').classList.contains('active')) {
                updateCartSummary();
            }
        }

        function updateCartItemQuantity(itemId, change) {
            const item = cart.items.find(item => item.id === itemId);
            if (item) {
                item.quantity += change;

                if (item.quantity < 1) item.quantity = 1;
                if (item.quantity > 10) item.quantity = 10;

                document.getElementById(`${itemId}-quantity`).value = item.quantity;
                updateCartSummary();
            }
        }

        function removeCartItem(itemId) {
            cart.items = cart.items.filter(item => item.id !== itemId);
            updateCartCount();
            updateCartSummary();

            // Remove the item from DOM
            const itemElement = document.querySelector(`#${itemId}-quantity`).closest('.cart-item');
            if (itemElement) {
                itemElement.remove();
            }
        }

        function updateCartCount() {
            const cartCount = document.querySelector('.cart-count');
            const totalItems = cart.items.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }


        function renderCartItems() {
            const cartItemsContainer = document.querySelector('.cart-items');
            cartItemsContainer.innerHTML = '';
            if (cart.items.length === 0) {
                cartItemsContainer.innerHTML = '<p style="padding:20px; text-align:center; color:#888;">Your cart is empty.</p>';
                return;
            }
            cart.items.forEach(item => {
                cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <i class="fas fa-${getCartIcon(item.id)}"></i>
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">₹${item.price}/${item.unit}</div>
                        <div class="cart-item-actions">
                            <div class="quantity-controls">
                                <button class="quantity-btn" onclick="updateCartItemQuantity('${item.id}', -1)">-</button>
                                <input type="text" class="quantity-input" value="${item.quantity}" id="${item.id}-quantity" readonly>
                                <button class="quantity-btn" onclick="updateCartItemQuantity('${item.id}', 1)">+</button>
                            </div>
                            <button class="remove-item" onclick="removeCartItem('${item.id}')">
                                <i class="fas fa-trash"></i> Remove
                            </button>
                        </div>
                    </div>
                </div>
                `;
            });
        }

        // Helper to get icon for cart item
        function getCartIcon(id) {
            // Map product id to FontAwesome icon name
            const iconMap = {
                apple: 'apple-alt',
                carrot: 'carrot',
                bread: 'bread-slice',
                cheese: 'cheese',
                milk: 'wine-bottle',
                'bell-pepper': 'pepper-hot',
                eggs: 'egg',
                fish: 'fish',
                'ice-cream': 'ice-cream',
                cookies: 'cookie',
                potato: 'potato',
                onion: 'onion',
                tomato: 'tomato',
                cucumber: 'cucumber',
                capsicum: 'pepper-hot',
                pasta: 'pasta',
                noodles: 'noodles',
                biscuits: 'cookie',
                chips: 'chips',
                atta: 'wheat',
                rice: 'rice',
                oil: 'oil',
                sugar: 'sugar',
                // fallback
            };
            return iconMap[id] || 'shopping-basket';
        }

        function updateCartSummary() {
            renderCartItems();
            const subtotal = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
            const tax = subtotal * 0.05;
            let deliveryFee = 40;
            const discount = cart.discount;

            // Free delivery for subtotal >= 300
            const freeDeliveryMsg = document.getElementById('free-delivery-message');
            const deliveryThreshold = document.getElementById('delivery-threshold');
            const deliveryFeeElem = document.getElementById('delivery-fee');

            if (subtotal >= 300) {
                deliveryFee = 0;
                if (deliveryFeeElem) deliveryFeeElem.textContent = '₹0';
                if (freeDeliveryMsg) freeDeliveryMsg.style.display = 'block';
                if (deliveryThreshold) deliveryThreshold.style.display = 'none';
            } else {
                deliveryFee = 40;
                if (deliveryFeeElem) deliveryFeeElem.textContent = '₹40';
                if (freeDeliveryMsg) freeDeliveryMsg.style.display = 'none';
                if (deliveryThreshold) {
                    deliveryThreshold.style.display = 'block';
                    const remaining = 300 - subtotal;
                    if (remaining > 0) {
                        deliveryThreshold.textContent = `Add items worth ₹${remaining.toFixed(0)} more for free delivery`;
                    }
                }
            }

            const total = subtotal + tax + deliveryFee - discount;

            document.getElementById('subtotal').textContent = `₹${subtotal}`;
            document.getElementById('tax').textContent = `₹${tax.toFixed(2)}`;
            document.getElementById('discount-value').textContent = `-₹${discount}`;
            document.getElementById('total').textContent = `₹${total.toFixed(2)}`;

            // Show discount row if discount applied
            if (discount > 0) {
                document.getElementById('discount-row').style.display = 'flex';
            } else {
                document.getElementById('discount-row').style.display = 'none';
            }
        }

        function applyDiscount() {
            const code = document.getElementById('discount-code').value;

            if (code.toUpperCase() === 'SAVE10') {
                cart.discount = 50;
                cart.discountCode = code;
                showToast('Discount applied! ₹50 off your order.', 'success');
                updateCartSummary();
            } else {
                showToast('Invalid discount code. Try SAVE10 for ₹50 off.', 'error');
            }
        }

        function checkout() {
            showToast('Proceeding to checkout...', 'info');
            // In a real app, this would redirect to a payment page
            setTimeout(() => {
                showToast('Thank you for your order!', 'success');
            }, 1500);
        }

        // Initialize cart count and cart page on load
        updateCartCount();
        if (document.getElementById('cart-page').classList.contains('active')) {
            updateCartSummary();
        }

        // Search functionality
function handleSearch(query) {
    let searchResults = document.getElementById('search-results');
    const homePage = document.getElementById('home-page');
    const container = document.querySelector('.container');

    // Sample product data (expand as needed)
    const products = [
        { name: 'Apple', price: 80, unit: 'kg', description: 'Fresh and juicy apples.', icon: 'apple-alt' },
        { name: 'Carrot', price: 40, unit: 'kg', description: 'Crunchy carrots full of vitamins.', icon: 'carrot' },
        { name: 'Potato', price: 30, unit: 'kg', description: 'Staple food, best for fries.', icon: 'potato' },
        { name: 'Onion', price: 35, unit: 'kg', description: 'Essential for every kitchen.', icon: 'onion' },
        { name: 'Tomato', price: 45, unit: 'kg', description: 'Ripe and red tomatoes.', icon: 'tomato' },
        { name: 'Bread', price: 25, unit: 'piece', description: 'Soft and fresh bread.', icon: 'bread-slice' },
        { name: 'Milk', price: 60, unit: 'litre', description: 'Pure and healthy milk.', icon: 'wine-bottle' },
        { name: 'Rice', price: 75, unit: 'kg', description: 'Premium quality rice.', icon: 'rice' },
        { name: 'Pasta', price: 50, unit: 'pack', description: 'Delicious pasta for your meals.', icon: 'pasta' },
        { name: 'Cheese', price: 120, unit: 'block', description: 'Rich and creamy cheese.', icon: 'cheese' },
        { name: 'Eggs', price: 60, unit: 'dozen', description: 'Farm fresh eggs.', icon: 'egg' },
        { name: 'Fish', price: 200, unit: 'kg', description: 'Fresh fish from the market.', icon: 'fish' },
        { name: 'Ice Cream', price: 90, unit: 'tub', description: 'Sweet and cold treat.', icon: 'ice-cream' },
        { name: 'Cookies', price: 40, unit: 'pack', description: 'Crunchy cookies.', icon: 'cookie' },
        { name: 'Bell Pepper', price: 60, unit: 'kg', description: 'Colorful bell peppers.', icon: 'pepper-hot' },
        { name: 'Cucumber', price: 30, unit: 'kg', description: 'Cool and fresh cucumbers.', icon: 'cucumber' },
        { name: 'Capsicum', price: 55, unit: 'kg', description: 'Green capsicum.', icon: 'pepper-hot' },
        { name: 'Noodles', price: 35, unit: 'pack', description: 'Instant noodles.', icon: 'noodles' },
        { name: 'Biscuits', price: 20, unit: 'pack', description: 'Tasty biscuits.', icon: 'cookie' },
        { name: 'Chips', price: 25, unit: 'pack', description: 'Crispy chips.', icon: 'chips' },
        { name: 'Atta', price: 40, unit: 'kg', description: 'Whole wheat flour.', icon: 'wheat' },
        { name: 'Oil', price: 120, unit: 'litre', description: 'Pure cooking oil.', icon: 'oil' },
        { name: 'Sugar', price: 45, unit: 'kg', description: 'Fine sugar.', icon: 'sugar' }
    ];

    if (!searchResults) {
        searchResults = document.createElement('div');
        searchResults.id = 'search-results';
        searchResults.className = 'search-results';
        container.insertBefore(searchResults, homePage);
    }

    if (!query.trim()) {
        searchResults.style.display = 'none';
        homePage.style.display = 'block';
        return;
    }

    // Filter products based on search query
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase())
    );

    searchResults.style.display = 'block';
    homePage.style.display = 'none';

    if (filteredProducts.length === 0) {
        searchResults.innerHTML = '<p class="no-results">No products found</p>';
    } else {
        searchResults.innerHTML = `
            <h2 class="section-title">Search Results</h2>
            <div class="products-grid">
                ${filteredProducts.map(product => `
                    <div class="product-card" onclick="showProductDetails('${product.name.replace(/'/g, '\'')}', ${product.price}, '${product.unit}', '${product.description.replace(/'/g, '\'')}', '${product.icon}')">
                        <div class="product-img">
                            <i class="fas fa-${product.icon}"></i>
                        </div>
                        <div class="product-info">
                            <h3>${product.name}</h3>
                            <p>₹${product.price}/${product.unit}</p>
                            <button class="add-to-cart" onclick="event.stopPropagation();addToCart('${product.name}', ${product.price}, '${product.unit}')">Add to Cart</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
}

function showProductDetails(name, price, unit, description, icon) {
    let modal = document.getElementById('product-detail-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'product-detail-modal';
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100vw';
        modal.style.height = '100vh';
        modal.style.background = 'rgba(0,0,0,0.5)';
        modal.style.display = 'flex';
        modal.style.justifyContent = 'center';
        modal.style.alignItems = 'center';
        modal.style.zIndex = '9999';
        document.body.appendChild(modal);
    }
    modal.innerHTML = `
        <div style="background:#fff;padding:32px 24px;border-radius:12px;max-width:350px;width:90%;box-shadow:0 8px 32px rgba(0,0,0,0.15);position:relative;text-align:center;">
            <button onclick="document.getElementById('product-detail-modal').style.display='none'" style="position:absolute;top:10px;right:10px;background:none;border:none;font-size:22px;cursor:pointer;">&times;</button>
            <div style="font-size:48px;color:#4CAF50;margin-bottom:16px;"><i class="fas fa-${icon}"></i></div>
            <h2 style="margin-bottom:8px;">${name}</h2>
            <p style="color:#4CAF50;font-weight:600;margin-bottom:8px;">₹${price}/${unit}</p>
            <p style="margin-bottom:16px;">${description}</p>
            <button class="add-to-cart" style="width:100%;" onclick="addToCart('${name}', ${price}, '${unit}')">Add to Cart</button>
        </div>
    `;
    modal.style.display = 'flex';
}

function clearSearch() {
    const searchInput = document.getElementById('search-input');
    searchInput.value = '';
    handleSearch('');
}