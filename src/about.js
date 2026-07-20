export default function initialize_about(){
    var aboutDiv = document.getElementById('content');
    aboutDiv.innerHTML =
    `
        <!-- The content of the about page (generate with JS) -->
        <section class="about-header">
            <h1>About Momma Mary</h1>
        </section>
        <section class="story">
            <p>Momma Mary has been cooking for over 30 years and has a passion for creating healthy, delicious meals for her family. She believes that food should be enjoyed and shared with loved ones, and she strives to create a warm and welcoming atmosphere in her restaurant.</p>
        </section>
        <section class="contact">
            <h2>Contact</h2>
            <p>Phone: (555) 555-5555</p>
            <p>Email: yadayada@gmail.com</p>
            <div class="message">
                <p>Send us a message!</p>
                <input type="text" placeholder="Write here..." />
                <button>Submit</button>
            </div>
        </section> 
    `
}