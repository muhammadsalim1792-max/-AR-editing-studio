// ============================
// Smooth Scroll Active Navbar
// ============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {
            link.classList.add("active");
        }

    });

});

// ============================
// Scroll Reveal Animation
// ============================

const revealElements = document.querySelectorAll(
".card,.service,.plan,.review,.about,.hero-text,.hero-image,form"
);

function reveal(){

    revealElements.forEach(el=>{

        const top = el.getBoundingClientRect().top;

        if(top < window.innerHeight-120){

            el.style.opacity="1";
            el.style.transform="translateY(0)";

        }

    });

}

revealElements.forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(80px)";
    el.style.transition="all .8s ease";

});

window.addEventListener("scroll",reveal);
reveal();

// ============================
// Contact Form → WhatsApp
// ============================

document
.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

let name=this.querySelector("input[type=text]").value;
let email=this.querySelector("input[type=email]").value;
let message=this.querySelector("textarea").value;

let text=
`Hello AR Studio

Name: ${name}

Email: ${email}

Message:
${message}`;

let url=
"https://wa.me/923338252672?text="+encodeURIComponent(text);

window.open(url,"_blank");

this.reset();

});

// ============================
// Back To Top Button
// ============================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="25px";
topBtn.style.bottom="25px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.borderRadius="50%";
topBtn.style.background="limegreen";
topBtn.style.color="black";
topBtn.style.fontSize="22px";
topBtn.style.fontWeight="bold";
topBtn.style.border="none";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

};

// ============================
// Hero Text Typing Effect
// ============================

const heroTitle=document.querySelector(".hero h1");

const original=heroTitle.innerHTML;

heroTitle.innerHTML="";

let i=0;

function typing(){

if(i<original.length){

heroTitle.innerHTML+=original.charAt(i);

i++;

setTimeout(typing,40);

}

}

typing();

// ============================
// Pricing Hover Glow
// ============================

document.querySelectorAll(".plan").forEach(plan=>{

plan.addEventListener("mouseenter",()=>{

plan.style.boxShadow="0 0 40px limegreen";

});

plan.addEventListener("mouseleave",()=>{

plan.style.boxShadow="";

});

});

// ============================
// Page Loader
// ============================

window.addEventListener("load",()=>{

const loader=document.createElement("div");

loader.style.position="fixed";
loader.style.top="0";
loader.style.left="0";
loader.style.width="100%";
loader.style.height="100%";
loader.style.background="#000";
loader.style.display="flex";
loader.style.justifyContent="center";
loader.style.alignItems="center";
loader.style.color="lime";
loader.style.fontSize="40px";
loader.style.zIndex="99999";
loader.innerHTML="AR Studio";

document.body.appendChild(loader);

setTimeout(()=>{

loader.style.transition=".8s";
loader.style.opacity="0";

setTimeout(()=>{

loader.remove();

},800);

},800);

});