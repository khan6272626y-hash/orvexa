function togglemenu() {
    const menu = document.getElementById("menu");
    menu.classList.toggle("hidden");
    menu.classList.toggle("opacity-0");
    menu.classList.toggle("scale-95");
    menu.classList.toggle("opacity-100");
    menu.classList.toggle("scale-100");
}

fetch('index1.json')
.then(response => response.json())
.then(data => {
    const container = document.getElementById("classcontainer");

    data.forEach(item => {
        const card = document.createElement('div');

        card.className = "w-[350px] h-[500px] border-2 border-white rounded-2xl hover:scale-105 transition duration-300 ease-in-out hover:border-cyan-500 hover:shadow-2xl hover:shadow-cyan-500/50 mt-5";

        card.innerHTML = `
            <img src="${item.image}" 
                 class="mb-5 hover:scale-center-102 transition duration-300 ease-in-out rounded-xl h-auto w-full object-cover">
            <div class="flex gap-1 px-4">
                <span class="text-gray-400">${item.date}</span>
                <span class="text-gray-400">${item.time}</span>
            </div>

            <div class="text-white flex flex-col ml-5 gap-5">
                <h1 class="text-2xl font-bold mt-5">${item.title}</h1>
                <a href="#" class="text-cyan-500 text-lg font-bold">${item.ReadMore}</a>
            </div>
        `;

        container.appendChild(card);
    });
})
.catch(error => console.error("Error loading JSON:", error));