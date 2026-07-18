function delayTime(callback, time) {
    var timer;
    return function() {
        clearTimeout(timer);
        timer = setTimeout(callback, time);
    };
}

function mobileMenu() {
    var btn = document.querySelector(".mobile-menu-btn");
    var links = document.querySelector(".nav-links");
    var icon = btn ? btn.querySelector("i") : null;

    if (!btn || !links) return;

    btn.onclick = function() {
        links.classList.toggle("active");
        if (links.classList.contains("active")) {
            if (icon) icon.className = "fa-solid fa-times";
            btn.setAttribute("aria-label", "إغلاق القائمة");
        } else {
            if (icon) icon.className = "fa-solid fa-bars";
            btn.setAttribute("aria-label", "فتح القائمة");
        }
    };

    var allLinks = links.querySelectorAll("a");
    for (var i = 0; i < allLinks.length; i++) {
        allLinks[i].onclick = function() {
            links.classList.remove("active");
            if (icon) icon.className = "fa-solid fa-bars";
        };
    }
}

function scrollSections() {
    var sections = document.querySelectorAll("section[id]");
    var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    function checkSection() {
        var currentId = "";

        for (var i = 0; i < sections.length; i++) {
            if (window.scrollY >= sections[i].offsetTop - 100) {
                currentId = sections[i].getAttribute("id");
            }
        }

        for (var j = 0; j < navLinks.length; j++) {
            navLinks[j].classList.remove("active");
            if (navLinks[j].getAttribute("href") === "#" + currentId) {
                navLinks[j].classList.add("active");
            }
        }
    }

    window.addEventListener("scroll", delayTime(checkSection, 50));
    checkSection();
}

function settingsSidebar() {
    var sidebar = document.getElementById("settings-sidebar");
    var toggleBtn = document.getElementById("settings-toggle");
    var closeBtn = document.getElementById("close-settings");
    var resetBtn = document.getElementById("reset-settings");
    var fontButtons = document.querySelectorAll(".font-option");
    var colorsGrid = document.getElementById("theme-colors-grid");

    if (!sidebar || !toggleBtn) return;

    var colorThemes = [
        { name: "Blue Cyan", primary: "#0ea5e9", secondary: "#2563eb", accent: "#38bdf8" },
        { name: "Green Emerald", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
        { name: "Pink Orange", primary: "#f43f5e", secondary: "#f97316", accent: "#fb923c" },
        { name: "Purple Blue", primary: "#6366f1", secondary: "#4f46e5", accent: "#8b5cf6" },
        { name: "Amber Orange", primary: "#f59e0b", secondary: "#d97706", accent: "#fbbf24" },
        { name: "Red Rose", primary: "#ef4444", secondary: "#dc2626", accent: "#f87171" }
    ];

    toggleBtn.onclick = function() {
        sidebar.classList.remove("translate-x-full");
        toggleBtn.style.right = "20rem";
    };

    function closeSidebar() {
        sidebar.classList.add("translate-x-full");
        toggleBtn.style.right = "0";
    }

    if (closeBtn) closeBtn.onclick = closeSidebar;

    document.onclick = function(e) {
        if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target) && !sidebar.classList.contains("translate-x-full")) {
            closeSidebar();
        }
    };

    function changeFont(fontName) {
        document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
        document.body.classList.add("font-" + fontName);

        for (var i = 0; i < fontButtons.length; i++) {
            var btn = fontButtons[i];
            if (btn.getAttribute("data-font") === fontName) {
                btn.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
                btn.classList.remove("border-slate-200", "dark:border-slate-700");
            } else {
                btn.classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
                btn.classList.add("border-slate-200", "dark:border-slate-700");
            }
        }
        localStorage.setItem("selectedFont", fontName);
    }

    for (var i = 0; i < fontButtons.length; i++) {
        (function(btn) {
            btn.onclick = function() {
                changeFont(btn.getAttribute("data-font"));
            };
        })(fontButtons[i]);
    }

    if (colorsGrid) {
        colorsGrid.innerHTML = "";
        for (var k = 0; k < colorThemes.length; k++) {
            (function(theme) {
                var btn = document.createElement("button");
                btn.className = "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";
                btn.style.background = "linear-gradient(135deg, " + theme.primary + ", " + theme.secondary + ")";
                btn.setAttribute("title", theme.name);
                btn.setAttribute("data-primary", theme.primary);
                btn.setAttribute("data-secondary", theme.secondary);

                btn.onclick = function() {
                    applyColors(theme.primary, theme.secondary, theme.accent);
                    var allColorBtns = colorsGrid.querySelectorAll("button");
                    for (var x = 0; x < allColorBtns.length; x++) {
                        allColorBtns[x].classList.remove("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
                    }
                    btn.classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
                    localStorage.setItem("selectedTheme", JSON.stringify(theme));
                };
                colorsGrid.appendChild(btn);
            })(colorThemes[k]);
        }
    }

    if (resetBtn) {
        resetBtn.onclick = function() {
            localStorage.removeItem("selectedTheme");
            localStorage.removeItem("selectedFont");
            changeFont("tajawal");
            applyColors(colorThemes[0].primary, colorThemes[0].secondary, colorThemes[0].accent);
            var firstBtn = colorsGrid ? colorsGrid.querySelector("button") : null;
            if (firstBtn) firstBtn.click();
            closeSidebar();
        };
    }

    var savedFont = localStorage.getItem("selectedFont");
    changeFont(savedFont || "tajawal");
}

function applyColors(primary, secondary, accent) {
    document.documentElement.style.setProperty("--color-primary", primary);
    document.documentElement.style.setProperty("--color-secondary", secondary);
    document.documentElement.style.setProperty("--color-accent", accent);
}

function loadTheme() {
    var savedTheme = localStorage.getItem("selectedTheme");
    if (!savedTheme) return;
    try {
        var theme = JSON.parse(savedTheme);
        applyColors(theme.primary, theme.secondary, theme.accent);

        setTimeout(function() {
            var colorButtons = document.querySelectorAll("#theme-colors-grid button");
            for (var i = 0; i < colorButtons.length; i++) {
                var btn = colorButtons[i];
                if (btn.getAttribute("data-primary") === theme.primary && btn.getAttribute("data-secondary") === theme.secondary) {
                    btn.classList.add("ring-2", "ring-primary", "ring-offset-2", "ring-offset-white", "dark:ring-offset-slate-900");
                }
            }
        }, 100);
    } catch (e) {}
}

function toggleDarkMode() {
    var toggleBtn = document.getElementById("theme-toggle-button");
    var htmlElement = document.documentElement;

    if (!toggleBtn) return;

    var savedTheme = localStorage.getItem("theme") || "dark";
    if (savedTheme === "dark") {
        htmlElement.classList.add("dark");
    } else {
        htmlElement.classList.remove("dark");
    }

    toggleBtn.onclick = function() {
        if (htmlElement.classList.contains("dark")) {
            htmlElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        } else {
            htmlElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        }
    };
}

function filterProjects() {
    var filterButtons = document.querySelectorAll(".portfolio-filter");
    var portfolioItems = document.querySelectorAll(".portfolio-item");

    if (filterButtons.length === 0 || portfolioItems.length === 0) return;

    for (var i = 0; i < filterButtons.length; i++) {
        (function(btn) {
            btn.onclick = function() {
                var category = btn.getAttribute("data-filter");

                for (var j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");
                    filterButtons[j].classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
                }

                btn.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700");
                btn.classList.add("active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50");

                for (var k = 0; k < portfolioItems.length; k++) {
                    portfolioItems[k].style.opacity = "0";
                    portfolioItems[k].style.transform = "scale(0.8)";
                }

                setTimeout(function() {
                    for (var x = 0; x < portfolioItems.length; x++) {
                        var item = portfolioItems[x];
                        var itemCategory = item.getAttribute("data-category");
                        if (category === "all" || itemCategory === category) {
                            item.style.display = "block";
                            setTimeout((function(el) {
                                return function() {
                                    el.style.opacity = "1";
                                    el.style.transform = "scale(1)";
                                };
                            })(item), 50);
                        } else {
                            item.style.display = "none";
                        }
                    }
                }, 300);
            };
        })(filterButtons[i]);
    }

    for (var y = 0; y < portfolioItems.length; y++) {
        portfolioItems[y].style.transition = "opacity 0.3s ease, transform 0.3s ease";
    }
}

function reviewSlider() {
    var carousel = document.getElementById("testimonials-carousel");
    var prevBtn = document.getElementById("prev-testimonial");
    var nextBtn = document.getElementById("next-testimonial");
    var indicators = document.querySelectorAll(".carousel-indicator");
    var cards = document.querySelectorAll(".testimonial-card");

    if (!carousel || !prevBtn || !nextBtn || cards.length === 0) return;

    var currentIndex = 0;
    var totalCards = cards.length;

    function getVisibleCount() {
        if (window.innerWidth < 640) return 1;
        if (window.innerWidth < 1024) return 2;
        return 3;
    }

    var visibleCards = getVisibleCount();
    var maxIndex = totalCards - visibleCards;

    function updateSlider() {
        visibleCards = getVisibleCount();
        maxIndex = totalCards - visibleCards;

        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;

        var moveAmount = currentIndex * (100 / visibleCards);
        carousel.style.transform = "translateX(" + moveAmount + "%)";

        for (var i = 0; i < indicators.length; i++) {
            if (i === currentIndex) {
                indicators[i].classList.add("active", "bg-accent", "scale-125");
                indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
            } else {
                indicators[i].classList.remove("active", "bg-accent", "scale-125");
                indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
            }
        }
    }

    nextBtn.onclick = function() {
        currentIndex = (currentIndex < maxIndex) ? currentIndex + 1 : 0;
        updateSlider();
    };

    prevBtn.onclick = function() {
        currentIndex = (currentIndex > 0) ? currentIndex - 1 : maxIndex;
        updateSlider();
    };

    for (var j = 0; j < indicators.length; j++) {
        (function(idx) {
            indicators[idx].onclick = function() {
                if (idx <= maxIndex) {
                    currentIndex = idx;
                    updateSlider();
                }
            };
        })(j);
    }

    window.addEventListener("resize", delayTime(updateSlider, 150));
    updateSlider();
}

function scrollToTop() {
    var topBtn = document.getElementById("scroll-to-top");
    if (!topBtn) return;

    window.addEventListener("scroll", delayTime(function() {
        if (window.scrollY > 300) {
            topBtn.classList.remove("opacity-0", "invisible");
            topBtn.classList.add("opacity-100", "visible");
        } else {
            topBtn.classList.remove("opacity-100", "visible");
            topBtn.classList.add("opacity-0", "invisible");
        }
    }, 100));

    topBtn.onclick = function() {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
}

function customSelectMenu() {
    var customSelects = document.querySelectorAll(".custom-select");

    customSelects.forEach(function(select) {
        var textSpan = select.querySelector(".selected-text");
        var arrowIcon = select.querySelector(".fa-chevron-down");
        var optionsList = select.nextElementSibling;
        var options = optionsList ? optionsList.querySelectorAll(".custom-option") : [];

        select.onclick = function(event) {
            event.stopPropagation();

            document.querySelectorAll(".custom-options").forEach(function(list) {
                if (list !== optionsList) {
                    list.classList.add("hidden");
                    var icon = list.previousElementSibling.querySelector(".fa-chevron-down");
                    if (icon) icon.style.transform = "rotate(0deg)";
                }
            });

            if (optionsList) {
                optionsList.classList.toggle("hidden");
                var isHidden = optionsList.classList.contains("hidden");
                if (arrowIcon) arrowIcon.style.transform = isHidden ? "rotate(0deg)" : "rotate(180deg)";
            }
        };

        options.forEach(function(opt) {
            opt.onclick = function(event) {
                event.stopPropagation();
                var val = opt.getAttribute("data-value");
                if (textSpan) {
                    textSpan.textContent = val;
                    textSpan.classList.remove("text-slate-400", "text-slate-500", "dark:text-slate-400");
                    textSpan.classList.add("text-slate-800", "dark:text-white");
                }

                options.forEach(function(o) { o.classList.remove("bg-primary/10"); });
                opt.classList.add("bg-primary/10");

                if (optionsList) optionsList.classList.add("hidden");
                if (arrowIcon) arrowIcon.style.transform = "rotate(0deg)";
            };
        });
    });

    document.onclick = function() {
        document.querySelectorAll(".custom-options").forEach(function(list) {
            list.classList.add("hidden");
            var icon = list.previousElementSibling.querySelector(".fa-chevron-down");
            if (icon) icon.style.transform = "rotate(0deg)";
        });
    };
}

function validateContactForm() {
    var form = document.querySelector("#contact form");
    if (!form) return;

    var fields = form.querySelectorAll("input, textarea");
    var keys = ["name", "email", "phone", "message"];

    for (var i = 0; i < fields.length; i++) {
        if (keys[i]) {
            fields[i].id = "contact-" + keys[i];
            var label = fields[i].previousElementSibling;
            if (label && label.tagName === "LABEL") {
                label.setAttribute("for", fields[i].id);
            }
        }
    }

    function showError(element, msg) {
        var errorText = document.createElement("p");
        errorText.className = "error-message text-red-400 text-sm mt-1";
        errorText.textContent = msg;

        if (element.classList.contains("custom-select-wrapper")) {
            element.appendChild(errorText);
        } else {
            element.classList.add("border-red-500");
            element.parentElement.appendChild(errorText);
        }
    }

    function showSuccessPopup() {
        var popup = document.createElement("div");
        popup.className = "fixed inset-0 flex items-center justify-center z-50 bg-slate-950/80 backdrop-blur-sm";
        popup.innerHTML = `
            <div class="bg-slate-800 rounded-2xl p-8 max-w-md mx-4 text-center border border-slate-700 shadow-2xl">
                <div class="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i class="fa-solid fa-check text-4xl text-white"></i>
                </div>
                <h3 class="text-2xl font-bold mb-3">تم إرسال رسالتك بنجاح!</h3>
                <p class="text-slate-400 mb-6">شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.</p>
                <button class="popup-close-btn bg-gradient-to-r from-primary to-secondary px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300">حسناً</button>
            </div>
        `;
        document.body.appendChild(popup);

        popup.querySelector(".popup-close-btn").onclick = function() { popup.remove(); };
        setTimeout(function() { if (popup.parentNode) popup.remove(); }, 5000);
    }

    form.onsubmit = function(event) {
        event.preventDefault();
        var isValid = true;

        var oldErrors = form.querySelectorAll(".error-message");
        for (var a = 0; a < oldErrors.length; a++) oldErrors[a].remove();
        var redBorders = form.querySelectorAll(".border-red-500");
        for (var b = 0; b < redBorders.length; b++) redBorders[b].classList.remove("border-red-500");

        var nameInput = form.querySelector('input[type="text"]');
        var emailInput = form.querySelector('input[type="email"]');
        var phoneInput = form.querySelector('input[type="tel"]');
        var messageInput = form.querySelector("textarea");
        var selectText = form.querySelector('.custom-select[data-name="project-type"] .selected-text');

        if (nameInput && !nameInput.value.trim()) {
            showError(nameInput, "يرجى إدخال الاسم الكامل");
            isValid = false;
        }

        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput && !emailInput.value.trim()) {
            showError(emailInput, "يرجى إدخال البريد الإلكتروني");
            isValid = false;
        } else if (emailInput && !emailRegex.test(emailInput.value)) {
            showError(emailInput, "يرجى إدخال بريد إلكتروني صحيح");
            isValid = false;
        }

        var phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        if (phoneInput && phoneInput.value.trim()) {
            var cleanPhone = phoneInput.value.replace(/\s/g, "");
            if (!phoneRegex.test(cleanPhone)) {
                showError(phoneInput, "يرجى إدخال رقم هاتف صحيح");
                isValid = false;
            }
        }

        if (selectText && selectText.classList.contains("text-slate-400")) {
            var wrapper = selectText.closest(".custom-select-wrapper");
            if (wrapper) {
                wrapper.querySelector(".custom-select").classList.add("border-red-500");
                showError(wrapper, "يرجى اختيار نوع المشروع");
            }
            isValid = false;
        }

        if (messageInput && !messageInput.value.trim()) {
            showError(messageInput, "يرجى إدخال تفاصيل المشروع");
            isValid = false;
        } else if (messageInput && messageInput.value.trim().length < 10) {
            showError(messageInput, "يرجى إدخال المزيد من التفاصيل");
            isValid = false;
        }

        if (isValid) {
            showSuccessPopup();
            form.reset();

            form.querySelectorAll(".selected-text").forEach(function(span) {
                span.classList.add("text-slate-500", "dark:text-slate-400");
                span.classList.remove("text-slate-800", "dark:text-white");
            });

            var pType = form.querySelector('.custom-select[data-name="project-type"] .selected-text');
            var budget = form.querySelector('.custom-select[data-name="budget"] .selected-text');
            if (pType) pType.textContent = "اختر نوع المشروع";
            if (budget) budget.textContent = "اختر الميزانية";
        }
    };

    fields.forEach(function(field) {
        field.oninput = function() {
            field.classList.remove("border-red-500");
            var err = field.parentElement.querySelector(".error-message");
            if (err) err.remove();
        };
    });
}

document.addEventListener("DOMContentLoaded", function() {
    mobileMenu();
    scrollSections();
    settingsSidebar();
    toggleDarkMode();
    filterProjects();
    reviewSlider();
    scrollToTop();
    customSelectMenu();
    validateContactForm();
    loadTheme();
});