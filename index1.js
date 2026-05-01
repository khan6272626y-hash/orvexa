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
                 class="mb-5 hover:scale-center-102 transition duration-300 ease-in-out rounded-xl h-auto w-full min-w-[150px] object-cover overflow-hidden">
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

   
function toggle(){

    const Arrow =document.getElementById('arrow');
    const Content = document.getElementById('content');

    if(Content.style.maxHeight){
        Content.style.maxHeight = null;
        Arrow.style.transform ="rotate(0deg)"
    }else{
        Content.style.maxHeight = Content.scrollHeight + 'px';
        Content.style.transition = '1s ease'
        Arrow.style.transform = 'rotate(180deg)';
        Arrow.style.transition= '1s ease'
    }
}
function toggle1(){

    const Arrow =document.getElementById('arrow1');
    const Content = document.getElementById('content1');

    if(Content.style.maxHeight){
        Content.style.maxHeight = null;
        Arrow.style.transform ="rotate(0deg)"
    }else{
        Content.style.maxHeight = Content.scrollHeight + 'px';
        Content.style.transition = '1s ease'
        Arrow.style.transform = 'rotate(180deg)';
        Arrow.style.transition= '1s ease'
    }
}
function toggle2(){

    const Arrow =document.getElementById('arrow2');
    const Content = document.getElementById('content2');

    if(Content.style.maxHeight){
        Content.style.maxHeight = null;
        Arrow.style.transform ="rotate(0deg)"
    }else{
        Content.style.maxHeight = Content.scrollHeight + 'px';
        Content.style.transition = '1s ease'
        Arrow.style.transform = 'rotate(180deg)';
        Arrow.style.transition= '1s ease'
    }
}

function toggle3(){
    const Arrow = document.getElementById('arrow3')
    const content = document.getElementById('content3')

    if(content.style.maxHeight){
        content.style.maxHeight=null;
        Arrow.style.transform= 'rotate(0deg)'
    }else {
        content.style.maxHeight= content.scrollHeight + 'px';
        Arrow.style.transform = 'rotate(180deg)'
        content.style.transition= '1s ease'
        Arrow.style.transition= '1s ease '
    }
}

    function togglefaq(){
        const Arrow1 = document.getElementById('arrow4')
        const content1 = document.getElementById('content4')
        if(content1.style.maxHeight){
            content1.style.maxHeight=null;
            Arrow1.style.transform= 'rotate(0deg)'
        }
        else{
            content1.style.maxHeight= content1.scrollHeight + 'px'
            Arrow1.style.transform= 'rotate(180deg)'
            Arrow1.style.transition = '1s ease'
            content1.style.transition = '1s ease'
        }
    }
    function togglefaq5(){
        const Arrow1 = document.getElementById('arrow5')
        const content1 = document.getElementById('content5')
        if(content1.style.maxHeight){
            content1.style.maxHeight=null;
            Arrow1.style.transform= 'rotate(0deg)'
        }
        else{
            content1.style.maxHeight= content1.scrollHeight + 'px'
            Arrow1.style.transform= 'rotate(180deg)'
            Arrow1.style.transition = '1s ease'
            content1.style.transition = '1s ease'
        }
    }
    function togglefaq6(){
        const Arrow1 = document.getElementById('arrow6')
        const content1 = document.getElementById('content6')
        if(content1.style.maxHeight){
            content1.style.maxHeight=null;
            Arrow1.style.transform= 'rotate(0deg)'
        }
        else{
            content1.style.maxHeight= content1.scrollHeight + 'px'
            Arrow1.style.transform= 'rotate(180deg)'
            Arrow1.style.transition = '1s ease'
            content1.style.transition = '1s ease'
        }
    }
    function togglefaq7(){
        const Arrow1 = document.getElementById('arrow7')
        const content1 = document.getElementById('content7')
        if(content1.style.maxHeight){
            content1.style.maxHeight=null;
            Arrow1.style.transform= 'rotate(0deg)'
        }
        else{
            content1.style.maxHeight= content1.scrollHeight + 'px'
            Arrow1.style.transform= 'rotate(180deg)'
            Arrow1.style.transition = '1s ease'
            content1.style.transition = '1s ease'
        }
    }
    function togglefaq8(){
        const Arrow1 = document.getElementById('arrow8')
        const content1 = document.getElementById('content8')
        if(content1.style.maxHeight){
            content1.style.maxHeight=null;
            Arrow1.style.transform= 'rotate(0deg)'
        }
        else{
            content1.style.maxHeight= content1.scrollHeight + 'px'
            Arrow1.style.transform= 'rotate(180deg)'
            Arrow1.style.transition = '1s ease'
            content1.style.transition = '1s ease'
        }
    }
