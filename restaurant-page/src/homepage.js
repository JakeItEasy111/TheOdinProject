import home from "./assets/home.webp";

export default function initialize_homepage(){
    var contentDiv = document.getElementById('content');
    contentDiv.innerHTML = 
    `
            <!-- The content of the homepage (generate with JS) -->
        <section class="banner">
            <img src='${home}' alt="several people eating together at a table" class="banner-image">
        </section>
        <section class="about">
            <h1>Healthy, Happy, but never hungry!</h1>
            <p>Come dine at our table, where we treat everyone like family and serve delicious, healthy weekday meals!</p>
        </section>
        <section class="hours">
            <h2>Hours</h2>
            <p>Monday - Friday: 11am - 8pm</p>
            <p>Saturday - Sunday: 10am - 10pm</p>
        </section>
        <section class="homepage-location">
            <h2>Location</h2>
            <p>123 Main Street, Anytown, OH 54321</p>
        </section>
        <section class="order-online">
            <h2>Order Online</h2>
            <p>Order online for pickup or delivery!</p>
            <button>
                <a href="https://www.ubereats.com" target="_blank">Order Now</a>
            </button>
        </section>
    `; 
}