const allLangs = ["en", "es", "cat"];
let currentLang = localStorage.getItem('language') || checkBrowserLanguage() || "cat";
const langButtons = document.querySelectorAll("[data-btn]");
const currentPathName = window.location.pathname;
let currentTextObject = {};

const homePage = {
    "footer_contact_intro": {"en": "Get in touch at", "es": "Contáctanos en", "cat": "Contacta’ns a"},
    "nav_1": {
        "en": `About us`,
        "es": `Quiénes somos`,
        "cat": `Sobre nosaltres`
    },
    "nav_2": {
        "en": `Projects`,
        "es": `Proyectos`,
        "cat": `Projectes`
    },
    "nav_3": {
        "en": `Why us`,
        "es": `Por qué nosotros`,
        "cat": `Per què nosaltres`
    },
    "nav_4": {
        "en": "Contact",
        "es": "Contacto",
        "cat": "Contacte"
    },
    "about_us_main": {
        "en": `About us`,
        "es": `Quiénes somos`,
        "cat": `Sobre nosaltres`
    },
    "nav_1_1": {
        "en": `About us`,
        "es": `Quiénes somos`,
        "cat": `Sobre nosaltres`
    },
    "nav_2_1": {
        "en": `Projects`,
        "es": `Proyectos`,
        "cat": `Projectes`
    },
    "nav_3_1": {
        "en": `Why us`,
        "es": `Por qué nosotros`,
        "cat": `Per què nosaltres`
    },
    "nav_4_1": {
        "en": "Contact",
        "es": "Contacto",
        "cat": "Contacte"
    },
    "about_us_description": {
        "en": `Roïsent is a design studio focused on creating objects with a strong identity. We work within that space — between functionality and expression, developing pieces ranging from furniture and lighting to reinterpreted everyday objects.
We work with real materials, understanding them and accepting their conditions. In this sense, form is not an initial decision, but the result of the process — an idea that may be old, but still holds true.
Each project is built upon this approach, seeking a balance between aesthetics, use, and materiality that is not only correct, but justified.
Roïsent is, above all, a way of working before producing.`,
        "es": `Roïsent es un estudio de diseño dedicado a crear objetos con una fuerte identidad. Trabajamos en ese espacio — entre la funcionalidad y la expresión — desarrollando piezas que van desde muebles e iluminación hasta objetos cotidianos reinterpretados.
Trabajamos con materiales reales, comprendiéndolos y aceptando sus condiciones. En este sentido, la forma no es una decisión inicial, sino el resultado del proceso: una idea que puede ser antigua, pero que sigue siendo válida.
Cada proyecto se basa en este enfoque, buscando un equilibrio entre la estética, el uso y la materialidad que no solo sea correcto, sino justificado.
Roïsent es, ante todo, una forma de trabajar antes de producir.`,
        "cat": `Roïsent és un estudi de disseny dedicat a crear objectes amb una identitat pròpia. Treballem en aquest espai — entre la funcionalitat i l'expressió — desenvolupant peces que van des de mobles i il·luminació fins a objectes quotidians reinterpretats.
Treballem amb materials reals, entenent-los i acceptant les seves qualitats inherents. En aquest sentit, la forma no és una decisió inicial, sinó el resultat del procés: una idea que pot ser antiga, però que continua sent vàlida.
Cada projecte es basa en aquest enfocament, buscant un equilibri entre l'estètica, la funció i la materialitat que no només sigui correcte, sinó justificat.
Roïsent és, per sobre de tot, una manera de treballar abans de produir.`
    },
    "change_lang": {
        "en": "EN",
        "es": "ES",
        "cat": "CAT"
    },
    "projects_date_value": {"en": "April 2026", "es": "Abril de 2026", "cat": "Abril de 2026"},
    "projects_title": {
        "en": "Projects",
        "es": "Proyectos",
        "cat": "Projectes"
    },
     "nav_lang": {
        "en": "Language ▾",
        "es": "Idioma ▾",
        "cat": "Idioma ▾"
    },
};
const projectsPage = {
    "footer_contact_intro": {"en": "Get in touch at", "es": "Contáctanos en", "cat": "Contacta’ns a"},
    "nav_1": {
        "en": "About us",
        "es": "Quiénes somos",
        "cat": "Sobre nosaltres"
    },
    "nav_2": {
        "en": "Projects",
        "es": "Proyectos",
        "cat": "Projectes"
    },
    "nav_3": {
        "en": "Why us",
        "es": "Por qué nosotros",
        "cat": "Per què nosaltres"
    },
    "nav_4": {
        "en": "Contact",
        "es": "Contacto",
        "cat": "Contacte"
    },
    "nav_1_1": {
        "en": `About us`,
        "es": `Quiénes somos`,
        "cat": `Sobre nosaltres`
    },
    "nav_2_1": {
        "en": `Projects`,
        "es": `Proyectos`,
        "cat": `Projectes`
    },
    "nav_3_1": {
        "en": `Why us`,
        "es": `Por qué nosotros`,
        "cat": `Per què nosaltres`
    },
    "nav_4_1": {
        "en": "Contact",
        "es": "Contacto",
        "cat": "Contacte"
    },
    "projects_year": {
        "en": "Date",
        "es": "Fecha",
        "cat": "Data"
    },
    "projects_date_value": {
        "en": "April 2026",
        "es": "Abril de 2026",
        "cat": "Abril de 2026"
    },
    "projects_category": {
        "en": "Category",
        "es": "Categoría",
        "cat": "Categoria"
    },
    "projects_category_value": {
        "en": "Lighting collection",
        "es": "Colección de iluminación",
        "cat": "Col·lecció d’il·luminació"
    },
    "projects_description": {
        "en": `Some objects are born out of necessity. Others, from an idea.
This one is born from memory.From a way of seeing the world that comes from home, from my parents studies — linked to chemistry — and from the hours spent trying to understand what cannot be seen but sustains everything. Matter, essential elements. Oxygen, aluminium, silicon. Not as data, but as a constant presence.
Aluminium becomes the body. It is a structure and limited resource.
Silicon — transformed into stained glass — filters the light, modulates it, lets it pass with restraint.
And oxygen — invisible yet present — defines the form.From there, the lamp takes shape without excess, almost in silence.`,
        "es": `Algunos objetos nacen de la necesidad. Otros, de una idea.
Este nace de la memoria.De una forma de ver el mundo que proviene del hogar, de los estudios de mis padres — vinculados a la química — y de las horas dedicadas a intentar comprender lo que no se ve pero lo sustenta todo. La materia, los elementos esenciales. El oxígeno, el aluminio, el silicio. No como datos, sino como una presencia constante.
El aluminio se convierte en el cuerpo. Es una estructura y un recurso limitado.
El silicio —transformado en vitral — filtra la luz, la modula, la deja pasar con moderación.
Y el oxígeno —invisible pero presente — define la forma.
A partir de ahí, la lámpara toma forma sin excesos, casi en silencio.`,
        "cat": `Alguns objectes neixen de la necessitat. D'altres, d'una idea. 
Aquest neix de la memòria.D'una manera de veure el món que ve de casa, dels estudis dels meus pares — lligats a la química — i de les hores dedicades a intentar entendre allò que no es pot veure però que ho sustenta tot. Matter, elements essencials. Oxigen, alumini, silici. No com a dades, sinó com una presència constant.
L'alumini esdevé el cos. És una estructura i un recurs limitat.
El silici —transformat en vidre de colors — filtra la llum, la modula, la deixa passar amb mesura.
I l'oxigen —invisible però present— defineix la forma.
A partir d'aquí, la làmpada pren forma sense excessos, gairebé en silenci.`,
    },
    "change_lang": {
        "en": "EN",
        "es": "ES",
        "cat": "CAT"
    },
     "nav_lang": {
        "en": "Language ▾",
        "es": "Idioma ▾",
        "cat": "Idioma ▾"
    },
};
const whyUsPage = {
    "footer_contact_intro": {"en": "Get in touch at", "es": "Contáctanos en", "cat": "Contacta’ns a"},
    "nav_1": {
        "en": "About us",
        "es": "Quiénes somos",
        "cat": "Sobre nosaltres"
    },
    "nav_2": {
        "en": "Projects",
        "es": "Proyectos",
        "cat": "Projectes"
    },
    "nav_3": {
        "en": "Why us",
        "es": "Por qué nosotros",
        "cat": "Per què nosaltres"
    },
    "nav_4": {
        "en": "Contact",
        "es": "Contacto",
        "cat": "Contacte"
    },
    "nav_1_1": {
        "en": `About us`,
        "es": `Quiénes somos`,
        "cat": `Sobre nosaltres`
    },
    "nav_2_1": {
        "en": `Projects`,
        "es": `Proyectos`,
        "cat": `Projectes`
    },
    "nav_3_1": {
        "en": `Why us`,
        "es": `Por qué nosotros`,
        "cat": `Per què nosaltres`
    },
    "nav_4_1": {
        "en": "Contact",
        "es": "Contacto",
        "cat": "Contacte"
    },
    "why_us_main": {
        "en": "Why us",
        "es": "Por qué nosotros",
        "cat": "Per què nosaltres"
    },
    "why_us_description": {
        "en": `Roïsent was born from the desire to share a way of understanding design based on utility, coherence, and respect for materials.
From the beginning, the project has focused on creating pieces with identity, moving away from unnecessary production and aiming to bring real value to spaces and everyday use.
We understand design as a way of shaping what we use every day, and consequently, the way we live. It is not only a formal matter, but a constant process of decision-making: how, why and what is made.
Roïsent evolves through each project, consolidating a way of working that does not aim to stand out by force, but to remain with meaning.
We are interested in the relationship between the object and the user, seeking a natural integration, without excess or unnecessary gestures.`,
        "es": `Roïsent nació del deseo de compartir una forma de entender el diseño basada en la utilidad, la coherencia y el respeto por los materiales.
Desde el principio, el proyecto se ha centrado en crear piezas con identidad, alejándose de la producción innecesaria y con el objetivo de aportar un valor real a los espacios y al uso cotidiano.
Entendemos el diseño como una forma de dar forma a lo que usamos cada día y, por consiguiente, a nuestra forma de vivir. No es solo una cuestión formal, sino un proceso constante de toma de decisiones: cómo, por qué y qué se hace.
Roïsent evoluciona con cada proyecto, consolidando una forma de trabajar que no busca destacar a la fuerza, sino permanecer con sentido.
Nos interesa la relación entre el objeto y el usuario, buscando una integración natural, sin excesos ni gestos innecesarios.`,
        "cat": `Roïsent va néixer del desig de compartir una manera d'entendre el disseny basada en la utilitat, la coherència i el respecte pels materials.
Des del principi, el projecte s'ha centrat a crear peces amb identitat, allunyant-se de la producció innecessària i amb l'objectiu de aportar un valor real als espais i a l'ús quotidià.
Entenem el disseny com una manera de donar forma al que fem servir cada dia i, per tant, a la nostra manera de viure. No és només una qüestió formal, sinó un procés constant de presa de decisions: com, per què i què es fa.
Roïsent evoluciona a través de cada projecte, consolidant una manera de treballar que no pretén destacar a la força, sinó mantenir el seu significat.
Ens interessa la relació entre l'objecte i l'usuari, buscant una integració natural, sense excessos ni gestos innecessaris.`,
    },
    "change_lang": {
        "en": "EN",
        "es": "ES",
        "cat": "CAT"
    },
     "nav_lang": {
        "en": "Language ▾",
        "es": "Idioma ▾",
        "cat": "Idioma ▾"
    },
};
const contactPage = {
    "footer_contact_intro": {"en": "Get in touch at", "es": "Contáctanos en", "cat": "Contacta’ns a"},
    "nav_1": {
        "en": "About us",
        "es": "Quiénes somos",
        "cat": "Sobre nosaltres"
    },
    "nav_2": {
        "en": "Projects",
        "es": "Proyectos",
        "cat": "Projectes"
    },
    "nav_3": {
        "en": "Why us",
        "es": "Por qué nosotros",
        "cat": "Per què nosaltres"
    },
    "nav_4": {
        "en": "Contact",
        "es": "Contacto",
        "cat": "Contacte"
    },
    "nav_1_1": {
        "en": `About us`,
        "es": `Quiénes somos`,
        "cat": `Sobre nosaltres`
    },
    "nav_2_1": {
        "en": `Projects`,
        "es": `Proyectos`,
        "cat": `Projectes`
    },
    "nav_3_1": {
        "en": `Why us`,
        "es": `Por qué nosotros`,
        "cat": `Per què nosaltres`
    },
    "nav_4_1": {
        "en": "Contact",
        "es": "Contacto",
        "cat": "Contacte"
    },
    "change_lang": {
        "en": "EN",
        "es": "ES",
        "cat": "CAT"
    },
    "nav_lang": {
        "en": "Language ▾",
        "es": "Idioma ▾",
        "cat": "Idioma ▾"
    },
};

const projectDescriptions = {
    "mini": {
        "cat": "Alguns objectes neixen d’una necessitat. D’altres, d’una idea. KYSEN neix de la memòria: d’una manera d’entendre la matèria vinculada a la química i de la voluntat de descobrir què conforma tot allò que ens envolta.\n\nOxigen, alumini i silici. Tres elements essencials traduïts en forma, estructura i vidre. A KYSEN Forma Mini, l’oxigen inspira una geometria elemental: dos cossos circulars units per una estructura mínima. El vitrall introdueix el color i filtra la llum, mentre l’alumini sosté el conjunt.\n\nUna petita làmpada articulada en què cada element conserva la seva funció i la forma queda reduïda a l’essencial.",
        "es": "Algunos objetos nacen de una necesidad. Otros, de una idea. KYSEN nace de la memoria: de una manera de entender la materia vinculada a la química y de la voluntad de descubrir qué conforma todo aquello que nos rodea.\n\nOxígeno, aluminio y silicio. Tres elementos esenciales traducidos en forma, estructura y vidrio. En KYSEN Forma Mini, el oxígeno inspira una geometría elemental: dos cuerpos circulares unidos por una estructura mínima. La vidriera introduce el color y filtra la luz, mientras el aluminio sostiene el conjunto.\n\nUna pequeña lámpara articulada en la que cada elemento conserva su función y la forma queda reducida a lo esencial.",
        "en": "Some objects are born from necessity. Others, from an idea. KYSEN is born from memory: from a way of understanding matter shaped by chemistry and by a desire to discover what makes up everything around us.\n\nOxygen, aluminium and silicon. Three essential elements translated into form, structure and glass. In KYSEN Forma Mini, oxygen inspires an elemental geometry: two circular bodies connected by a minimal structure. Stained glass introduces colour and filters the light, while aluminium supports the composition.\n\nA small articulated lamp in which every element retains its function and the form is reduced to its essentials."
    },
    "wall": {
        "cat": "KYSEN Forma Wall parteix de l’alumini com a material estructural. La seva geometria pren com a referència un ordre elemental i el transforma en una composició que s’estén sobre el pla.\n\nEl tub corbat construeix la forma amb un gest continu, mentre el vitrall hi introdueix una presència més orgànica i artesanal. La llum apareix entre tots dos: metall i vidre, precisió i irregularitat, indústria i ofici.\n\nUna peça de paret que no busca ocupar l’espai, sinó dibuixar-lo.",
        "es": "KYSEN Forma Wall parte del aluminio como material estructural. Su geometría toma como referencia un orden elemental y lo transforma en una composición que se extiende sobre el plano.\n\nEl tubo curvado construye la forma mediante un gesto continuo, mientras la vidriera introduce una presencia más orgánica y artesanal. La luz aparece entre ambos: metal y vidrio, precisión e irregularidad, industria y oficio.\n\nUna pieza de pared que no busca ocupar el espacio, sino dibujarlo.",
        "en": "KYSEN Forma Wall begins with aluminium as a structural material. Its geometry draws on an elemental order and transforms it into a composition that extends across the plane.\n\nThe curved tube builds the form through a continuous gesture, while stained glass introduces a more organic and handcrafted presence. Light emerges between the two: metal and glass, precision and irregularity, industry and craft.\n\nA wall light designed not to occupy space, but to draw it."
    },
    "floor": {
        "cat": "KYSEN Forma Floor trasllada el llenguatge de la col·lecció a una escala més arquitectònica. Una línia d’alumini s’eleva des del terra i articula llum, estructura i vitrall en una composició vertical.\n\nEl silici, present en la composició del vidre, remet a la matèria que transforma la llum. La precisió de l’estructura metàl·lica contrasta amb la textura i les petites variacions del treball artesanal, revelant el color a mesura que la llum travessa la peça.\n\nMés que sostenir una font de llum, l’estructura construeix una presència dins l’espai.",
        "es": "KYSEN Forma Floor traslada el lenguaje de la colección a una escala más arquitectónica. Una línea de aluminio se eleva desde el suelo y articula luz, estructura y vidriera en una composición vertical.\n\nEl silicio, presente en la composición del vidrio, remite a la materia que transforma la luz. La precisión de la estructura metálica contrasta con la textura y las pequeñas variaciones del trabajo artesanal, revelando el color a medida que la luz atraviesa la pieza.\n\nMás que sostener una fuente de luz, la estructura construye una presencia en el espacio.",
        "en": "KYSEN Forma Floor brings the language of the collection to a more architectural scale. A line of aluminium rises from the floor, bringing light, structure and stained glass together in a vertical composition.\n\nSilicon, present in the composition of glass, evokes the matter through which light is transformed. The precision of the metal structure contrasts with the texture and subtle variations of craftsmanship, revealing colour as light passes through the piece.\n\nMore than supporting a source of light, the structure creates a presence within the space."
    },
    "ceiling": {
        "cat": "La llum neix d’un punt. S’estén. S’expandeix. I la forma la segueix.\n\nKYSEN Forma Ceiling tradueix aquest moviment en una estructura suspesa. Els tubs d’alumini dibuixen la trajectòria de la llum des del sostre fins que es troba amb la matèria: el vitrall.\n\nLa geometria deixa de ser només estructura i esdevé representació del recorregut de la llum. Metall, vidre i buit construeixen una peça lleugera que ocupa l’espai sense tancar-lo.\n\nLa llum esdevé forma.",
        "es": "La luz nace de un punto. Se extiende. Se expande. Y la forma la sigue.\n\nKYSEN Forma Ceiling traduce este movimiento en una estructura suspendida. Los tubos de aluminio dibujan la trayectoria de la luz desde el techo hasta encontrarse con la materia: la vidriera.\n\nLa geometría deja de ser únicamente estructura y se convierte en una representación del recorrido de la luz. Metal, vidrio y vacío construyen una pieza ligera que ocupa el espacio sin cerrarlo.\n\nLa luz se convierte en forma.",
        "en": "Light begins at a point. It extends. It expands. And form follows.\n\nKYSEN Forma Ceiling translates this movement into a suspended structure. Aluminium tubes trace the path of light from the ceiling until it encounters matter: stained glass.\n\nGeometry is no longer merely structural; it becomes a representation of light moving through space. Metal, glass and void come together in a lightweight piece that occupies space without enclosing it.\n\nLight becomes form."
    }
};

function checkPagePathName() {
    if (currentPathName.endsWith("index.html") || currentPathName === "/" || currentPathName.endsWith("/")) {
        currentTextObject = homePage;
    } else if (document.body.dataset.project && projectDescriptions[document.body.dataset.project]) {
        currentTextObject = { ...projectsPage, projects_description: projectDescriptions[document.body.dataset.project] };
    } else if (currentPathName.endsWith("why_us.html")) {
        currentTextObject = whyUsPage;
    } else if (currentPathName.endsWith("contact.html")) {
        currentTextObject = contactPage;
    } else {
        currentTextObject = homePage;
    }
}

checkPagePathName();

function changeLanguage() {
    document.documentElement.lang = currentLang === "cat" ? "ca" : currentLang;
    for (const key in currentTextObject) {
        const elements = document.querySelectorAll(`[data-lang="${key}"]`);
        for (const element of elements) {
        triggerAnimation(element);
        if (element) { 
            element.textContent = currentTextObject[key][currentLang] ?? currentTextObject[key].cat;
        }
        }
    }
}
function triggerAnimation(el) {
    if (!el) return;
    if (el.closest('.gallery-item, .project_title, .project_description') || el.matches('[data-lang="footer_contact_intro"]')) {
        el.style.animation = 'none';
        el.style.opacity = '1';
        return;
    }
    el.style.animation = 'none';      // Сбрасываем
    el.offsetHeight;                  // Трюк для принудительной перерисовки (reflow)
    el.style.animation = 'slideUp 0.5s ease-out forwards'; // Запускаем заново
}
changeLanguage();

langButtons.forEach((btn => {
    btn.addEventListener("click", (event) => {
        currentLang = event.target.dataset.btn;
        localStorage.setItem("language",  event.target.dataset.btn);
        resetActiveClass(langButtons, "header__btn__active");
        btn.classList.add("header__btn__active");
        changeLanguage();
    })
    }));  

function resetActiveClass(arr, activeClass) {
    arr.forEach((elem) => {
        elem.classList.remove(activeClass);
    });}

function checkActiveButton() {
    switch (currentLang) {
        case "en":
            document.querySelector(`[data-btn="en"]`).classList.add("header__btn__active");
            break;
        case "es":
            document.querySelector(`[data-btn="es"]`).classList.add("header__btn__active");
            break;
        case "cat":
            document.querySelector(`[data-btn="cat"]`).classList.add("header__btn__active");
            break;
        default:
            document.querySelector(`[data-btn="cat"]`).classList.add("header__btn__active");
            break;
    }
}
checkActiveButton();

function checkBrowserLanguage() {
    const navLang = navigator.language.slice(0, 2).toLocaleLowerCase    ();
    const result  = allLangs.some(elem => {
        return elem === navLang;
    })
    if (result) {
        return navLang;
    }
}   
console.log("check",checkBrowserLanguage());