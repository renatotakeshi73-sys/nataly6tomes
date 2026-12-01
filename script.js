
const daysGrid = document.getElementById("daysGrid");
const modal = document.getElementById("surpriseModal");
const modalDay = document.getElementById("modalDay");
const modalContent = document.getElementById("modalContent");
const status = document.getElementById("status");

const closeModal = document.getElementById("closeModal");
const okButton = document.getElementById("okButton");

// PERSONALIZA TUS SORPRESAS
const surprises = [

    {
        type: "photo",
        image: "IMG/primerafoto.jpeg",
        title: "Nuestra primera foto q nosh tomamos :3"
    },

    {
        type: "letter",
        title: "Una cartika para tu",
        message: `Recuerda q todosh los siempre te amo y te amare, aunk peliemosh siempre estash en mi cabezhita,
        nunca lo olvidesh c: 💗`
    },

    {
        type: "music",
        title: "Una cancion para tu de alfondo ño hai sitio ♡",
        link: "https://www.youtube.com/watch?v=ljyLKMQuKqo&list=RDljyLKMQuKqo&start_radio=1"
    },

    {
        type: "letter",
        title: "Un recuerdo nuestro",
        message: `La vezh q fuimos ala casha de xiomara para ensayar losh caporales
        penshando q era cerca 🥀 y terminamosh caminando 1hora pero almenos regresaste conmigo c:`
    },

    {
        type: "photo",
        image: "IMG/segundafoto.jpeg",
        title: "La segunda fotito q nosh tomamos (dps de una mes D:)"
    },

    {
        type: "letter",
        title: "Otra cartikaaaa c:",
        message: `Nuestro 5to mes estuvo lleno de peleas fuetes y contras, pero aun de tantas peleas permanecimos juntosh, ni 
        lash peleas nos pudieron separar, espero sholo hayia sido una etapa de peleas, ahola solo kiero pasharla bonito contigo
        y chi tenemos otra pelea q esha pelea ño nos vayia a separar poke yio chi te amo de vrdd 💗`
    },

    {
        type: "audio",
        title: "Dandote losh wenosh diash :3 💗",
        file: "AUDIO/wenosdias1.mp3"
    },

    {
        type: "text",
        title: "Regalini :P",
        message: "Un regalito te espera en la salida jeje 🫶"
    },

    {
        type: "letter",
        title: "Otra cartini jeje",
        message: `Estos 5meses q pashamos fuerony son los mash bonitos de mi vida junto a tu lado y esho q nos faltan mash jeje,
        espero toda salga bien para algun dia verte llegar a nuestra boda 💗`
    },

    {
        type: "photos",
        title: "Unosh de losh diash inolvidables",
        images: [
            "IMG/sep29.jpeg",
            "IMG/sept29.jpeg"
        ]
    },

    {
        type: "letter",
        title: "Otro recuerdini muejeje",
        message: `La vezh q nosh estabamosh abrazhando en la silla de uno, la auxi entro y pensho q nos estabamos beshando
        y la gran perra le dijo ala tutora y pue le explicamosh, y tdo bien jeje shalimos cmo unos pros :p tutora y auxi nuvs`
    },

    {
        type: "music",
        title: "Otra musikini ♡",
        link: "https://www.youtube.com/watch?v=Zd1Flawc1-I&list=RDZd1Flawc1-I&start_radio=1"
    },

    {
        type: "letter",
        title: "Y otra cartiniiiii",
        message: `Esta cartini esh pake recuerdesh q te amare pashe lo q pashe, siempre estarash en mi corazhoncito y en mi cabezha
        ño she olvide de esho mi bbita pechocha, te amo muto 💗🫶`
    },

    {
        type: "audio",
        title: "Dandote tush wenash noches jeje :3",
        file: "AUDIO/wenasnoches.mp3"
    },

    {
        type: "photos",
        title: "Mash fotoshhhhh c:",
        images: [
            "IMG/foto1.jpeg",
            "IMG/foto2.jpeg"
        ]
    },

    {
        type: "letter",
        title: "Otro recuerdini jejejejejejeje",
        message: `Cuando nosh separamosh de las capybaras por culpa de la cristi poke estaba obsesionada conmigo,
        haciendo sus problemas, penshando q con esho me iba a hasher cambiar de opinion y irme con ella, ñooo wacala iuuuu
        q she lave los dientes primero, pero contigo chichi puro bechito y abrazho jeje :3 ✨`
    },

    {
        type: "letter",
        title: "Y otra cartini :p",
        message: `Espero le este gustando eta cosha q hishe, esk ño shabia q hasherte y pue me vino esta idea pue,
        wño espero te este gutando, recuerde q chempre sherash mi princhechita pechoch, mi bbita, mi niña wapa, mi 
        watonsita wazhaaa, mi panshona hermosha, mi goldaaaaa :3, mi unica y dulce princesha 💗`,
        audio: "AUDIO/teamo2.mp3"
    },

    {
        type: "letter",
        title: "Otra cartika c:",
        message: `Este dia esh un poko tite (creo q aca yia nosh vamosh del cole) wño la cosha esk te cuidesh chempre en dnd estes 
        cuidate poke chiño con kn me cashare, ño she olvide q chiempre contaras conmigo para contarme de todo, sabes q siempre estare para escucharte, 
        para apoyarte, para TODO, tampoco she olvide q la amo muto, y tmbien q she porte bien chichi jeje 🫶`
    },

    {
        type: "photos",
        title: "Mash fototinis jeje, dosh wapos ohzhi ohzhi💗",
        images: [
            "IMG/foto3.jpeg",
            "IMG/foto4.jpeg"
        ]
    },

    {
        type: "music",
        title: "Y otra musicaaa ♡",
        link: "https://www.youtube.com/watch?v=PCQldI3q6yc&list=RDPCQldI3q6yc&start_radio=1"
    },

    {
        type: "game",
        title: "Atrapa los corazones ♡"
    },

    {
        type: "photo",
        title: "Una fotito para q veash lo mui felicesh q somos uno al lado del otro 💗",
        image: "IMG/foto5.jpeg"
    },

    {
        type: "photo",
        title: "Volvemosh con la primera foto",
        image: "IMG/primerafoto.jpeg",
        message: "Una foto, el comienzo de miles de recuerdos 💗"
    },

    {
        type: "letter",
        title: "Felizh vispera de Navidad 💗",
        message: `Espero la pashes bien con tu family, yia she q ño estare ahi poke vivo lejosh,
        pero igual estare en tu corazhoncito y en tu cabezhita 💗`
    }
];

// FECHA ACTUAL
function getToday() {
    return new Date();
}

function getUnlockedDay() {
    const today = getToday();

    if (today.getFullYear() < 2026) return 0;
    if (today.getFullYear() > 2026) return 24;

    if (today.getMonth() < 11) return 0;
    if (today.getMonth() > 11) return 24;

    return Math.min(today.getDate(), 24);
}


// CREAR CALENDARIO
function createCalendar() {
    const unlockedDay = getUnlockedDay();

    daysGrid.innerHTML = "";

    status.textContent = unlockedDay === 0
        ? "Las sorpresas comienzan el 1 de diciembre ♡"
        : `Tienes ${unlockedDay} día(s) desbloqueado(s) ♡`;

    for (let i = 1; i <= 24; i++) {

        const button = document.createElement("button");

        button.classList.add("day");
        button.textContent = i;

        if (i > unlockedDay) {

            button.classList.add("locked");
            button.textContent = "🔒";
            button.disabled = true;

        } else {

            button.classList.add("unlocked");

            button.addEventListener("click", function() {
                openSurprise(i);
            });
        }

        daysGrid.appendChild(button);
    }
}


// CONTROL DEL TEMPORIZADOR DEL JUEGO
let heartTimer = null;

function stopHeartGame() {
    if (heartTimer !== null) {
        clearTimeout(heartTimer);
        heartTimer = null;
    }
}


// ABRIR SORPRESA
function openSurprise(day) {

    stopHeartGame();

    const surprise = surprises[day - 1];

    modalDay.textContent = `DÍA ${day}`;
    modalContent.innerHTML = "";

    // FOTO
    if (surprise.type === "photo") {

        const img = document.createElement("img");

        img.src = surprise.image;
        img.alt = surprise.title;
        img.classList.add("first-photo");

        const title = document.createElement("h2");
        title.textContent = surprise.title;

        modalContent.appendChild(img);
        modalContent.appendChild(title);

        // TEXTO DEBAJO DE LA FOTO (SI EXISTE)
        if (surprise.message) {

            const message = document.createElement("p");
            message.textContent = surprise.message;

            modalContent.appendChild(message);
        }
    }

    // DOS FOTOS JUNTAS
    else if (surprise.type === "photos") {

        const title = document.createElement("h2");
        title.textContent = surprise.title;

        const container = document.createElement("div");
        container.classList.add("two-photos");

        surprise.images.forEach(function(image) {

            const img = document.createElement("img");

            img.src = image;
            img.alt = surprise.title;

            container.appendChild(img);
        });

        modalContent.appendChild(title);
        modalContent.appendChild(container);
    }

    // CARTA CON AUDIO
    else if (surprise.type === "letter") {

        const title = document.createElement("h2");
        title.textContent = surprise.title;

        const letter = document.createElement("p");
        letter.classList.add("letter-text");
        letter.textContent = surprise.message;

        modalContent.appendChild(title);
        modalContent.appendChild(letter);

        if (surprise.audio) {

            const audio = document.createElement("audio");
            audio.src = surprise.audio;
            audio.controls = true;
            audio.preload = "metadata";

            modalContent.appendChild(audio);
        }
    }

    // AUDIO DE WHATSAPP
    else if (surprise.type === "audio") {

        const title = document.createElement("h2");
        title.textContent = surprise.title;

        const audio = document.createElement("audio");
        audio.controls = true;
        audio.preload = "auto";

        const source = document.createElement("source");
        source.src = surprise.file;
        source.type = "audio/ogg";

        audio.appendChild(source);

        modalContent.appendChild(title);
        modalContent.appendChild(audio);
    }

    // MUSICA DE YOUTUBE
    else if (surprise.type === "music") {

        const title = document.createElement("h2");
        title.textContent = surprise.title;

        const musicIcon = document.createElement("div");
        musicIcon.textContent = "♫";
        musicIcon.classList.add("music-icon");

        const button = document.createElement("button");
        button.textContent = "Escuchar canción ♡";
        button.classList.add("ok-button");

        button.onclick = function() {
            window.open(surprise.link, "_blank");
        };

        modalContent.appendChild(title);
        modalContent.appendChild(musicIcon);
        modalContent.appendChild(button);
    }

    // MINIJUEGO: ATRAPA LOS CORAZONES
    else if (surprise.type === "game") {

        let score = 0;
        let gameActive = true;

        const title = document.createElement("h2");
        title.textContent = "¡Atrapa los corazones! 💗";

        const instruction = document.createElement("p");
        instruction.textContent =
            "¡Atrapa 10 corazones antes de que desaparezcan!";

        const points = document.createElement("p");
        points.textContent = "Corazones: 0/10";
        points.style.margin = "15px";

        const gameArea = document.createElement("div");
        gameArea.style.position = "relative";
        gameArea.style.height = "230px";
        gameArea.style.background = "#ffffff12";
        gameArea.style.borderRadius = "15px";
        gameArea.style.overflow = "hidden";
        gameArea.style.marginTop = "15px";

        function createHeart() {

            if (!gameActive) return;

            const heart = document.createElement("button");
            heart.textContent = "💗";

            heart.style.position = "absolute";
            heart.style.fontSize = "30px";
            heart.style.background = "none";
            heart.style.border = "none";
            heart.style.cursor = "pointer";
            heart.style.left = Math.random() * 80 + "%";
            heart.style.top = Math.random() * 75 + "%";

            let caught = false;

            heart.onclick = function() {

                if (caught || !gameActive) return;

                caught = true;
                clearTimeout(heartTimer);
                heartTimer = null;

                heart.remove();

                score++;
                points.textContent = `Corazones: ${score}/10`;

                if (score >= 10) {

                    gameActive = false;

                    gameArea.innerHTML = "";

                    const message = document.createElement("h2");
                    message.textContent = "¡Lo lograshte mi bbitaaa! 💗";
                    message.style.marginTop = "25px";

                    const finalText = document.createElement("p");
                    finalText.textContent =
                        "Eres una gran novia, ño podria tener otra cosha mejol q tu en mi vida, te amo mi bbita💗🫶";

                    gameArea.appendChild(message);
                    gameArea.appendChild(finalText);

                    instruction.textContent = "¡Completaste el minijuego! 🎉";

                } else {
                    createHeart();
                }
            };

            gameArea.appendChild(heart);

            // DESAPARECE DESPUÉS DE 1.5 SEGUNDOS
            heartTimer = setTimeout(function() {

                if (!gameActive || caught) return;

                heart.remove();
                heartTimer = null;

                createHeart();

            }, 1500);
        }

        modalContent.appendChild(title);
        modalContent.appendChild(instruction);
        modalContent.appendChild(points);
        modalContent.appendChild(gameArea);

        createHeart();
    }

    // TEXTOS
    else if (surprise.type === "text") {

        const title = document.createElement("h2");
        title.textContent = surprise.title;

        const message = document.createElement("p");
        message.textContent = surprise.message;

        modalContent.appendChild(title);
        modalContent.appendChild(message);
    }

    modal.classList.remove("hidden");
}


// CERRAR VENTANA
function closeSurprise() {
    stopHeartGame();
    modal.classList.add("hidden");
}

closeModal.addEventListener("click", closeSurprise);
okButton.addEventListener("click", closeSurprise);

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        closeSurprise();
    }
});


// INICIAR CALENDARIO
createCalendar();
