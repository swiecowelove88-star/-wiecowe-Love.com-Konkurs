// List of participants
const participants = [
    "Lena Sulikowska", "Jagoda Natanek", "Martyna Staś", "Ewelina Bendyk", "Sylwia Góral",
    "Dorota Sycha", "Paulina Karolinka", "Bożenka Krzeptowska", "Maria Kazimierz Moździerz",
    "Margaretta Jańczak-Zarycka", "Małgorzata Hendzel", "Joanna Sikora", "Monika Piniecka",
    "Małgorzata Witek", "Iza Szmajda", "Halina Wieczorek-Prokop", "Urszula Damas Jaskuła",
    "Patrycja Karasińska", "Magdalena Ewa Kozioł", "Natalia Politowska", "Elcia Dz",
    "Martynka Łaš", "Anula Anulka", "Beata Szczawińska", "Kazimierz Moździerz", "Antonina HAnna",
    "Monika Kaczor", "Marzenka Lipiec", "Lidia Wawrzyniak", "J-a K-a", "Renata Kalita",
    "Agata Stanisław Las", "Kaska Kaska", "Maria Tomaszczak", "Wiedźma Z Piekła Rodem",
    "Janina Szymczak", "Milagross Mili", "Marta Jaroszek", "Andzelika Ratajczak", "Natalia Andrzejewska",
    "Izabela Michalska", "Weronika Rychlewska", "Malwina Łyczyńska", "Anna Biedal", "Beata Tumankiewicz",
    "Justyna Malinowska", "Natalia Waldemar Litwinowicz", "Lidka Arendt", "Danuta Puwał",
    "Malwina Przyłucka Nowak", "Weronika Andrzejewska", "Jolanta Wiąckiewicz", "Stanisława Wawrzyk",
    "Paulina Lewandowska", "Beata Szopińska", "Krysia Wilkowska", "Ewelina Sieniatycka-Pocica",
    "Katarzyna Kowalik", "Karolina Złotucha", "Halina Matuszczak", "Justyna Mrozek", "Danuta Jarnot",
    "Wiktoria Poliwoda", "Beata Beata", "Paulina Malinowska", "Emila Kejna", "Beata Szlagor Nowak",
    "MagdaLena Madeline", "Daria Rentkowska", "Rafał Sikora", "Krystyna Brodowska", "Małgorzata Łajczak",
    "Ginter Prokop", "Tomasz Ewski", "Katarzyna Reczkowska", "Krysia Bryzik", "Patrycja Ghazaryan",
    "Janina Lewandowska", "Marta Pawłowska ZosiaAlan", "Anna Gromek", "Izabella Mokrzycka",
    "Maria Ziemniak", "Dorota Wilk", "Alina Freitag", "Małgorzata Monkiewicz", "Magdalena Naklicka",
    "Anna Zbigniew Malinowscy", "Iza Maria Izka Puwał", "Małgorzata Łątka", "Grażyna Chowańska",
    "Grażyna Rozynek", "Natalia GK", "MartyŚka Martyna", "Anna Wszołek", "Viola Jóźwiaczuk",
    "Edyta Kukuła", "Patrycja Libner", "Anetta Makuch", "Ròża Kieliba", "Monika Woźniak",
    "Ewelinka S-ka", "Agnieszka Majchrzak Borkowska", "Agnieszka SuRyl", "Magdalena Lach",
    "Nikoleta Malinowska", "MarLena Górecka", "Wioletta Bała", "Monika Żubka", "Wiola Wiola",
    "Milena Talipska", "Sylwia Sylwia", "Małgorzata Kwaśna", "Daniel Dominik Naklo", "Agnieszka Mazur",
    "Wioletta Wysk", "Paulina Kobeszko", "Izabela Pyrzyńska", "Marta Dobrzyńska", "Margareta Czajkowska",
    "Monika Smolińska Zoch", "Olena Kuchina", "Gosia Gosia", "Asia Kliszewska", "Ewa Olejnik",
    "Beata Jesorska-Krzywda", "Marzena Brodzińska", "Ania Ania", "Beata Kurzawa Czarnowska",
    "Karolina Dziegielewska", "Lidia Pawlicka", "Anna Gołąb", "Ewelina Radosz", "Anna Fopka",
    "Aleksandra Friedrich", "Monika MaCzuga", "Halina Dudek", "Agnieszka Marta", "Sylwia Szymkun",
    "Elżbieta Potyra", "Katarzyna Stupiak", "Ewelina Gęszczak", "Anna Walachowska", "Katarzyna Kopydłowska",
    "Anna Kardasz", "Anna Muszyńska", "Elżbieta Górnicka", "Edwin Vega Aquino", "Anna Cieślińska",
    "Izabela Sobczak", "Aga Geschke", "Stefania Kupczak", "Kasia Radwańska", "Aneta Piotrowska",
    "Barbara Jagłowska", "Ula Ludwicka", "Agnieszka Dąbrowska", "Karolina Chyla", "Patrycja Prusicka Dęs",
    "Dorota Jelińska", "Anna Kłobut", "Anna Skibińska", "Alicja Orawiec", "Baal Magdalena",
    "Aneta Jankowska", "Bożena Jamróz", "Paulina Sol Owska", "Monika Jagodzińska Tybura",
    "Monika Januszewska", "Wiola Giża", "Paulina Ciura", "Natalia Szyszka", "Hela Staszyńska",
    "Marta Artur Swierczyńscy", "Jagoda Klimas", "Mieczysław Malinowski", "Gabriela Wioletta Głowacka",
    "Wikto Ria", "Anna Chadryś", "Ewelina Anna", "Renata Robert", "Joanna Przybyłowska",
    "Aneta Grzegorzewicz", "Agnieszka Białk", "Marta Dzedzej Wróbel", "Ewelina Sykała",
    "Kamila Wysocka", "Natalia Staruń", "Emilia Graczewska", "Paulina Dolecka", "Kinga Razniak",
    "Sylwia Rutkowska", "Sylwia Ciuszki", "Magdalena Guenther", "Agnieszka Cypel",
    "Agnieszka Wozniakowska", "Ewa Lipińska", "Ewa Kołakowska", "Zuzanna Wiola Deptusz",
    "Aldona Siwczyk", "Anna Bieńkowska", "Celina Adamczak", "Anna Bartoszewska", "Edyta Sawicka",
    "Magdalena Jaroszko", "Agnieszka Michalska", "Paulina Studenna", "Ewelina Kotas",
    "Agata Tomaszczyk", "Martyna Grabowska", "Dorota Surudo", "Marta Radomska", "Anna Świtała Kardyś",
    "Ewelina Pokropek", "Aneta Adamiec", "Agnieszka Frąckowiak", "Ewelina Paczkowska", "Alina Jeszka",
    "Kamila Paliwoda", "Barbara Kosiarska", "Agata Jeszka", "Martyna Krajna", "Zaneta Klejno",
    "Małgorzata Puławska", "Emila Chmura", "Kaśka Z-w", "Paweł Klejszmid", "Katarzyna Florek",
    "Monika Guziak", "Kinga Wyrwas", "Gabi Góralczyk", "Justyna Szyndler", "Iwona Nowakowska",
    "Joanna Jurczak", "Anna Babicka", "Nina Kurek", "Ewelina Łukasz Pawliccy", "Piotrek Kwaśniewski",
    "Magdalena Lech", "Ewelina Hocek", "Ania Wojtaś", "Kamila Młynarczyk", "Malwina Kaczmarek",
    "Paulina Neckarz", "Danuta Kuderczak", "Emilia Kaźmierczak", "Karolina Flisikowska",
    "Małgorzata Malach", "Marlena Zmuda", "Milena Jadacka", "Daga Tyburczy", "Natalcia Mała",
    "Marta Lidia Łapka", "Honorata Walczak", "Magda Nowicka", "Magdalena Ziobrowska", "Maciek Do",
    "Martyna Woźniak", "Anna Sioła", "Bogusław Agata Opielowscy", "Martyna Marchewka",
    "Elżbieta Zemła Czekajska", "Natalia Kosek", "Ewelina Bedryj", "Aneta Kopczyńska",
    "Agnieszka Malik", "Joanna Bedus", "Marta Majdan", "Iwona Błaszczyk", "Anna Kołodziej",
    "Marta Nawrocka", "Aleksandra Zaleszczyk", "Grażyna Dróżyńska-Boyke", "Agnieszka Zięba",
    "Anna Widlarz", "Danusia Kujawska", "Anna Dybka", "Monika Zając Stefanowska", "Agata Helbig",
    "Aleksandra Trzaskoś", "Maja Andrzejewska", "Małgorzata Duchnowska", "Iwona Zatorska",
    "Wiktoria Bomba", "Paulina Sokół", "Romana Majewska", "Dominika Sugier", "Agnieszka Osiecka",
    "Ewe Lina", "Dominika Gromek", "Dorota Antonowicz-Rodak", "Kasia Ołów", "Danuta Barnat",
    "Marzenka Jabłońska", "Kasia Lis", "Magda Rozenek", "Ewelina Żankowska-Cieciera",
    "Grażyna Łabisz", "Anna Kuśmierek", "Karolina Woźniak", "Polinezja Rendycz", "Patrycja Bieruta",
    "Monika Ewa Plona", "Katarzyna Parat", "Daria Jaguś", "Agnieszka Lewandowska", "Daria Czapla",
    "Olka Barnat", "Martyna Gierzkowska", "Marlena Adamska", "Ilona Karwot-Nieużyła",
    "Wioleta Kostecka", "Patrycja J-ka", "Marta Kozłowska", "Agnieszka Jachacz", "Joanna Chmyzińska",
    "Monika Gręda", "Nikola Przychodna", "Ania Dudkowiak", "Jagoda Podhorodecka", "Dominika Dzwonkowska",
    "Zofia Banasczak", "Edyta Łakomska", "Julia Jarmuszczak", "Monika Mika", "Lena Chroł",
    "Paulina Nogal", "Karo Lina", "Agnieszka Cesia Pióro", "Halinka De", "Juli Ta",
    "Weronika Sara Kulik", "Emilia Augustyniak", "Anna Murawska", "Joanna Klusek", "Anna Munder",
    "Karolina Zbierska", "Joanna Czardyban", "Urszula Dolecka", "Anna Michalska", "Magdalena Zajączkowska",
    "Beata Wąsik", "Justyna Stradomska", "Monika Wawrzyniak", "Gabriela Sobierajewicz", "Ania Ba",
    "Izabela Kisman", "Majka Wojcik", "Anna Staniak", "Anita Ratajczak-Ostrowska", "Iwona Pietryszyn",
    "Anna Bańdur", "Ania Jankowska", "Agnieszka Urbańska", "Ewa Trojanowska", "Paulina Gibek",
    "Ania Lewandowska", "Monika Marta Pawłowska", "Monia Klejszmid", "Anna Maćkiewicz", "Anna Bluszcz",
    "Monika Bogusz", "Sylwia Frąckiewicz", "Sylwia Ogłaza", "Karolina Kaźmierczak", "Patrycja Kardasz",
    "Agata Szurgot", "Anna Ghazaryan", "Nina Bochenek", "Magdalena Ober", "Tamara Jaskiewicz",
    "Paulina Mianowska", "Bernadeta Pawłowska", "Ilona Bąk", "Aleksandra Kruczek", "Monika Pawlowska",
    "Iwona Liboska", "Plik Martin", "Paulina Igorek", "Agata Organiak", "Aldona Różowicz",
    "Karolina N-na", "Kasia Rutkowska", "Agnieszka Peciak", "Iza Mijas", "Monika Karpik",
    "Anna Krzysztof Czopka", "Katarzyna Cieślińska", "Honorata Zimnoch", "Joa Marta Joanna",
    "Justyna Polasińska Rowicka", "Gabriela Kulawiak", "Marlena Walter", "Ange La", "Ewelina Stróżyńska",
    "Aneta Kloc", "Nikolitka Tyburczy", "Ewelina Adamkiewicz", "Ewelina Mosiolek", "Judyta Wielgat",
    "Maru Limonka", "Sylwia Maria Puwał", "Agata Maciejewska", "Katarzyna Nadolska", "Małgorzata Kowalkowska",
    "Stasia Rogacewicz", "Paulina Gąsiorowska", "Agata Polkowska", "Magdalena Izabela Sobczak",
    "Katarzyna Olejniczak", "Kinga Gościniak", "Amelia Kobos", "Monika Łukasz", "Małgorzata Zielińska",
    "Agnieszka Zalewska", "Dagmara Wietrzynska", "Kamila Nowacka", "Małgorzata Michalak", "Mariusz Prażmo",
    "Renata Rybacka Grajkowska", "Ewelina Laskowska", "Lukasmarcysia Lelitoo", "Iwona Furmanek",
    "Natalia Wolszleger", "Marta Leszczyńska", "Wioleta Kaczmarek", "Izabela Dąbrowska", "Asia Walczyk",
    "Joanna Tomasz Gruszka", "Marzena Domalewska", "Dorota Szybiak", "Monika Nowińska", "Edyta Staszek",
    "Agata Byczkiewicz", "Magdalena Marszałek", "Krystyna Poneta", "Dorota Włodarczyk", "Agnieszka Mendelewska",
    "Agata Blicharska", "Danuta Mamczur", "Edyta Paturaj", "Żaneta Woźniak", "Katarzyna Lisowska",
    "Krystyna Weronika Korzan", "Zenobia Sedzimir", "Paulina Kędzierska-Piasecka", "Karolina Kaliszewska",
    "Karolina Iwanicka", "Karolina Krauza", "Amanda Kaliszewska", "Paulina Brzezowska", "Agnieszka Pietrzak",
    "Beata Cyboroń", "Paulina Polit", "Ilona Kaczmarek", "Maria Filas", "Michalina Kuchcik",
    "Agnieszka Kowalczuk", "Agnie Sia", "Daria Strączewska", "Patrycja Marchewka", "Monika Urbanska",
    "Wioletta Pestka-Józefiok", "Malvina Lukaszewicz", "Ewa Dojlida", "Sylwia Tałaj", "Patrycja Przybylska",
    "Grażyna Graczyk", "Karina Kuciak Kotolińska", "Monika Oliwia Tyska", "Roksana Magdalena Komasa",
    "Wiesia Melonek", "Beata Sandra Gal", "Ewa Fecko", "Izabela Piotrowska", "Kinga Ostrowska",
    "Izabela Rostkowska", "Madziulka Madziulka", "Michal Pluta", "Hanna Hania", "Renata Karbownik",
    "Aneta Florczyk", "Jolanta Znaj", "Katarzyna Markowska", "Patrycja Potrzeszcz", "Violetta Kurkowska",
    "Marlena Pluta", "Mirella Szymczak", "Anka AP", "Patrycja Feliksiak", "Kasia Wiki",
    "Marta Gawęda Keklak", "Paulina Pluta", "Sabina Wyderka", "Bogumiła Błaszczyk", "Teresa Suwald",
    "Iga Mikołajczuk", "Beata Gendera", "Danusia Kopec", "Magda Bank", "Zuzanna Knapik",
    "Agnieszka Rutkowska", "Aneta Głowacka", "Anna Rutkowska", "Kasia Kulczyńska", "Aneta Stalinska",
    "Ewa Gie", "Natalia Kołczyk", "Ewa Tyburczy", "Kasia Talaga", "Martyna Wójcik", "Małgorzata Dębska",
    "Angelika Agnieszka Kraszkiewicz", "Julia Dudzik", "Katarzyna Grzelak", "Patrycja Kaczmarek",
    "Maria Paulina Sobiechowska", "Justyna Wend", "Agnieszka Kuźma", "Grażyna Bobrowska",
    "Ewelina Kotermańska", "Jadwiga Kasia Wierzba", "Magdalena Glowacka", "Zuzia Popiołek",
    "Barbara Danielska", "Zofia Banasczak", "Ewelina Gostomska-Kuniszewska", "Gabriela Jakubczyk",
    "Paulina Janik", "Magdalena Krasoń Bryła", "Adam Rutkowski", "Nikolcia Dąbrowska",
    "Edyta Kołodziejczyk", "Paulina Stengierska", "Wiktoria Czajkowska-Kotowicz",
    "Ewa Makowka"  // Added the requested name
];

// Get DOM elements
const spinnerReel = document.getElementById('spinner-reel');
const spinButton = document.getElementById('spin-button');
const winnerDisplay = document.getElementById('winner-display');
const winnerName = document.getElementById('winner-name');
const confettiContainer = document.getElementById('confetti-container');

let isSpinning = false;
let selectedParticipant = null;
let animationFrameId = null;
let startTime = null;
let startPosition = 0;
let currentPosition = 0;
let targetPosition = 0;
let animationDuration = 15000; // 15 seconds total animation time

// Rarity levels with corresponding colors (candy-themed)
const rarities = [
    { name: 'common', colorClass: 'rarity-common' },
    { name: 'uncommon', colorClass: 'rarity-uncommon' },
    { name: 'rare', colorClass: 'rarity-rare' },
    { name: 'mythic', colorClass: 'rarity-mythic' },
    { name: 'legendary', colorClass: 'rarity-legendary' }
];

// Function to shuffle array randomly
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Create spinner cards
function createSpinnerCards() {
    // Clear existing cards
    spinnerReel.innerHTML = '';
    
    // Create cards with randomized names for smoother animation
    // We create more cards to ensure smooth infinite scrolling
    const totalCards = 600; // Increased number of cards for even longer animation
    const randomizedParticipants = shuffleArray(participants);
    
    // Store the randomized participants and their indices for later reference
    window.spinnerData = {
        participants: randomizedParticipants,
        cardMap: {} // Map to store card index by participant name
    };
    
    for (let i = 0; i < totalCards; i++) {
        const participantIndex = i % randomizedParticipants.length;
        const participant = randomizedParticipants[participantIndex];
        
        // Store the first occurrence index of each participant
        if (window.spinnerData.cardMap[participant] === undefined) {
            window.spinnerData.cardMap[participant] = i;
        }
        
        // Assign random rarity
        const rarity = rarities[Math.floor(Math.random() * rarities.length)];
        
        // Create card element
        const card = document.createElement('div');
        card.className = `spinner-card ${rarity.colorClass}`;
        
        // Create text element
        const text = document.createElement('div');
        text.className = 'spinner-card-text';
        text.textContent = participant;
        
        card.appendChild(text);
        spinnerReel.appendChild(card);
    }
}

// CS:GO style animation with continuous slowdown
function animateReel(timestamp) {
    if (!startTime) startTime = timestamp;
    
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / animationDuration, 1);
    
    // Continuous slowdown using exponential decay
    // Start very fast and continuously slow down
    if (progress < 1) {
        // Calculate position based on progress to ensure we end up exactly at the target position
        const distance = targetPosition - startPosition;
        
        // Exponential easing function for smooth deceleration
        // Using proper exponential decay that starts at 0 and ends at 1
        const easedProgress = 1 - Math.exp(-6.5 * progress);
        
        currentPosition = startPosition + (distance * easedProgress);
        
        spinnerReel.style.transform = `translateX(-${currentPosition}px)`;
        
        // Continue animation
        animationFrameId = requestAnimationFrame(animateReel);
    } else {
        // Animation complete - stop exactly at target
        currentPosition = targetPosition;
        spinnerReel.style.transform = `translateX(-${targetPosition}px)`;
        
        // Clean up and show winner
        isSpinning = false;
        spinButton.disabled = false;
        showWinner();
        return;
    }
}

// Spin the reel with CS:GO style animation
function spinReel() {
    if (isSpinning) return;
    
    isSpinning = true;
    spinButton.disabled = true;
    winnerDisplay.classList.add('hidden');
    
    // Cancel any ongoing animation
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    
    // Set start time and position for new animation
    startTime = null;
    startPosition = currentPosition; // Start from current position
    
    // Select a random participant from the randomized array
    let selectedIndex, selectedParticipant;
    if (window.spinnerData && window.spinnerData.participants) {
        selectedIndex = Math.floor(Math.random() * window.spinnerData.participants.length);
        selectedParticipant = window.spinnerData.participants[selectedIndex];
    } else {
        // Fallback to original method if spinnerData is not available
        selectedIndex = Math.floor(Math.random() * participants.length);
        selectedParticipant = participants[selectedIndex];
    }
    
    // Set the selected participant as winner
    window.selectedParticipant = selectedParticipant;
    
    // Calculate target position to stop on the selected participant
    const containerWidth = spinnerReel.parentElement.offsetWidth;
    
    // Calculate actual card width dynamically
    let cardWidth = 132; // Default fallback
    const sampleCard = document.querySelector('.spinner-card');
    if (sampleCard) {
        // Get the actual computed width including margins
        const computedStyle = window.getComputedStyle(sampleCard);
        const width = sampleCard.offsetWidth;
        const marginLeft = parseFloat(computedStyle.marginLeft);
        const marginRight = parseFloat(computedStyle.marginRight);
        cardWidth = width + marginLeft + marginRight;
    }
    
    // Get the actual index of the card in the DOM
    let cardIndex = selectedIndex;
    if (window.spinnerData && window.spinnerData.cardMap) {
        // Use the stored index if available
        cardIndex = window.spinnerData.cardMap[selectedParticipant] || selectedIndex;
    }
    
    // Calculate the position to center the selected card
    // The red marker is at the center of the container (50%)
    const centerPosition = containerWidth / 2;
    const cardCenterOffset = cardWidth / 2;
    
    // We want the selected card to be positioned exactly under the red marker
    targetPosition = cardIndex * cardWidth - centerPosition + cardCenterOffset;
    
    // Start the animation
    animationFrameId = requestAnimationFrame(animateReel);
}

// Show winner with confetti
function showWinner() {
    // Use the globally stored selected participant
    winnerName.textContent = window.selectedParticipant || selectedParticipant;
    winnerDisplay.classList.remove('hidden');
    
    // Trigger confetti effect
    triggerConfetti();
}

// Create confetti effect
function triggerConfetti() {
    // Clear previous confetti
    confettiContainer.innerHTML = '';
    
    // Create 150 confetti pieces for more dramatic effect
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        
        // Random properties
        const colors = ['#f8c6d0', '#fa8072', '#ffc0cb', '#e6e6fa', '#bdfcc9', '#ffd700'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 12 + 6;
        const left = Math.random() * 100;
        const delay = Math.random() * 3;
        const duration = Math.random() * 4 + 3;
        
        // Apply styles
        confetti.style.backgroundColor = color;
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.left = `${left}%`;
        confetti.style.top = '-10px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.opacity = Math.random() * 0.7 + 0.3;
        
        // Animation
        confetti.style.animation = `fall ${duration}s linear ${delay}s forwards`;
        
        confettiContainer.appendChild(confetti);
    }
    
    // Add CSS for animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(1080deg);
                opacity: 0;
            }
        }
        .confetti-piece {
            position: absolute;
            z-index: 1000;
        }
    `;
    document.head.appendChild(style);
}

// Initialize
createSpinnerCards();

// Event listeners
spinButton.addEventListener('click', spinReel);