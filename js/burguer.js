
        // --- NAVBAR SCROLL EFFECT ---
        const navbar = document.querySelector('.navbar');
        
        function handleScroll() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
        
        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check on load

        // --- LOGICA DE CARRITO (Con Cantidades) ---
        let cart = []; // Estructura: { name: "Burger", price: 18000, qty: 1 }

        function toggleCart() {
            const modal = document.getElementById('cartModal');
            modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
        }

        function add(name, price) {
            // Verificar si ya existe
            let existing = cart.find(item => item.name === name);
            if (existing) {
                existing.qty++;
            } else {
                cart.push({ name: name, price: price, qty: 1 });
            }
            updateCart();
            animateBadge();
        }

        function changeQty(name, amount) {
            let item = cart.find(i => i.name === name);
            if (item) {
                item.qty += amount;
                if (item.qty <= 0) {
                    cart = cart.filter(i => i.name !== name); // Eliminar si es 0
                }
            }
            updateCart();
        }

        function updateCart() {
            // 1. Badge
            const badge = document.getElementById('cartBadge');
            const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
            badge.innerText = totalQty;
            if (totalQty > 0) badge.classList.add('show');
            else badge.classList.remove('show');

            // 2. Lista de Items
            const list = document.getElementById('cartItems');
            list.innerHTML = '';
            let totalMoney = 0;

            if (cart.length === 0) {
                list.innerHTML = '<p style="text-align:center; color:var(--gray-400); margin-top:50px;">Tu carrito está vacío 🍔</p>';
            } else {
                cart.forEach(item => {
                    totalMoney += (item.price * item.qty);
                    list.innerHTML += `
                        <div class="cart-item">
                            <div class="item-info">
                                <h4>${item.name}</h4>
                                <small>$${item.price.toLocaleString('es-CO')} c/u</small>
                            </div>
                            <div class="item-controls">
                                <button class="qty-btn" onclick="changeQty('${item.name}', -1)">-</button>
                                <span style="color:#fff; font-weight:bold; margin:0 5px;">${item.qty}</span>
                                <button class="qty-btn" onclick="changeQty('${item.name}', 1)">+</button>
                            </div>
                        </div>
                    `;
                });
            }

            // 3. Total
            document.getElementById('cartTotal').innerText = '$' + totalMoney.toLocaleString('es-CO');
        }

        function animateBadge() {
            const container = document.querySelector('.cart-icon-container');
            container.classList.add('pulse');
            setTimeout(() => container.classList.remove('pulse'), 300);
        }

        function checkout() {
            if (cart.length === 0) return alert("Tu carrito está vacío");

            let msg = "Hola Urban Grill! 🔥 *Quiero pedir:*%0A%0A";
            let total = 0;

            cart.forEach(item => {
                let subtotal = item.price * item.qty;
                total += subtotal;
                msg += `▪ ${item.qty}x ${item.name} - $${subtotal.toLocaleString('es-CO')}%0A`;
            });

            msg += `%0A💰 *TOTAL A PAGAR: $${total.toLocaleString('es-CO')}*`;
            msg += `%0A%0A📍 *Mis datos:*%0A- Nombre:%0A- Dirección:%0A- Forma de pago:`;

            window.open(`https://wa.me/573054786001?text=${msg}`, '_blank');
        }

        // SLIDER & FILTRO (Igual)
        let sIdx = 0; const slides = document.querySelectorAll('.slide');
        setInterval(() => { slides[sIdx].classList.remove('active'); sIdx = (sIdx + 1) % slides.length; slides[sIdx].classList.add('active'); }, 4000);

        function filter(c, b) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active')); b.classList.add('active');
            document.querySelectorAll('.product-card').forEach(p => p.style.display = (c === 'all' || p.dataset.cat === c) ? 'block' : 'none');
        }

        // Mostrar/Ocultar ingredientes
        function toggleIngredients(btn) {
            const ingredientsList = btn.nextElementSibling;
            if (ingredientsList.style.display === 'none') {
                ingredientsList.style.display = 'block';
                btn.innerHTML = '<i class="fas fa-utensils"></i> Ocultar ingredientes';
                btn.classList.add('active');
            } else {
                ingredientsList.style.display = 'none';
                btn.innerHTML = '<i class="fas fa-utensils"></i> Ver ingredientes';
                btn.classList.remove('active');
            }
        }

        // Cambiar estilo
        function toggleStyle() {
            document.body.classList.toggle('style-2');
        }
