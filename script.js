/**
 * ==========================================================================
 * AURA LUXURY ATELIER SYSTEM CONTROLLER CODES ENGINE
 * ==========================================================================
 */

// 1. EMBEDDED PRODUCT MASTER DATA SET
const FLAGGING_CATALOG_DATA = [
    { id: "p1", name: "The Obsidian Modular Sectional", category: "sofas", price: 245000, rating: 5, img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=80", desc: "Premium architectural configuration utilizing down-filled custom velvet framing channels and solid matte carbon base stabilizers." },
    { id: "p2", name: "Artisanal Alabaster Lounge Chair", category: "chairs", price: 89000, rating: 5, img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=500&q=80", desc: "Formulated single-piece curved wood alignment wrapped tightly in hand-combed organic wool boucle material sets." },
    { id: "p3", name: "Calacatta Monolithic Coffee Table", category: "tables", price: 175000, rating: 4, img: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=500&q=80", desc: "Honed absolute solid Italian stone slab work featuring concealed flush-ground brass balance leveling structures." },
    { id: "p4", name: "Serrated Brass Linear Pendant", category: "lighting", price: 62000, rating: 5, img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=80", desc: "Solid machined raw brass array elements containing custom dimmable 2700K crisp architectural lighting microchips." },
    { id: "p5", name: "Monolith Smoked Oak Credenza", category: "storage", price: 198000, rating: 5, img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=500&q=80", desc: "Sleek low-profile storage layout showcasing grain-matched continuous dark oak veneer selections." },
    { id: "p6", name: "Travertine Sculptural Pedestal", category: "decor", price: 41000, rating: 4, img: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=500&q=80", desc: "Geometric solid stone structural pillar item left unfilled to spotlight historic natural mineral compositions." }
];

// 2. CORE SYSTEM STATE INSTANCES
let LOCAL_BASKET_STATE = JSON.parse(localStorage.getItem('AURA_COMMISSIONS_STATE')) || [];
let WISHLIST_STATE = JSON.parse(localStorage.getItem('AURA_WISHLIST_STATE')) || [];
let ACTIVE_COUPON_REDUCTION = 0;
let SYSTEM_ACTIVE_THEME = localStorage.getItem('AURA_THEME') || 'dark';

// 3. INITIALIZATION BOOTSTRAPPER LOADING EVENT DETECTOR
document.addEventListener("DOMContentLoaded", () => {
    initializeThemeState();
    initializeCustomMouseHardware();
    initializeTypingAnimationMatrix();
    setupIntersectionObservers();
    initializeBeforeAfterSliderEngine();
    renderProductCatalog(FLAGGING_CATALOG_DATA);
    synchronizeCartStateUI();
    initializeTestimonialCarouselEngine();
    initializeAccordionTriggers();
    setupScrollHeaderAdjustment();
});

// Hide loader screen post deployment window frame completion
window.addEventListener("load", () => {
    const loaderScreen = document.getElementById("loading-screen");
    if(loaderScreen) {
        loaderScreen.style.opacity = "0";
        setTimeout(() => loaderScreen.style.visibility = "hidden", 800);
    }
});

// 4. PERSISTENT THEME MANAGEMENT ENGINES
function initializeThemeState() {
    document.documentElement.setAttribute('data-theme', SYSTEM_ACTIVE_THEME);
    updateThemeToggleIcon();
    
    document.getElementById('theme-toggle').addEventListener('click', () => {
        SYSTEM_ACTIVE_THEME = (SYSTEM_ACTIVE_THEME === 'dark') ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', SYSTEM_ACTIVE_THEME);
        localStorage.setItem('AURA_THEME', SYSTEM_ACTIVE_THEME);
        updateThemeToggleIcon();
    });
}

function updateThemeToggleIcon() {
    const icon = document.querySelector('#theme-toggle i');
    if(icon) {
        icon.className = (SYSTEM_ACTIVE_THEME === 'dark') ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// 5. HIGH-FIDELITY CUSTOM CURSOR ENGINE CONTROLLERS
function initializeCustomMouseHardware() {
    const dot = document.querySelector(".custom-cursor-dot");
    const outline = document.querySelector(".custom-cursor-outline");
    
    if(!dot || !outline) return;

    window.addEventListener("mousemove", (e) => {
        dot.style.top = `${e.clientY}px`;
        dot.style.left = `${e.clientX}px`;
        
        outline.animate({
            top: `${e.clientY}px`,
            left: `${e.clientX}px`
        }, { duration: 240, fill: "forwards" });
    });

    // Cursor scale transformations on active UI items
    document.querySelectorAll("a, button, .project-inner-card, .product-item-card").forEach(el => {
        el.addEventListener("mouseenter", () => outline.style.transform = "translate(-50%, -50%) scale(1.5)");
        el.addEventListener("mouseleave", () => outline.style.transform = "translate(-50%, -50%) scale(1)");
    });
}

// 6. HERO AUTOMATED TEXT EDITORIAL TYPING ENGINE
function initializeTypingAnimationMatrix() {
    const targets = ["For Curated Estates.", "With Spatial Integrity.", "Through Master Craftsmanship."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const element = document.querySelector(".typing-text-target");
    
    if(!element) return;

    function processTypingLoop() {
        const currentWord = targets[wordIndex];
        if (isDeleting) {
            element.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            element.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let pacingSpeed = isDeleting ? 40 : 90;

        if (!isDeleting && charIndex === currentWord.length) {
            pacingSpeed = 2000; // Standstill at word completion
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % targets.length;
            pacingSpeed = 400;
        }

        setTimeout(processTypingLoop, pacingSpeed);
    }
    processTypingLoop();
}

// 7. INTERSECTION OBSERVERS FOR SCROLL SCENE RENDERING & METRICS ACCELERATION
function setupIntersectionObservers() {
    const standardOptions = { threshold: 0.15, rootMargin: "0px 0px -40px 0px" };
    
    const elementFadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add("animated-state");
                elementFadeObserver.unobserve(entry.target);
            }
        });
    }, standardOptions);

    document.querySelectorAll(".animate-on-scroll").forEach(el => elementFadeObserver.observe(el));

    // Automated Counter Engine Mechanics
    const metricCounterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                triggerMetricCounterAnimation(entry.target);
                metricCounterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll(".counter").forEach(counter => metricCounterObserver.observe(counter));
}

function triggerMetricCounterAnimation(element) {
    const goalValue = parseInt(element.getAttribute("data-target"), 10);
    let initializationValue = 0;
    const durationScaling = Math.min(2000, Math.max(1000, goalValue * 2));
    const stepInterval = durationScaling / goalValue;

    const countingOperation = setInterval(() => {
        initializationValue++;
        element.textContent = initializationValue + (goalValue === 500 || goalValue === 1200 || goalValue === 50 ? "+" : "");
        if(initializationValue >= goalValue) clearInterval(countingOperation);
    }, stepInterval);
}

// 8. INTERACTIVE DRAGGABLE BEFORE & AFTER SLIDER ENGINE
function initializeBeforeAfterSliderEngine() {
    const sliderContainer = document.getElementById("beforeAfterSlider");
    if(!sliderContainer) return;

    const afterLayerImage = sliderContainer.querySelector(".after-layer");
    const dragHandleElement = sliderContainer.querySelector(".slider-handle");

    function executeCropCalculations(clientXPosition) {
        const elementBoundingBox = sliderContainer.getBoundingClientRect();
        const absoluteXCoordinate = clientXPosition - elementBoundingBox.left;
        let conversionPercentage = (absoluteXCoordinate / elementBoundingBox.width) * 100;
        
        if(conversionPercentage < 0) conversionPercentage = 0;
        if(conversionPercentage > 100) conversionPercentage = 100;

        afterLayerImage.style.width = `${conversionPercentage}%`;
        dragHandleElement.style.left = `${conversionPercentage}%`;
    }

    sliderContainer.addEventListener("mousemove", (e) => executeCropCalculations(e.clientX));
    sliderContainer.addEventListener("touchmove", (e) => {
        if(e.touches.length > 0) executeCropCalculations(e.touches[0].clientX);
    });
}

// 9. MODERN FILTERING CORE WORKPLACE FOR PORTFOLIO
document.querySelectorAll(".project-filter-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        document.querySelectorAll(".project-filter-btn").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");

        const structuralFilterTarget = e.target.getAttribute("data-filter");
        document.querySelectorAll(".project-card-wrapper").forEach(card => {
            if(structuralFilterTarget === "all" || card.getAttribute("data-category") === structuralFilterTarget) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// 10. PRODUCT RE-RENDERING ENGINE, SEARCH MATRIX AND SORT STRATEGIES
function renderProductCatalog(productArray) {
    const targetedGrid = document.getElementById("catalogDisplayGrid");
    if(!targetedGrid) return;

    if(productArray.length === 0) {
        targetedGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">No luxury items match your criteria.</div>`;
        return;
    }

    targetedGrid.innerHTML = productArray.map(item => {
        const isWish = WISHLIST_STATE.includes(item.id) ? "active-wish" : "";
        return `
            <div class="product-item-card">
                <button class="prod-wish-icon-btn ${isWish}" onclick="toggleWishlistSystemInstance('${item.id}', this)" aria-label="Add to Wishlist">
                    <i class="fas fa-heart"></i>
                </button>
                <div class="prod-img-box">
                    <img src="${item.img}" alt="${item.name}" loading="lazy">
                    <div class="prod-actions-overlay">
                        <button class="prod-overlay-action-btn" onclick="triggerProductQuickView('${item.id}')">Quick Matrix View</button>
                        <button class="prod-overlay-action-btn" onclick="executeCartInsertion('${item.id}')">Acquire Item</button>
                    </div>
                </div>
                <div class="prod-info-block">
                    <h4>${item.name}</h4>
                    <div class="prod-rating-row">${'<i class="fas fa-star"></i>'.repeat(item.rating)}</div>
                    <div class="prod-price-tag">₹${item.price.toLocaleString('en-IN')}</div>
                </div>
            </div>
        `;
    }).join('');
}

// Combined Search, Category Filter, and Sorting Pipeline
function runCombinedShopPipeline() {
    const activeSearchQuery = document.getElementById("productSearchInput")?.value.toLowerCase() || "";
    const activeCategoryButton = document.querySelector(".shop-cat-btn.active");
    const activeCategory = activeCategoryButton ? activeCategoryButton.getAttribute("data-shop-cat") : "all";
    const activeSortDirection = document.getElementById("shopSortSelect")?.value || "popular";

    // 1. Filter phase
    let continuousBuffer = FLAGGING_CATALOG_DATA.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(activeSearchQuery) || product.desc.toLowerCase().includes(activeSearchQuery);
        const matchesCategory = (activeCategory === "all" || product.category === activeCategory);
        return matchesSearch && matchesCategory;
    });

    // 2. Sort phase
    if (activeSortDirection === "low-high") {
        continuousBuffer.sort((a, b) => a.price - b.price);
    } else if (activeSortDirection === "high-low") {
        continuousBuffer.sort((a, b) => b.price - a.price);
    }

    renderProductCatalog(continuousBuffer);
}

// Attach listeners to controls
document.getElementById("productSearchInput")?.addEventListener("input", runCombinedShopPipeline);
document.getElementById("shopSortSelect")?.addEventListener("change", runCombinedShopPipeline);

document.querySelectorAll(".shop-cat-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        document.querySelectorAll(".shop-cat-btn").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        runCombinedShopPipeline();
    });
});

// 11. WISHLIST MANAGEMENT ENGINE
function toggleWishlistSystemInstance(productId, buttonElement) {
    if(WISHLIST_STATE.includes(productId)) {
        WISHLIST_STATE = WISHLIST_STATE.filter(id => id !== productId);
        buttonElement.classList.remove("active-wish");
    } else {
        WISHLIST_STATE.push(productId);
        buttonElement.classList.add("active-wish");
    }
    localStorage.setItem('AURA_WISHLIST_STATE', JSON.stringify(WISHLIST_STATE));
}

// 12. COMPLEX COMMISSIONS / SHOPPING CART SYSTEM ARCHITECTURE
function executeCartInsertion(productId) {
    const existingEntry = LOCAL_BASKET_STATE.find(entry => entry.id === productId);
    if(existingEntry) {
        existingEntry.qty++;
    } else {
        LOCAL_BASKET_STATE.push({ id: productId, qty: 1 });
    }
    synchronizeCartStateUI();
    openCartDrawerPanel();
}

function alterCartItemQuantity(productId, alterationAmount) {
    const relevantItem = LOCAL_BASKET_STATE.find(entry => entry.id === productId);
    if(!relevantItem) return;

    relevantItem.qty += alterationAmount;
    if(relevantItem.qty <= 0) {
        LOCAL_BASKET_STATE = LOCAL_BASKET_STATE.filter(entry => entry.id !== productId);
    }
    synchronizeCartStateUI();
}

function isolateItemExtraction(productId) {
    LOCAL_BASKET_STATE = LOCAL_BASKET_STATE.filter(entry => entry.id !== productId);
    synchronizeCartStateUI();
}

function calculateCartAggregates() {
    let aggregateUnits = 0;
    let baselineCostVal = 0;
    
    LOCAL_BASKET_STATE.forEach(entry => {
        const itemSpecification = FLAGGING_CATALOG_DATA.find(p => p.id === entry.id);
        if(itemSpecification) {
            aggregateUnits += entry.qty;
            baselineCostVal += (itemSpecification.price * entry.qty);
        }
    });

    return { totalItems: aggregateUnits, subtotalCost: baselineCostVal };
}

function synchronizeCartStateUI() {
    localStorage.setItem('AURA_COMMISSIONS_STATE', JSON.stringify(LOCAL_BASKET_STATE));
    const statsData = calculateCartAggregates();

    // Sync badges everywhere
    document.getElementById("cartBadgeCount").textContent = statsData.totalItems;

    // Render continuous context inside drawer drawer panel targets
    const targetDrawerList = document.getElementById("drawerCartItemsTarget");
    if(targetDrawerList) {
        if(LOCAL_BASKET_STATE.length === 0) {
            targetDrawerList.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding-top: 40px;">Your architectural item cart is empty.</p>`;
        } else {
            targetDrawerList.innerHTML = LOCAL_BASKET_STATE.map(entry => {
                const item = FLAGGING_CATALOG_DATA.find(p => p.id === entry.id);
                return `
                    <div class="cart-item-row-module">
                        <img src="${item.img}" alt="${item.name}">
                        <div class="cart-item-meta">
                            <h5>${item.name}</h5>
                            <p>₹${item.price.toLocaleString('en-IN')}</p>
                        </div>
                        <div class="cart-item-qty-controls">
                            <button onclick="alterCartItemQuantity('${item.id}', -1)">-</button>
                            <span>${entry.qty}</span>
                            <button onclick="alterCartItemQuantity('${item.id}', 1)">+</button>
                        </div>
                        <button class="cart-item-remove-btn" onclick="isolateItemExtraction('${item.id}')"><i class="fas fa-trash-alt"></i></button>
                    </div>
                `;
            }).join('');
        }
    }

    document.getElementById("drawerSubtotalPriceTarget").textContent = `₹${statsData.subtotalCost.toLocaleString('en-IN')}`;
    
    // Auto sync active calculations on checkout page layout context as well
    synchronizeCheckoutLedgerDOM(statsData.subtotalCost);
}

// Drawer Visibility Toggle Handlers
const shoppingCartDrawer = document.getElementById("shoppingCartDrawer");
document.getElementById("cartToggleBtn")?.addEventListener("click", openCartDrawerPanel);
document.getElementById("cartDrawerCloseBtn")?.addEventListener("click", closeCartDrawerPanel);

function openCartDrawerPanel() { shoppingCartDrawer?.classList.remove("id-cart-hidden"); }
function closeCartDrawerPanel() { shoppingCartDrawer?.classList.add("id-cart-hidden"); }

// 13. QUICK VIEW WINDOW CONTROLLER MODALS
function triggerProductQuickView(productId) {
    const rawTargetItem = FLAGGING_CATALOG_DATA.find(p => p.id === productId);
    const dynamicTargetBox = document.getElementById("modalDynamicTargetContent");
    const modalFrame = document.getElementById("productQuickViewModal");

    if(!rawTargetItem || !dynamicTargetBox || !modalFrame) return;

    dynamicTargetBox.innerHTML = `
        <div class="quickview-split-grid">
            <div class="quickview-img-box"><img src="${rawTargetItem.img}" alt="${rawTargetItem.name}"></div>
            <div class="quickview-data-box">
                <h3>${rawTargetItem.name}</h3>
                <div class="modal-price">₹${rawTargetItem.price.toLocaleString('en-IN')}</div>
                <p>${rawTargetItem.desc}</p>
                <button class="btn btn-primary" onclick="executeCartInsertion('${rawTargetItem.id}'); closeProductModal();">Authorize Asset Acquisition</button>
            </div>
        </div>
    `;
    modalFrame.classList.remove("id-modal-hidden");
}

function closeProductModal() {
    document.getElementById("productQuickViewModal")?.classList.add("id-modal-hidden");
}

// 14. GENERAL PORTFOLIO DETAIL POPUP MODALS
function openProjectModal(title, cat, location, imgUrl, description) {
    const modal = document.getElementById("projectDetailsModal");
    if(!modal) return;

    document.getElementById("projectModalImg").src = imgUrl;
    document.getElementById("projectModalCat").textContent = cat;
    document.getElementById("projectModalTitle").textContent = title;
    document.getElementById("projectModalLoc").innerHTML = `<i class="fas fa-map-marker-alt"></i> ${location}`;
    document.getElementById("projectModalDesc").textContent = description;

    modal.classList.remove("id-modal-hidden");
}

function closeProjectModal() {
    document.getElementById("projectDetailsModal")?.classList.add("id-modal-hidden");
}

// Close modals when clicking backdrop overlay blocks
window.addEventListener("click", (e) => {
    const productModal = document.getElementById("productQuickViewModal");
    const projectModal = document.getElementById("projectDetailsModal");
    if(e.target === productModal) closeProductModal();
    if(e.target === projectModal) closeProjectModal();
});

// 15. SECURE CHECKOUT PAGE INTEGRATION INTERACTION CONTROLS
function navigateToCheckoutSection() {
    closeCartDrawerPanel();
    const targetCheckoutPanel = document.getElementById("checkoutSectionWrapper");
    if(!targetCheckoutPanel) return;

    targetCheckoutPanel.classList.remove("hidden-element");
    window.scrollTo({ top: targetCheckoutPanel.offsetTop - 100, behavior: "smooth" });
}

function synchronizeCheckoutLedgerDOM(subtotalSum) {
    if(!document.getElementById("checkoutSectionWrapper")) return;

    const ledgerBasketList = document.getElementById("checkoutSummaryItemsTarget");
    if(ledgerBasketList) {
        ledgerBasketList.innerHTML = LOCAL_BASKET_STATE.map(entry => {
            const productSpec = FLAGGING_CATALOG_DATA.find(p => p.id === entry.id);
            return `
                <div style="display:flex; justify-content:space-between; margin-bottom:15px; font-size:0.85rem;">
                    <span>${productSpec.name} <strong>(x${entry.qty})</strong></span>
                    <span>₹${(productSpec.price * entry.qty).toLocaleString('en-IN')}</span>
                </div>
            `;
        }).join('');
    }

    const standardShippingRiskCost = subtotalSum > 0 ? 15000 : 0; // Fixed luxury freight rate metrics
    const overallDeductionValues = subtotalSum * ACTIVE_COUPON_REDUCTION;
    const terminalBalanceResult = (subtotalSum + standardShippingRiskCost) - overallDeductionValues;

    document.getElementById("checkoutSubtotalPrice").textContent = `₹${subtotalSum.toLocaleString('en-IN')}`;
    document.getElementById("checkoutShippingPrice").textContent = `₹${standardShippingRiskCost.toLocaleString('en-IN')}`;
    document.getElementById("checkoutDiscountPrice").textContent = `-₹${overallDeductionValues.toLocaleString('en-IN')}`;
    document.getElementById("checkoutGrandTotalPrice").textContent = `₹${terminalBalanceResult.toLocaleString('en-IN')}`;
}

function applyDiscountCouponCode() {
    const rawVal = document.getElementById("couponCodeInputField").value.trim().toUpperCase();
    if(rawVal === "PROUDOWNER10") {
        ACTIVE_COUPON_REDUCTION = 0.10;
        alert("Authenticity Verified: 10% Studio Reduction Applied Successfully.");
    } else {
        alert("Invalid Escrow Security Clearance Voucher Code.");
        ACTIVE_COUPON_REDUCTION = 0;
    }
    const currentSums = calculateCartAggregates();
    synchronizeCheckoutLedgerDOM(currentSums.subtotalCost);
}

function handleOrderSubmission(event) {
    event.preventDefault();
    alert("Bespoke Order Authenticated! Your personal studio coordinator will establish secure encryption communication profiles within 24 hours.");
    LOCAL_BASKET_STATE = [];
    synchronizeCartStateUI();
    document.getElementById("billingDataForm").reset();
    document.getElementById("checkoutSectionWrapper").classList.add("hidden-element");
}

// 16. AUTO-SLIDING ACCELERATED CAROUSEL FOR EVALUATIONS
function initializeTestimonialCarouselEngine() {
    const runningTrack = document.getElementById("testimonialTrack");
    const containerSlides = document.querySelectorAll(".testimonial-slide");
    const dynamicDotGroup = document.getElementById("carouselDotNav");

    if(!runningTrack || containerSlides.length === 0) return;

    let targetedSlidePointer = 0;
    const internalSlideLimit = containerSlides.length;

    // Build functional navigation dots dynamically
    dynamicDotGroup.innerHTML = Array.from({length: internalSlideLimit}).map((_, i) => 
        `<button class="carousel-dot ${i === 0 ? 'active-dot' : ''}" onclick="shiftTestimonialSlide(${i})" aria-label="Go to slide ${i+1}"></button>`
    ).join('');

    window.shiftTestimonialSlide = function(targetPointer) {
        targetedSlidePointer = targetPointer;
        runningTrack.style.transform = `translateX(-${targetedSlidePointer * 100}%)`;
        document.querySelectorAll(".carousel-dot").forEach((dot, index) => {
            dot.classList.toggle("active-dot", index === targetedSlidePointer);
        });
    };

    // Auto transformation cycle interval setup
    setInterval(() => {
        let subsequentPointer = (targetedSlidePointer + 1) % internalSlideLimit;
        shiftTestimonialSlide(subsequentPointer);
    }, 7000);
}

// 17. INTERACTIVE ACCORDION MECHANISMS
function initializeAccordionTriggers() {
    document.querySelectorAll(".accordion-trigger").forEach(trigger => {
        trigger.addEventListener("click", () => {
            const contextContainerPanel = trigger.nextElementSibling;
            const stateTrackerValue = trigger.getAttribute("aria-expanded") === "true";

            // Minimize current sibling instances to retain clean visualization footprint
            document.querySelectorAll(".accordion-trigger").forEach(innerTrigger => {
                innerTrigger.setAttribute("aria-expanded", "false");
                innerTrigger.nextElementSibling.style.maxHeight = null;
            });

            if(!stateTrackerValue) {
                trigger.setAttribute("aria-expanded", "true");
                contextContainerPanel.style.maxHeight = contextContainerPanel.scrollHeight + "px";
            }
        });
    });
}

// 18. SCROLL DETECTION HEADER RULES & BACK TO TOP VISIBILITY CONTROLS
function setupScrollHeaderAdjustment() {
    const mainHeaderElement = document.getElementById("main-header");
    const backToTopBtn = document.getElementById("backToTopBtn");
    const structuralParallaxBackground = document.querySelector(".hero-bg-parallax");

    window.addEventListener("scroll", () => {
        const absoluteVerticalOffset = window.scrollY;

        // Header configuration changes
        if(absoluteVerticalOffset > 50) {
            mainHeaderElement?.classList.add("scrolled");
        } else {
            mainHeaderElement?.classList.remove("scrolled");
        }

        // Back to top structural component trigger limits
        if(absoluteVerticalOffset > 600) {
            backToTopBtn?.classList.add("visible-state");
        } else {
            backToTopBtn?.classList.remove("visible-state");
        }

        // Lightweight Parallax calculations
        if(structuralParallaxBackground && absoluteVerticalOffset <= window.innerHeight) {
            structuralParallaxBackground.style.transform = `translateY(${absoluteVerticalOffset * 0.4}px)`;
        }

        // Navbar Active Section Highlighting
        const navigationLinks = document.querySelectorAll(".nav-link");
        const currentSections = document.querySelectorAll("section[id]");
        
        let targetSectionId = "";
        currentSections.forEach(section => {
            const sectionTop = section.offsetTop - 160;
            if (absoluteVerticalOffset >= sectionTop) {
                targetSectionId = section.getAttribute("id");
            }
        });

        navigationLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${targetSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    backToTopBtn?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// 19. MOBILE DRAWER NAVIGATION ACTION CONTROLLER MECHANICS
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navMenu = document.getElementById("navMenu");

mobileMenuBtn?.addEventListener("click", () => {
    navMenu?.classList.toggle("mobile-active-drawer");
    mobileMenuBtn?.classList.toggle("toggle-active-state");
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navMenu?.classList.remove("mobile-active-drawer");
        mobileMenuBtn?.classList.remove("toggle-active-state");
    });
});

// 20. STUDIO CONTACT DATA TRANSMISSION DISPATCH HANDLER
function handleContactSubmission(event) {
    event.preventDefault();
    alert("Architectural Brief Transmitted Securely. The AURA Global Atelier Management unit will catalog your design requirements immediately.");
    event.target.reset();
}