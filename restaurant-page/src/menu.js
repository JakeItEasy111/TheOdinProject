export default function initialize_menu(){
    var menuDiv = document.getElementById('content');
    menuDiv.innerHTML =
    `
    <!-- The content of the menu page (generate with JS) -->
        <section class="menu-header">
            <h1 class="page-header">Momma Mary's Menu</h1>
        </section>
        <section class="menu">
            <section class="breakfast">
                <h2>Breakfast</h2>
                <ul>
                    <li>
                        <h3>Buttery Bacon and Eggs</h3>
                        <p>Two seasoned eggs, crispy bacon and sourdough toast topped with Kerrygold butter. <em>10.99</em></p>
                    </li>
                    <li>
                        <h3>PB French Toast</h3>
                        <p>Thick slices of french toast topped with peanut butter and kerrygold butter, then draped in maple syrup. <em>8.99</em></p>
                    </li>
                    <li>
                        <h3>Pancakes</h3>
                        <p>Choose 2 original, blueberry or almond pancakes served with butter and syrup. <em>7.99</em></p>
                    </li>
                    <li>
                        <h3>All You Need Breakfast Sandwich</h3>
                        <p>Eggs, bacon, american cheese and mayonnaise between two slices of toasted sourdough. <em>9.99</em></p>
                    </li>
                    <li>
                        <h3>Christmas Egg Casserole</h3>
                        <p>A hearty casserole of eggs, cheese, and sausage over cubes of sourdough bread. <em>10.99</em></p>
                    </li>
                    <li>
                        <h3>Supreme Omelette</h3>
                        <p>A fluffy omelette filled with chorizo sausage, salsa, mexican cheese, onions and peppers. <em>11.99</em></p>
                    </li>
                </ul>
            </section>
            <section class="appetizers">
                <h2>Bites</h2>
                <ul>
                    <li>
                        <h3>Mary's Gourmet Guac</h3>
                        <p>A perfected blend of fresh avocado, tomatoes, onions, jalapenos, and cilantro with lime. <em>5.99</em></p>
                    </li>
                    <li>
                        <h3>Bruschetta</h3>
                        <p>Toasted baguette slices topped with fresh tomatoes, basil, garlic and balsamic glaze. <em>7.99</em></p>
                    </li>
                    <li>
                        <h3>Deviled Eggs</h3>
                        <p>Hard-boiled eggs filled with a mixture of mayonnaise, mustard, pickle relish and paprika. <em>4.99</em></p>
                    </li>
                    <li>
                        <h3>Pizza Dip</h3>
                        <p>A creamy dip made with pizza sauce, cream cheese, and italian seasonings. <em>7.99</em></p>
                    </li>
                    <li>
                        <h3>Garlic Bread and Cheese</h3>
                        <p>Toast topped with garlic butter and melted cheese. <em>5.99</em></p>
                    </li>
                </ul>
            </section>
            <section class="entrees">

                <h2>Dinners</h2>
                <ul>
                    <li>
                        <h3>The BBB </h3>
                        <p>Our star black bean burger made with a blend of black beans, rice, and beets, topped with all the fixins. <em>12.99</em></p>
                    </li>
                    <li>
                        <h3>Brats are the Wurst! </h3>
                        <p>German-style sausages served with mustard and sauerkraut on a toasted bun. <em>10.99</em></p>
                    </li>
                    <li>
                        <h3>Mary's Bacon-wrapped Meatloaf</h3>
                        <p>A classic comfort food made with ground beef, vegetables, and a savory glaze, wrapped in crispy bacon and smothered in barbeque sauce. <em>11.99</em></p>
                    </li>
                    <li>
                        <h3>Lasagna-ghetti</h3>
                        <p>A unique twist on the classic lasagna with spaghetti pasta layered with meat sauce and ricotta cheese. <em>13.99</em></p>
                    </li>
                    <li>
                        <h3>Comfort Butter Chicken</h3>
                        <p>Tender chicken breast smothered in a rich butter sauce and served over mashed potatoes. <em>14.99</em></p>
                    </li>
                    <li>
                        <h3>Burrito Bowl</h3>
                        <p>A hearty bowl filled with cilantro rice, black beans, slow-roasted carnitas, guacamole and fresh salsa. <em>12.99</em></p>
                    </li>
                </ul>
            </section>
            <section class="drinks">
                <h2> Drinks </h2>
                <ul>
                    <li>
                        <h4>Sweet Tea</h4>
                    </li>
                    <li>
                        <h4>Coffee</h4 >
                    </li>
                    <li>
                        <h4>Bulletproof Coffee</h4>
                    </li>
                    <li>
                        <h4>Protein Mocha Latte</h4>
                    </li>
                    <li>
                        <h4>Water</h4>
                    </li>
                    <li>
                        <h4>Kenny IPA</h4>
                    </li>
                </ul>
            </section>
            <section class="desserts">
                <h2> Desserts </h2>
                <ul>
                    <li>
                        <h4>Homemade Chocolate Chip Cookies</h4>
                    </li>
                    <li>
                        <h4>Chocolate Banana Muffins</h4>
                    </li>
                </ul>
            </section>
        </section>
        <section class="order-online">
            <h2> Order Online </h2>
            <p>Order online for pickup or delivery!</p>
            <button>
                <a href="https://www.ubereats.com" target="_blank">Order Now</a>
            </button>
        </section>
        `;
}