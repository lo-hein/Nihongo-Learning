// Get the sections from HTML
const homeSection = document.getElementById("home");
const categoriesSection = document.getElementById("categories");
const hiraganaSection = document.getElementById("hiragana-learning");

// Get the Hiragana category card
const hiraganaCard = document.getElementById("hiragana");

// Get the back button
const backButton = document.getElementById("backButton");

// Get the character information elements
const characterTitle = document.getElementById("character-title");
const characterPronunciation = document.getElementById("character-pronunciation");
const characterExample = document.getElementById("character-example");

// Open the Hiragana learning section
hiraganaCard.addEventListener("click", function () {
    homeSection.style.display = "none";
    categoriesSection.style.display = "none";
    hiraganaSection.style.display = "block";
});

// Return to the homepage
backButton.addEventListener("click", function () {
    homeSection.style.display = "block";
    categoriesSection.style.display = "block";
    hiraganaSection.style.display = "none";
});

// Hiragana character information
const hiraganaData = {
    "あ": { pronunciation: "a", example: "あめ - rain" },
    "い": { pronunciation: "i", example: "いぬ - dog" },
    "う": { pronunciation: "u", example: "うみ - sea" },
    "え": { pronunciation: "e", example: "えき - station" },
    "お": { pronunciation: "o", example: "おに - ogre" },

    "か": { pronunciation: "ka", example: "かさ - umbrella" },
    "き": { pronunciation: "ki", example: "き - tree" },
    "く": { pronunciation: "ku", example: "くま - bear" },
    "け": { pronunciation: "ke", example: "けさ - this morning" },
    "こ": { pronunciation: "ko", example: "こえ - voice" },

    "さ": { pronunciation: "sa", example: "さかな - fish" },
    "し": { pronunciation: "shi", example: "しお - salt" },
    "す": { pronunciation: "su", example: "すし - sushi" },
    "せ": { pronunciation: "se", example: "せかい - world" },
    "そ": { pronunciation: "so", example: "そら - sky" },

    "た": { pronunciation: "ta", example: "たこ - octopus" },
    "ち": { pronunciation: "chi", example: "ちず - map" },
    "つ": { pronunciation: "tsu", example: "つき - moon" },
    "て": { pronunciation: "te", example: "て - hand" },
    "と": { pronunciation: "to", example: "とり - bird" },

    "な": { pronunciation: "na", example: "なつ - summer" },
    "に": { pronunciation: "ni", example: "にく - meat" },
    "ぬ": { pronunciation: "nu", example: "ぬの - cloth" },
    "ね": { pronunciation: "ne", example: "ねこ - cat" },
    "の": { pronunciation: "no", example: "のり - seaweed" },

    "は": { pronunciation: "ha", example: "はな - flower" },
    "ひ": { pronunciation: "hi", example: "ひ - fire" },
    "ふ": { pronunciation: "fu", example: "ふね - boat" },
    "へ": { pronunciation: "he", example: "へや - room" },
    "ほ": { pronunciation: "ho", example: "ほし - star" },

    "ま": { pronunciation: "ma", example: "まち - town" },
    "み": { pronunciation: "mi", example: "みず - water" },
    "む": { pronunciation: "mu", example: "むし - insect" },
    "め": { pronunciation: "me", example: "め - eye" },
    "も": { pronunciation: "mo", example: "もも - peach" },

    "や": { pronunciation: "ya", example: "やま - mountain" },
    "ゆ": { pronunciation: "yu", example: "ゆき - snow" },
    "よ": { pronunciation: "yo", example: "よる - night" },

    "ら": { pronunciation: "ra", example: "らいねん - next year" },
    "り": { pronunciation: "ri", example: "りんご - apple" },
    "る": { pronunciation: "ru", example: "るす - absence" },
    "れ": { pronunciation: "re", example: "れい - example" },
    "ろ": { pronunciation: "ro", example: "ろく - six" },

    "わ": { pronunciation: "wa", example: "わに - crocodile" },
    "を": { pronunciation: "wo", example: "を - object particle" },
    "ん": { pronunciation: "n", example: "ほん - book" }
};

// Get the Hiragana container
const hiraganaContainer = document.getElementById("hiragana-container");

// Create a card for every Hiragana character
Object.keys(hiraganaData).forEach(function (character) {

    const card = document.createElement("div");

    card.classList.add("hiragana-card");

    card.innerHTML = `<h3>${character}</h3>`;

    // When a character is clicked
    card.addEventListener("click", function () {

        const information = hiraganaData[character];

        characterTitle.textContent = character;

        characterPronunciation.textContent =
            "Pronunciation: " + information.pronunciation;

        characterExample.textContent =
            "Example: " + information.example;
    });

    // Add the card to the page
    hiraganaContainer.appendChild(card);
});