/**
 * SPUTNIK 1 - INTERACTIVE LOGIC & DOM MANIPULATION
 * Pure Native JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. HISTORICAL DATASET (ARRAY OF OBJECTS)
       ========================================================================== */
    const sputnikMilestones = [
        {
            id: 1,
            year: '1954 - 1956',
            title: 'Desarrollo Inicial y el Cohete R-7',
            summary: 'Serguéi Koroliov propone oficialmente la creación de un satélite artificial puesto en órbita mediante el misil balístico R-7.',
            fullDescription: 'En 1954, el ingeniero jefe Serguéi Koroliov presentó la propuesta formal al gobierno soviético para poner un satélite en órbita alrededor de la Tierra. El proyecto fue concebido originalmente como un gran laboratorio científico ("Objeto D"), pero debido a retrasos en su complejidad, se decidió fabricar una versión más simple, ligera y rápida: el Sputnik 1 (o "Prosteishiy Sputnik", Satélite Simple).',
            quote: 'Un objeto pequeño puede cambiar la percepción completa de la capacidad tecnológica humana.',
            author: 'Serguéi Koroliov',
            badge: 'DISEÑO TECNOLÓGICO'
        },
        {
            id: 2,
            year: '4 de Octubre de 1957',
            title: 'Lanzamiento Histórico desde Baikonur',
            summary: 'A las 22:28 MSK, el cohete R-7 despega exitosamente y coloca al Sputnik 1 en órbita terrestre baja.',
            fullDescription: 'El satélite fue puesto en órbita a una altitud máxima de 939 kilómetros (apogeo) y 215 kilómetros (perigeo). Transcurridos escasos minutos tras la separación del cohete propulsor, los transmisores internos de radio se activaron automáticamente, emitiendo por primera vez el histórico sonido "bip-bip" captado en la Tierra.',
            quote: 'Su sonido no era solo una señal de radio; era la voz del albor de una nueva era.',
            author: 'Registro de la Misión Soviética',
            badge: 'DESPEGUE Y ÓRBITA'
        },
        {
            id: 3,
            year: 'Octubre - Noviembre 1957',
            title: 'Transmisión de Telemetría e Impacto Global',
            summary: 'Durante 22 días, las baterías alimentaron los transmisores enviando datos sobre la temperatura y la ionosfera.',
            fullDescription: 'Los transmisores de radio funcionaron continuamente durante tres semanas hasta que las baterías de zinc-plata se agotaron el 26 de octubre de 1957. Durante este tiempo, científicos de todo el mundo rastrearon la trayectoria del satélite analizando la densidad del aire en la órbita superior y la propagación de ondas electromagnéticas.',
            quote: 'El mundo entero escuchó asombrado el ritmo constante emitido desde el espacio exterior.',
            author: 'Prensa Internacional de 1957',
            badge: 'CIENCIA EN ÓRBITA'
        },
        {
            id: 4,
            year: '4 de Enero de 1958',
            title: 'Reingreso a la Atmósfera y Legado',
            summary: 'Tras 92 días y 1,440 órbitas completadas, Sputnik 1 se desintegra de forma segura al reingresar a la atmósfera.',
            fullDescription: 'Después de haber recorrido más de 70 millones de kilómetros en su viaje espacial, la órbita del Sputnik 1 decayó hasta reingresar en la atmósfera terrestre, quemándose por completo sobre el Océano Atlántico. Su éxito condujo directamente a la creación de la NASA en Estados Unidos en 1958 y abrió las puertas a las misiones tripuladas.',
            quote: 'Sputnik 1 permaneció poco tiempo en el cielo, pero abrió el camino a las estrellas para siempre.',
            author: 'Historia Científica',
            badge: 'REINGRESO Y LEGADO'
        }
    ];

    /* ==========================================================================
       2. ANATOMY COMPONENTS SPECIFICATIONS DATASET
       ========================================================================== */
    const componentSpecs = {
        antenas: {
            title: '1. Antenas Whip Externas',
            desc: '4 antenas metálicas articuladas (de 2.4 a 2.9 metros de largo) desplegadas en ángulos de 35 grados para garantizar una transmisión constante sin importar la rotación.',
            specs: {
                'Longitud': '2.4m y 2.9m',
                'Material': 'Aleación Metálica Flex',
                'Frecuencias': '20.005 / 40.002 MHz',
                'Ángulo': '35° respecto al eje'
            }
        },
        cubierta: {
            title: '2. Esfera Hermética de Aluminio',
            desc: 'Carcasa esférica pulida compuesta por dos hemisferios de aleación de aluminio-magnesio-titanio (AMG6T), altísimamente pulida a espejo para reflejar los rayos solares y controlar el calor.',
            specs: {
                'Diámetro': '58.0 cm',
                'Grosor': '2.0 mm',
                'Presión Interna': '1.3 atm (Nitrógeno)',
                'Acabado': 'Pulido Espejo'
            }
        },
        transmisor: {
            title: '3. Transmisor de Radio y Sensores',
            desc: 'Bloque de transmisor radioeléctrico de 1 vatio operado por tubos de vacío que emitía impulsos constantes alternados de 0.4 segundos.',
            specs: {
                'Potencia': '1 W',
                'Señal': 'Bip-Bip modulado',
                'Sensores': 'Presión y Temperatura',
                'Masa Bloque': '13.9 kg'
            }
        },
        baterias: {
            title: '4. Bloque de Baterías de Zinc-Plata',
            desc: 'Tres baterías integradas de óxido de plata y zinc que ocupaban la mayor parte del espacio y peso interno, diseñadas para alimentar el equipo durante 3 semanas.',
            specs: {
                'Tipo': 'Zinc-Plata',
                'Peso Baterías': '51.0 kg (60% del total)',
                'Autonomía': '22 días contínuos',
                'Voltaje': 'Variable en bloques'
            }
        }
    };

    /* ==========================================================================
       3. DOM ELEMENTS SELECTION
       ========================================================================== */
    const timelineContainer = document.getElementById('timeline-events-container');
    const modal = document.getElementById('info-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalBadge = document.getElementById('modal-badge');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-description');
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    
    const hotspots = document.querySelectorAll('.hotspot');
    const componentTitle = document.getElementById('component-title');
    const componentDesc = document.getElementById('component-desc');
    const componentSpecsContainer = document.getElementById('component-specs');
    
    const audioToggleHeaderBtn = document.getElementById('audio-toggle-btn');
    const playSoundBarBtn = document.getElementById('play-sound-bar-btn');
    const soundStatusDesc = document.getElementById('sound-status-desc');

    /* ==========================================================================
       4. RENDER TIMELINE EVENTS DYNAMICALLY
       ========================================================================== */
    function renderTimeline() {
        timelineContainer.innerHTML = '';
        sputnikMilestones.forEach(item => {
            const card = document.createElement('article');
            card.className = 'timeline-item';
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.innerHTML = `
                <div class="timeline-header">
                    <span class="timeline-date">${item.year}</span>
                    <span class="section-tag">${item.badge}</span>
                </div>
                <h3 class="timeline-title">${item.title}</h3>
                <p class="timeline-preview">${item.summary}</p>
            `;
            card.addEventListener('click', () => openModal(item));
            card.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    openModal(item);
                }
            });
            timelineContainer.appendChild(card);
        });
    }

    /* ==========================================================================
       5. MODAL WINDOW LOGIC
       ========================================================================== */
    function openModal(data) {
        modalBadge.textContent = data.badge;
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.fullDescription;
        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `— ${data.author}`;
        
        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
    }

    function closeModal() {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
    }

    modalCloseBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    /* ==========================================================================
       6. ANATOMY HOTSPOTS INTERACTIVITY
       ========================================================================== */
    function selectComponent(key) {
        const data = componentSpecs[key];
        if (!data) return;

        hotspots.forEach(hp => {
            if (hp.getAttribute('data-component') === key) {
                hp.classList.add('active');
            } else {
                hp.classList.remove('active');
            }
        });

        componentTitle.textContent = data.title;
        componentDesc.textContent = data.desc;
        
        componentSpecsContainer.innerHTML = '';
        Object.entries(data.specs).forEach(([label, val]) => {
            const specDiv = document.createElement('div');
            specDiv.className = 'spec-item';
            specDiv.innerHTML = `<span>${label}</span><strong>${val}</strong>`;
            componentSpecsContainer.appendChild(specDiv);
        });
    }

    hotspots.forEach(hp => {
        hp.addEventListener('click', () => {
            const key = hp.getAttribute('data-component');
            selectComponent(key);
        });
    });

    // Select default component on load
    selectComponent('cubierta');

    /* ==========================================================================
       7. WEB AUDIO API - SPUTNIK BEEP SIGNAL SYNTHESIZER
       ========================================================================== */
    let audioCtx = null;
    let isPlayingAudio = false;
    let intervalId = null;

    function playBeep() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        // Sputnik beep was centered around 1000Hz audio tone pulse modulated from 20MHz carrier
        osc.type = 'sine';
        osc.frequency.setValueAtTime(960, audioCtx.currentTime);

        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.35);
    }

    function toggleAudioSignal() {
        if (isPlayingAudio) {
            clearInterval(intervalId);
            isPlayingAudio = false;
            playSoundBarBtn.textContent = '▶ Reproducir Bip-Bip';
            soundStatusDesc.textContent = 'Simulación pausada';
            audioToggleHeaderBtn.classList.remove('active');
        } else {
            isPlayingAudio = true;
            playSoundBarBtn.textContent = '⏹ Detener Señal';
            soundStatusDesc.textContent = 'Emitiendo pulsos de radio en 20.005 MHz (Simulado)';
            audioToggleHeaderBtn.classList.add('active');
            
            playBeep();
            intervalId = setInterval(playBeep, 700);
        }
    }

    playSoundBarBtn.addEventListener('click', toggleAudioSignal);
    audioToggleHeaderBtn.addEventListener('click', toggleAudioSignal);

    /* Initialize Timeline */
    renderTimeline();
});
