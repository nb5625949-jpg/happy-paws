const dogs = [
    {
        name: "Golden Retriever",
        age: "3 Months",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=600"
    },
    {
        name: "German Shepherd",
        age: "4 Months",
        image: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=600"
    },
    {
        name: "Labrador",
        age: "2 Months",
        image: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600"
    }
];

const container = document.getElementById("dogContainer");

dogs.forEach(dog => {
    container.innerHTML += `
        <div class="dog-card">
            <img src="${dog.image}" alt="${dog.name}">
            <h3>${dog.name}</h3>
            <p>Age: ${dog.age}</p>
            <p>Contact us for details</p>
            <a class="btn" href="#contact">Enquire Now</a>
        </div>
    `;
});


