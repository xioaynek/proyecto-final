/* ==========================================================================
   DELIVERYFLOW - APPLICATION INTERACTION LOGIC (ELITE ENTERPRISE STANDARD)
   ========================================================================== */

// 1. MOCK STATE DATA (RAPPI THEMED WITH REAL PORTRAITS)
let state = {
    orders: [
        { id: "PED-1024", client: "Ana Torres", dir: "Av. Primavera 340", state: "camino", driver: "Luis R. 🌟 4.9", total: 48.00, payMethod: "Yape", time: "18:42" },
        { id: "PED-1025", client: "Marco Díaz", dir: "Jr. Los Pinos 122", state: "preparacion", driver: "—", total: 32.50, payMethod: "Efectivo", time: "18:50" },
        { id: "PED-1026", client: "Camila Ríos", dir: "Av. Central 890", state: "entregado", driver: "Diego M. 🌟 4.8", total: 65.00, payMethod: "Plin", time: "18:15" },
        { id: "PED-1027", client: "José Vargas", dir: "Calle Lima 220", state: "pendiente", driver: "—", total: 27.00, payMethod: "Yape", time: "18:58" }
    ],
    drivers: [
        { name: "Luis R.", status: "Entregando", vehicle: "Motocicleta", rating: "4.9", ordersDelivered: 24, image: "assets/avatar_driver1.png" },
        { name: "Diego M.", status: "Disponible", vehicle: "Bicicleta", rating: "4.8", ordersDelivered: 19, image: "assets/avatar_driver2.png" },
        { name: "Carlos P.", status: "Disponible", vehicle: "Motocicleta", rating: "4.7", ordersDelivered: 16, image: "assets/avatar_driver1.png" },
        { name: "Juan K.", status: "Inactivo", vehicle: "Motocicleta", rating: "4.6", ordersDelivered: 12, image: "assets/avatar_driver1.png" },
        { name: "Sofia T.", status: "Entregando", vehicle: "Bicicleta", rating: "5.0", ordersDelivered: 8, image: "assets/avatar_driver2.png" }
    ],
    clients: [
        { name: "Ana Torres", phone: "+51 987 654 321", lastOrder: "PED-1024", totalSpent: 280.00, loyalty: "Prime Plus", image: "assets/avatar_client1.png" },
        { name: "Marco Díaz", phone: "+51 912 345 678", lastOrder: "PED-1025", totalSpent: 110.50, loyalty: "Regular", image: "assets/avatar_client2.png" },
        { name: "Camila Ríos", phone: "+51 954 123 789", lastOrder: "PED-1026", totalSpent: 350.00, loyalty: "Prime Plus", image: "assets/avatar_client1.png" },
        { name: "José Vargas", phone: "+51 922 456 123", lastOrder: "PED-1027", totalSpent: 54.00, loyalty: "Nuevo", image: "assets/avatar_client2.png" },
        { name: "Ricardo Luna", phone: "+51 933 654 987", lastOrder: "PED-1021", totalSpent: 420.00, loyalty: "Prime Plus", image: "assets/avatar_client2.png" }
    ],
    products: [
        { name: "Pollo a la Brasa Familiar", price: 42.00, category: "Pollo", available: true, image: "assets/dish_chicken.png" },
        { name: "Hamburguesa Clásica Doble", price: 18.50, category: "Burgers", available: true, image: "assets/dish_burger.png" },
        { name: "Pizza Pepperoni Artesanal", price: 28.00, category: "Piqueos", available: true, image: "assets/dish_pizza.png" },
        { name: "Salchipapa Familiar", price: 25.00, category: "Piqueos", available: true, image: "assets/dish_burger.png" }
    ],
    timeline: [
        { time: "19:02", text: "Pedido <strong>#PED-1027</strong> ingresó como <strong>Pendiente</strong>." },
        { time: "18:55", text: "Pedido <strong>#PED-1024</strong> asignado a <strong>Luis R.</strong>" },
        { time: "18:48", text: "Pago verificado por <strong>S/ 65.00</strong> de Camila Ríos." },
        { time: "18:30", text: "Pedido <strong>#PED-1026</strong> marcado como <strong>Entregado</strong>." }
    ],
    cartCount: 0,
    selectedCategory: "",
    carouselIndex: 0,
    mapProgress: 0
};

// 2. DOCUMENT READY & LIFECYCLE
document.addEventListener("DOMContentLoaded", () => {
    // Initialize icons
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
    
    // Initial Render
    renderDashboardTable();
    renderFullOrdersTable();
    renderTimeline();
    renderClients();
    renderProducts();
    renderDrivers();
    renderPayments();
    renderReportsData();
    updateMetrics();

    // Scroll Sticky Header
    window.addEventListener("scroll", () => {
        const header = document.getElementById("header");
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            if (navLinks.classList.contains("mobile-active")) {
                navLinks.classList.remove("mobile-active");
                navLinks.style.display = "none";
            } else {
                navLinks.classList.add("mobile-active");
                navLinks.style.display = "flex";
                navLinks.style.flexDirection = "column";
                navLinks.style.position = "absolute";
                navLinks.style.top = "76px";
                navLinks.style.left = "0";
                navLinks.style.width = "100%";
                navLinks.style.background = "var(--rappi-white)";
                navLinks.style.padding = "20px";
                navLinks.style.borderBottom = "1px solid var(--border-light)";
                navLinks.style.gap = "16px";
                navLinks.style.boxShadow = "var(--shadow-medium)";
            }
        });
    }

    // Intersection Observer for entrance animations
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(reveal => observer.observe(reveal));

    // Start background simulation loop
    setInterval(() => {
        triggerSimulatorEvent(true);
    }, 45000);

    // Start auto slider carousel
    setInterval(() => {
        rotateCarousel();
    }, 5000);

    // Start live tracking map animation loop
    setInterval(() => {
        animateMapTracker();
    }, 100);
});

// Helper for smooth scrolling
function scrollToElement(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: "smooth" });
    }
}

// 3. TAB VIEW SWAP LOGIC
function switchDashboardTab(tabName) {
    // Hide all views
    const views = document.querySelectorAll(".db-view");
    views.forEach(view => view.classList.remove("active"));

    // Deactivate all buttons
    const buttons = document.querySelectorAll(".db-menu-item");
    buttons.forEach(btn => btn.classList.remove("active"));

    // Activate selected view & button
    const targetView = document.getElementById(`dbView-${tabName}`);
    const targetBtn = document.getElementById(`dbTabBtn-${tabName}`);
    
    if (targetView) targetView.classList.add("active");
    if (targetBtn) targetBtn.classList.add("active");

    // Scroll to dashboard
    scrollToElement("dashboard");
}

// 4. RENDER PROCEDURES
function renderDashboardTable() {
    const tbody = document.getElementById("dbDashboardTableBody");
    if (!tbody) return;

    tbody.innerHTML = "";
    // Show only active orders in the main dashboard view (or first 4)
    state.orders.slice(0, 4).forEach(order => {
        tbody.appendChild(createOrderRow(order));
    });
    
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

function renderFullOrdersTable() {
    const tbody = document.getElementById("dbFullTableBody");
    if (!tbody) return;

    tbody.innerHTML = "";
    state.orders.forEach(order => {
        tbody.appendChild(createOrderRow(order));
    });

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

function createOrderRow(order) {
    const tr = document.createElement("tr");
    
    // Format states
    let stateLabel = "";
    let actionBtnText = "";
    let nextState = "";
    let isFinished = false;

    switch (order.state) {
        case "pendiente":
            stateLabel = `<span class="state-chip sc-pendiente"><span style="width: 6px; height: 6px; border-radius: 50%; background: var(--rappi-red); animation: pulse-dot-red 1.5s infinite; display: inline-block; margin-right: 4px;"></span>Pendiente</span>`;
            actionBtnText = "Preparar";
            nextState = "preparacion";
            break;
        case "preparacion":
            stateLabel = `<span class="state-chip sc-preparacion"><span style="width: 6px; height: 6px; border-radius: 50%; background: #1E90FF; display: inline-block; margin-right: 4px;"></span>En Cocina</span>`;
            actionBtnText = "Despachar";
            nextState = "camino";
            break;
        case "camino":
            stateLabel = `<span class="state-chip sc-camino"><span style="width: 6px; height: 6px; border-radius: 50%; background: var(--rappi-red); display: inline-block; margin-right: 4px;"></span>En Camino</span>`;
            actionBtnText = "Entregar";
            nextState = "entregado";
            break;
        case "entregado":
            stateLabel = `<span class="state-chip sc-entregado"><span style="width: 6px; height: 6px; border-radius: 50%; background: #10B981; display: inline-block; margin-right: 4px;"></span>Entregado</span>`;
            actionBtnText = "Finalizado";
            isFinished = true;
            break;
        case "cancelado":
            stateLabel = `<span class="state-chip sc-cancelado">Cancelado</span>`;
            actionBtnText = "N/A";
            isFinished = true;
            break;
    }

    tr.innerHTML = `
        <td data-label="Código" class="order-code" style="color: var(--rappi-red); font-weight:700;">${order.id}</td>
        <td data-label="Cliente">
            <div class="order-client" style="font-weight: 700;">${order.client}</div>
        </td>
        <td data-label="Dirección" class="order-dir">${order.dir}</td>
        <td data-label="Estado">${stateLabel}</td>
        <td data-label="Repartidor" style="font-weight:700;">${order.driver}</td>
        <td data-label="Total" style="font-weight:800; color: var(--rappi-black);">S/ ${order.total.toFixed(2)}</td>
        <td data-label="Acción">
            <button class="action-btn-trigger" ${isFinished ? 'disabled' : ''} onclick="advanceOrderState('${order.id}', '${nextState}')">
                ${actionBtnText}
            </button>
        </td>
    `;
    return tr;
}

function renderTimeline() {
    const timelineBox = document.getElementById("liveActivityTimeline");
    if (!timelineBox) return;

    timelineBox.innerHTML = "";
    state.timeline.slice(0, 4).forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "timeline-item";
        div.innerHTML = `
            <div class="timeline-dot ${index === 0 ? 'pulse' : ''}"></div>
            <span class="timeline-time">${item.time}</span>
            <div class="timeline-text">${item.text}</div>
        `;
        timelineBox.appendChild(div);
    });
}

function renderClients() {
    const grid = document.getElementById("dbClientesGrid");
    if (!grid) return;

    grid.innerHTML = "";
    state.clients.forEach(client => {
        const card = document.createElement("div");
        card.className = "details-card";
        
        let isPrime = client.loyalty === "Prime Plus";
        let badgeStyle = isPrime ? 'badge-prime' : 'badge-light';

        card.innerHTML = `
            <img src="${client.image}" alt="${client.name}" class="details-avatar-img">
            <div class="details-info">
                <h4 style="font-weight: 800;">${client.name}</h4>
                <p>Cel: ${client.phone}</p>
                <p>Último: <strong>${client.lastOrder}</strong> | Total: <strong>S/ ${client.totalSpent.toFixed(2)}</strong></p>
                <span class="badge ${badgeStyle}" style="margin-top:6px; font-size:9px; padding: 4px 10px;">${client.loyalty}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function renderProducts() {
    const grid = document.getElementById("dbProductsGrid");
    if (!grid) return;

    grid.innerHTML = "";
    
    // Apply category filter if set
    let filteredProducts = state.products;
    if (state.selectedCategory !== "") {
        filteredProducts = state.products.filter(p => p.category === state.selectedCategory);
    }

    filteredProducts.forEach(prod => {
        const card = document.createElement("div");
        card.className = "details-card";
        card.style.flexDirection = "column";
        card.style.alignItems = "stretch";
        card.style.padding = "0";
        card.style.overflow = "hidden";
        
        card.innerHTML = `
            <div style="height:120px; overflow:hidden; position:relative; background:#f3f4f6;">
                <img src="${prod.image}" alt="${prod.name}" style="width:100%; height:100%; object-fit:cover;">
                <span class="badge badge-light" style="position:absolute; top:8px; right:8px; font-size:9px; background:rgba(255,255,255,0.9);">${prod.category}</span>
            </div>
            <div style="padding:16px;">
                <h4 style="font-weight:800; font-size:14px; margin-bottom:4px;">${prod.name}</h4>
                <p style="font-size:13px; color:var(--rappi-black); font-weight:700; margin-bottom:8px;">S/ ${prod.price.toFixed(2)}</p>
                <div style="display:flex; justify-content:space-between; align-items:center; border-top: 1px solid var(--border-light); padding-top:10px;">
                    <span style="font-size:11px; color:${prod.available ? '#10B981' : 'var(--rappi-red)'}; font-weight:800;">
                        ${prod.available ? 'Disponible' : 'Agotado'}
                    </span>
                    <div style="display:flex; gap:6px;">
                        <button class="action-btn-trigger" style="padding:4px 8px; font-size:10px; background:var(--rappi-black);" onclick="toggleProductAvailability('${prod.name}')">
                            Alternar
                        </button>
                        <button class="action-btn-trigger" style="padding:4px 8px; font-size:10px;" ${prod.available ? '' : 'disabled'} onclick="addToCart('${prod.name}')">
                            Añadir
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

function renderDrivers() {
    const grid = document.getElementById("dbRepartidoresGrid");
    if (!grid) return;

    grid.innerHTML = "";
    state.drivers.forEach(drv => {
        let statusColor = "var(--text-secondary)";
        if (drv.status === "Disponible") statusColor = "#10B981";
        if (drv.status === "Entregando") statusColor = "var(--rappi-red)";

        const card = document.createElement("div");
        card.className = "details-card";
        card.innerHTML = `
            <img src="${drv.image}" alt="${drv.name}" class="details-avatar-img">
            <div class="details-info" style="flex: 1;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                    <h4 style="font-weight: 800;">${drv.name}</h4>
                    <span style="font-size:11px; font-weight:800; color:${statusColor}">${drv.status}</span>
                </div>
                <p>Vehículo: ${drv.vehicle}</p>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px; font-size:11px;">
                    <span>Entregas: <strong>${drv.ordersDelivered}</strong></span>
                    <span style="color:#d97706; font-weight:700;">🌟 ${drv.rating}</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

function renderPayments() {
    const tbody = document.getElementById("dbPagosTableBody");
    if (!tbody) return;

    tbody.innerHTML = "";
    state.orders.forEach(order => {
        let paymentState = "";
        if (order.state === "entregado") {
            paymentState = `<span style="color:#10B981; font-weight:800;"><i data-lucide="check-circle" style="width:12px; height:12px; display:inline-block; margin-right:4px;"></i>Cobrado</span>`;
        } else if (order.state === "cancelado") {
            paymentState = `<span style="color:var(--rappi-red); font-weight:800;">Reembolsado</span>`;
        } else {
            paymentState = `<span style="color:var(--rappi-yellow); font-weight:800; background:rgba(255,200,10,0.1); padding: 2px 6px; border-radius:10px;">Pendiente</span>`;
        }

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${order.id}</strong></td>
            <td>${order.client}</td>
            <td><span class="badge badge-light" style="text-transform:none; font-size:10px; font-weight:700; color:var(--rappi-black);">${order.payMethod}</span></td>
            <td>${paymentState}</td>
            <td style="font-weight:800;">S/ ${order.total.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
    });

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

function renderReportsData() {
    const productRankBox = document.getElementById("reportProductRanking");
    if (productRankBox) {
        productRankBox.innerHTML = `
            <div class="ranking-item" style="padding: 6px 0; border-bottom:1px solid var(--border-light);">
                <span class="ranking-name">1. Pollo a la Brasa</span>
                <span class="ranking-score">62 pedidos</span>
            </div>
            <div class="ranking-item" style="padding: 6px 0; border-bottom:1px solid var(--border-light);">
                <span class="ranking-name">2. Hamburguesa Doble</span>
                <span class="ranking-score">48 pedidos</span>
            </div>
            <div class="ranking-item" style="padding: 6px 0;">
                <span class="ranking-name">3. Pizza Pepperoni</span>
                <span class="ranking-score">34 pedidos</span>
            </div>
        `;
    }

    const driverRankBox = document.getElementById("reportDriverRanking");
    if (driverRankBox) {
        driverRankBox.innerHTML = `
            <div class="ranking-item" style="padding: 6px 0; border-bottom:1px solid var(--border-light);">
                <span class="ranking-name">🏍️ Luis R.</span>
                <span class="ranking-score">24 entregas</span>
            </div>
            <div class="ranking-item" style="padding: 6px 0; border-bottom:1px solid var(--border-light);">
                <span class="ranking-name">🚲 Diego M.</span>
                <span class="ranking-score">19 entregas</span>
            </div>
            <div class="ranking-item" style="padding: 6px 0;">
                <span class="ranking-name">🏍️ Carlos P.</span>
                <span class="ranking-score">16 entregas</span>
            </div>
        `;
    }
}

// 5. UPDATE KPI COUNTERS IN REAL TIME
function updateMetrics() {
    const activeCount = state.orders.filter(o => o.state !== "entregado" && o.state !== "cancelado").length;
    const activeEl = document.getElementById("kpi-active-orders");
    if (activeEl) activeEl.innerText = activeCount;

    const totalSales = state.orders.filter(o => o.state === "entregado").reduce((acc, curr) => acc + curr.total, 0);
    const salesEl = document.getElementById("kpi-sales");
    if (salesEl) salesEl.innerText = `S/ ${(2300 + totalSales).toFixed(2)}`;

    const availableDrivers = state.drivers.filter(d => d.status === "Disponible").length;
    const driversEl = document.getElementById("kpi-active-drivers");
    if (driversEl) driversEl.innerText = availableDrivers;
}

// 6. WORKFLOW CONTROLLER
function advanceOrderState(orderId, nextState) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;

    order.state = nextState;

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    let logText = "";
    if (nextState === "preparacion") {
        logText = `Pedido <strong>#${orderId}</strong> entró a <strong>Cocina</strong>.`;
        showToast("Pedido en preparación", `Comanda #${orderId} de ${order.client} fue impresa en cocina.`);
    } else if (nextState === "camino") {
        const availDriver = state.drivers.find(d => d.status === "Disponible");
        if (availDriver) {
            order.driver = availDriver.name + " 🌟 " + availDriver.rating;
            availDriver.status = "Entregando";
        } else {
            order.driver = "Luis R. 🌟 4.9";
        }
        logText = `Pedido <strong>#${orderId}</strong> va <strong>En Camino</strong> con ${order.driver.split(' ')[0]}.`;
        showToast("Pedido despachado", `Motorizado recogió el pedido #${orderId}.`);
        
        state.mapProgress = 0;
    } else if (nextState === "entregado") {
        logText = `Pedido <strong>#${orderId}</strong> marcado como <strong>Entregado</strong> (S/ ${order.total.toFixed(2)}).`;
        showToast("Pedido Entregado", `Se confirmó el cobro y entrega de #${orderId}.`);
        
        const drvName = order.driver.split(' ')[0];
        const driverObj = state.drivers.find(d => d.name === drvName);
        if (driverObj) {
            driverObj.status = "Disponible";
            driverObj.ordersDelivered += 1;
        }
        
        state.mapProgress = 1;
    }

    state.timeline.unshift({ time: timeStr, text: logText });

    renderDashboardTable();
    renderFullOrdersTable();
    renderTimeline();
    renderDrivers();
    renderPayments();
    updateMetrics();
}

function toggleProductAvailability(prodName) {
    const prod = state.products.find(p => p.name === prodName);
    if (prod) {
        prod.available = !prod.available;
        renderProducts();
        showToast("Menú de Ventas", `${prodName} ahora está ${prod.available ? 'disponible' : 'inactivo'}.`);
    }
}

// 7. INTERACTIVE SHOPPING CART MOCKUP
function addToCart(prodName) {
    state.cartCount++;
    const countBadge = document.getElementById("cartCount");
    if (countBadge) {
        countBadge.innerText = state.cartCount;
        countBadge.style.transform = "scale(1.2)";
        setTimeout(() => {
            countBadge.style.transform = "scale(1)";
        }, 200);
    }
    showToast("Añadido al Carrito", `${prodName} se agregó a tu pedido de prueba.`);
}

// 8. CATEGORY BUTTON FILTERING
function filterMenuByCategory(category) {
    state.selectedCategory = category;
    renderProducts();
    
    switchDashboardTab("productos");
    
    const items = document.querySelectorAll(".category-item");
    items.forEach(item => {
        const text = item.querySelector("span").innerText.toLowerCase();
        if (category === "" && text.includes("todo")) {
            item.style.opacity = "1";
        } else if (category !== "" && text.includes(category.toLowerCase())) {
            item.style.opacity = "1";
        } else {
            item.style.opacity = "0.7";
        }
    });
}

// 9. EVENT SIMULATOR
function triggerSimulatorEvent(isAuto = false) {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const events = [
        () => {
            const randId = `PED-${Math.floor(Math.random() * 900) + 1080}`;
            const clientsMock = ["Esteban Rojas", "Katy Marín", "Mariano Paz", "Luciana Cárdenas"];
            const dirsMock = ["Jr. Cantuarias 240", "Av. Benavides 1802", "Calle Berlin 110", "Av. Diagonal 802"];
            const productsMock = [
                { name: "Pollo a la brasa", price: 42.00 },
                { name: "Hamburguesa Doble", price: 18.50 },
                { name: "Pizza Pepperoni", price: 28.00 }
            ];

            const client = clientsMock[Math.floor(Math.random() * clientsMock.length)];
            const dir = dirsMock[Math.floor(Math.random() * dirsMock.length)];
            const prod = productsMock[Math.floor(Math.random() * productsMock.length)];
            
            const newOrder = {
                id: randId,
                client: client,
                dir: dir,
                state: "pendiente",
                driver: "—",
                total: prod.price,
                payMethod: Math.random() > 0.5 ? "Yape" : "Efectivo",
                time: timeStr
            };

            state.orders.unshift(newOrder);
            state.timeline.unshift({ time: timeStr, text: `Nueva comanda recibida: <strong>#${randId}</strong> por ${client} (S/ ${prod.price.toFixed(2)})` });
            
            showToast("Nueva Comanda Recibida", `${client} ordenó un ${prod.name} de S/ ${prod.price.toFixed(2)}.`);
        },
        () => {
            const inactiveDriver = state.drivers.find(d => d.status === "Inactivo");
            if (inactiveDriver) {
                inactiveDriver.status = "Disponible";
                state.timeline.unshift({ time: timeStr, text: `Repartidor <strong>${inactiveDriver.name}</strong> ingresó al área de cobertura.` });
                showToast("Socio Repartidor", `${inactiveDriver.name} está conectado y listo para recibir asignaciones.`);
            } else {
                state.timeline.unshift({ time: timeStr, text: "Cocina central: Sincronización de base de datos finalizada." });
            }
        },
        () => {
            state.timeline.unshift({ time: timeStr, text: "Control de caja: <strong>Sincronización cloud efectuada</strong>." });
            showToast("Sincronización Cloud", "Auditoría de facturas del portal sincronizada.");
        }
    ];

    const selectedSim = events[Math.floor(Math.random() * events.length)];
    selectedSim();

    renderDashboardTable();
    renderFullOrdersTable();
    renderTimeline();
    renderDrivers();
    renderPayments();
    updateMetrics();
}

function simulateNewOrderIncoming() {
    triggerSimulatorEvent();
}

// 10. TOAST LOGIC
function showToast(title, desc) {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
        <div class="toast-icon">
            <i data-lucide="bell" style="width: 14px; height: 14px;"></i>
        </div>
        <div class="toast-content" style="flex: 1;">
            <div class="toast-title">${title}</div>
            <div class="toast-desc">${desc}</div>
        </div>
    `;
    container.appendChild(toast);

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    setTimeout(() => {
        toast.classList.add("show");
    }, 100);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3500);
}

// 11. SEARCH TRIGGER
function handleDbSearch() {
    const input = document.getElementById("dbSearchInput");
    if (!input) return;

    const filterVal = input.value.toLowerCase().trim();
    
    const dbTbody = document.getElementById("dbDashboardTableBody");
    if (dbTbody) {
        dbTbody.innerHTML = "";
        const filtered = state.orders.filter(order => 
            order.id.toLowerCase().includes(filterVal) ||
            order.client.toLowerCase().includes(filterVal) ||
            order.dir.toLowerCase().includes(filterVal)
        );
        filtered.slice(0, 4).forEach(order => {
            dbTbody.appendChild(createOrderRow(order));
        });
    }

    const fullTbody = document.getElementById("dbFullTableBody");
    if (fullTbody) {
        fullTbody.innerHTML = "";
        const filtered = state.orders.filter(order => 
            order.id.toLowerCase().includes(filterVal) ||
            order.client.toLowerCase().includes(filterVal) ||
            order.dir.toLowerCase().includes(filterVal)
        );
        filtered.forEach(order => {
            fullTbody.appendChild(createOrderRow(order));
        });
    }

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
}

// 12. ANIMATE STEPPER (SLIDING BIKE & NEON GLOW TRAIL)
function animateStepper(stepNum) {
    const items = document.querySelectorAll(".step-item");
    const bar = document.getElementById("stepperBar");
    const glowBar = document.getElementById("stepperGlowBar");
    const bikeTracker = document.getElementById("bikeTracker");
    
    const percentages = [0, 16.66, 33.33, 50, 66.66, 83.33, 100];
    const targetPercent = percentages[stepNum - 1];

    if (bar) {
        bar.style.width = `${targetPercent}%`;
    }
    
    if (glowBar) {
        glowBar.style.width = `${targetPercent}%`;
    }

    if (bikeTracker) {
        let adjustOffset = targetPercent;
        if (stepNum === 1) adjustOffset = 1;
        if (stepNum === 7) adjustOffset = 98;
        
        bikeTracker.style.left = `calc(${adjustOffset}% - 19px)`;
    }

    items.forEach((item, idx) => {
        item.classList.remove("completed", "active");

        if (idx < stepNum - 1) {
            item.classList.add("completed");
        } else if (idx === stepNum - 1) {
            item.classList.add("active");
        }
    });
}

// 13. PROMO CAROUSEL SLIDER ENGINE
function rotateCarousel() {
    state.carouselIndex = (state.carouselIndex + 1) % 3;
    gotoSlide(state.carouselIndex);
}

function gotoSlide(slideIdx) {
    state.carouselIndex = slideIdx;
    
    const track = document.getElementById("carouselTrack");
    const dots = document.querySelectorAll(".carousel-dot");
    
    if (track) {
        track.style.transform = `translateX(-${slideIdx * 100}%)`;
    }

    dots.forEach((dot, idx) => {
        if (idx === slideIdx) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });
}

// 14. INTERACTIVE SVG MAP ROUTE COURIER TRACKER
function animateMapTracker() {
    const courierDot = document.getElementById("mapCourierDot");
    if (!courierDot) return;

    const hasActiveDespatch = state.orders.some(o => o.state === "camino");

    if (hasActiveDespatch) {
        state.mapProgress += 0.015;
        if (state.mapProgress > 1) {
            state.mapProgress = 0;
        }

        let cx = 10;
        let cy = 10;
        const progress = state.mapProgress;

        if (progress < 0.33) {
            const segT = progress / 0.33;
            cx = 10 + (50 - 10) * segT;
            cy = 10;
        } else if (progress >= 0.33 && progress < 0.66) {
            const segT = (progress - 0.33) / 0.33;
            cx = 50;
            cy = 10 + (50 - 10) * segT;
        } else {
            const segT = (progress - 0.66) / 0.34;
            cx = 50 + (90 - 50) * segT;
            cy = 50;
        }

        courierDot.setAttribute("cx", cx.toFixed(1));
        courierDot.setAttribute("cy", cy.toFixed(1));
        courierDot.setAttribute("fill", "var(--rappi-red)");
    } else {
        courierDot.setAttribute("cx", "10");
        courierDot.setAttribute("cy", "10");
        courierDot.setAttribute("fill", "#7E7E8A");
    }
}

// Donut report state highlight
function highlightDonutState(stateType) {
    const centerVal = document.getElementById("donutCenterVal");
    if (!centerVal) return;

    if (stateType === 'entregado') {
        centerVal.innerText = "98";
        showToast("Filtro de Reporte", "Mostrando el consolidado de pedidos entregados (60%).");
    } else if (stateType === 'preparacion') {
        centerVal.innerText = "41";
        showToast("Filtro de Reporte", "Mostrando el consolidado de pedidos en cocina (25%).");
    } else if (stateType === 'pendiente') {
        centerVal.innerText = "25";
        showToast("Filtro de Reporte", "Mostrando el consolidado de pedidos pendientes (15%).");
    }
}

// Access Modal Trigger
function triggerAccessModal() {
    alert("¡Muchas gracias por tu interés! Formulario de demostración y contacto enviado satisfactoriamente.");
}
