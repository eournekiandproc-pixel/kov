
// ======================================
// SaqoFarm - JAVASCRIPT
// ======================================


// 1. ՈՂՋՈՒՅՆ

function updateGreeting() {
    let hour = new Date().getHours();
    let greeting = document.getElementById("greeting");

    if (hour < 12) {
        greeting.textContent = "Բարի լույս ☀️";
    } else if (hour < 18) {
        greeting.textContent = "Բարի օր 🌿";
    } else {
        greeting.textContent = "Բարի երեկո 🌙";
    }
}

updateGreeting();


// 2. ԺԱՄԱՑՈՒՅՑ

function updateClock() {
    let now = new Date();

    document.getElementById("clock").textContent =
        now.toLocaleDateString("hy-AM") + " | " +
        now.toLocaleTimeString("hy-AM");
}

updateClock();
setInterval(updateClock, 1000);


// 3. ԿԵՆԴԱՆԻՆԵՐԻ ՏԵՂԵԿՈՒԹՅՈՒՆ

function showInfo(message) {
    alert("🌿 SaqoFarm\n\n" + message);
}


// 4. ԿԵՆԴԱՆԻՆԵՐԻ ՈՐՈՆՈՒՄ

function searchAnimals() {
    let search = document.getElementById("animalSearch")
        .value.toLowerCase().trim();

    let cards = document.querySelectorAll(".animal-card");
    let count = 0;

    for (let i = 0; i < cards.length; i++) {
        let name = cards[i].dataset.name.toLowerCase();
        let content = cards[i].textContent.toLowerCase();

        if (name.includes(search) || content.includes(search)) {
            cards[i].style.display = "block";
            count++;
        } else {
            cards[i].style.display = "none";
        }
    }

    document.getElementById("animalCount").textContent =
        "Գտնվել է " + count + " կենդանի։";
}

document.getElementById("animalTotal").textContent =
    document.querySelectorAll(".animal-card").length;

document.getElementById("animalCount").textContent =
    "Ֆերմայում կա 4 տեսակի կենդանի։";


// 5. ՄՈՒԳ ԵՎ ԲԱՑ ՌԵԺԻՄ

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    let isDark = document.body.classList.contains("dark-mode");

    document.getElementById("themeButton").textContent =
        isDark ? "☀️" : "🌙";

    localStorage.setItem("farmTheme", isDark ? "dark" : "light");
}

if (localStorage.getItem("farmTheme") === "dark") {
    document.body.classList.add("dark-mode");
    document.getElementById("themeButton").textContent = "☀️";
}


// 6. ԱՊՐԱՆՔՆԵՐԻ ՔԱՆԱԿ

document.getElementById("productTotal").textContent =
    document.querySelectorAll(".product").length;


// 7. ԶԱՄԲՅՈՒՂ

let cart = JSON.parse(localStorage.getItem("farmCart")) || [];

function addToCart(name, price) {
    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    alert("✅ " + name + " ավելացվեց զամբյուղում։");
}

function saveCart() {
    localStorage.setItem("farmCart", JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    let container = document.getElementById("cartItems");
    let totalElement = document.getElementById("cartTotal");

    container.innerHTML = "";

    if (cart.length === 0) {
        container.textContent = "Զամբյուղը դատարկ է։";
        totalElement.textContent = "Ընդամենը՝ 0 ֏";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        let div = document.createElement("div");
        div.className = "cart-item";

        let info = document.createElement("span");
        info.textContent = item.name + " × " + item.quantity;

        let price = document.createElement("strong");
        price.textContent =
            (item.price * item.quantity).toLocaleString("hy-AM") + " ֏";

        let remove = document.createElement("button");
        remove.textContent = "Ջնջել";
        remove.onclick = function() {
            removeFromCart(index);
        };

        div.append(info, price, remove);
        container.appendChild(div);
    });

    totalElement.textContent =
        "Ընդամենը՝ " + total.toLocaleString("hy-AM") + " ֏";
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
}

function clearCart() {
    if (cart.length === 0) {
        alert("Զամբյուղն արդեն դատարկ է։");
        return;
    }

    if (confirm("Վստա՞հ ես, որ ցանկանում ես մաքրել զամբյուղը։")) {
        cart = [];
        saveCart();
    }
}

renderCart();


// 8. ԿԱՊԻ ՁԵՎ

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("result");

    if (name.length < 2 || email === "" || message.length < 5) {
        result.textContent = "❌ Խնդրում ենք ճիշտ լրացնել բոլոր դաշտերը։";
        result.style.color = "red";
        return;
    }

    result.textContent =
        "✅ Շնորհակալություն, " + name +
        "։ Ձեր հաղորդագրությունն ընդունվեց։";

    result.style.color = "green";

    this.reset();
});


// 9. ԲԱՑԵԼ ԵՎ ՓԱԿԵԼ ՄԵՆՅՈՒՆ

function toggleMenu() {
    document.getElementById("nav").classList.toggle("active");
}

document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", function() {
        document.getElementById("nav").classList.remove("active");
    });
});


// 10. ՎԵՐԵՎ ՎԵՐԱԴԱՌՆԱԼ

window.addEventListener("scroll", function() {
    let button = document.getElementById("topButton");

    if (window.scrollY > 300) {
        button.style.display = "block";
    } else {
        button.style.display = "none";
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// 11. ԿԱՐՏԵՐԻ ԱՆԻՄԱՑԻԱ

let cards = document.querySelectorAll(".animal-card, .product");

let observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.7s ease";
    observer.observe(card);
});


// 12. ԷՋԻ ԲԵՌՆՄԱՆ ՀԱՂՈՐԴԱԳՐՈՒԹՅՈՒՆ

console.log("🌿 SaqoFarm successfully loaded!");
console.log("Բարի գալուստ SaqoFarm!");


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    const result = document.getElementById("result");

    if (!name || !email || !subject || !message) {
        result.style.color = "red";
        result.textContent = "Խնդրում ենք լրացնել բոլոր դաշտերը։";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        result.style.color = "red";
        result.textContent = "Մուտքագրիր ճիշտ էլեկտրոնային հասցե։";
        return;
    }

    result.style.color = "#218747";

    result.textContent =
        "✓ Շնորհակալություն, " + name +
        "։ Հաղորդագրությունը հաջողությամբ լրացվեց։";

    contactForm.reset();

});