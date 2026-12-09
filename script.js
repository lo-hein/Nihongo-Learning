
// Get the homepage sections
const homeSection = document.getElementById("home");
const categoriesSection = document.getElementById("categories");

// Get the learning sections
const hiraganaSection = document.getElementById("hiragana-learning");
const katakanaSection = document.getElementById("katakana-learning");

// Get the category cards
const hiraganaCard = document.getElementById("hiragana");
const katakanaCard = document.getElementById("katakana");

// Get the back buttons
const hiraganaBack = document.getElementById("hiragana-back");
const katakanaBack = document.getElementById("katakana-back");


// Function to open a learning section
function openLearningSection(section) {

    homeSection.style.display = "none";
    categoriesSection.style.display = "none";

    hiraganaSection.style.display = "none";
    katakanaSection.style.display = "none";

    section.style.display = "block";
}


// Open Hiragana
hiraganaCard.addEventListener("click", function () {
    openLearningSection(hiraganaSection);
});

// Open Katakana
katakanaCard.addEventListener("click", function () {
    openLearningSection(katakanaSection);
});


// Function to return to the homepage
function goHome() {

    homeSection.style.display = "block";
    categoriesSection.style.display = "block";

    hiraganaSection.style.display = "none";
    katakanaSection.style.display = "none";
}

// Back buttons
hiraganaBack.addEventListener("click", goHome);
katakanaBack.addEventListener("click", goHome);


// HIRAGANA DATA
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


// KATAKANA DATA
const katakanaData = {
    "ア": { pronunciation: "a", example: "アイス - ice cream" },
    "イ": { pronunciation: "i", example: "イタリア - Italy" },
    "ウ": { pronunciation: "u", example: "ウール - wool" },
    "エ": { pronunciation: "e", example: "エア - air" },
    "オ": { pronunciation: "o", example: "オレンジ - orange" },

    "カ": { pronunciation: "ka", example: "カメラ - camera" },
    "キ": { pronunciation: "ki", example: "キウイ - kiwi" },
    "ク": { pronunciation: "ku", example: "クラス - class" },
    "ケ": { pronunciation: "ke", example: "ケーキ - cake" },
    "コ": { pronunciation: "ko", example: "コーヒー - coffee" },

    "サ": { pronunciation: "sa", example: "サラダ - salad" },
    "シ": { pronunciation: "shi", example: "シール - sticker" },
    "ス": { pronunciation: "su", example: "スープ - soup" },
    "セ": { pronunciation: "se", example: "セーター - sweater" },
    "ソ": { pronunciation: "so", example: "ソファ - sofa" },

    "タ": { pronunciation: "ta", example: "タクシー - taxi" },
    "チ": { pronunciation: "chi", example: "チーズ - cheese" },
    "ツ": { pronunciation: "tsu", example: "ツアー - tour" },
    "テ": { pronunciation: "te", example: "テスト - test" },
    "ト": { pronunciation: "to", example: "トマト - tomato" },

    "ナ": { pronunciation: "na", example: "ナイフ - knife" },
    "ニ": { pronunciation: "ni", example: "ニュース - news" },
    "ヌ": { pronunciation: "nu", example: "ヌードル - noodle" },
    "ネ": { pronunciation: "ne", example: "ネクタイ - necktie" },
    "ノ": { pronunciation: "no", example: "ノート - notebook" },

    "ハ": { pronunciation: "ha", example: "ハンバーガー - hamburger" },
    "ヒ": { pronunciation: "hi", example: "ヒーター - heater" },
    "フ": { pronunciation: "fu", example: "フォーク - fork" },
    "ヘ": { pronunciation: "he", example: "ヘルメット - helmet" },
    "ホ": { pronunciation: "ho", example: "ホテル - hotel" },

    "マ": { pronunciation: "ma", example: "マンガ - manga" },
    "ミ": { pronunciation: "mi", example: "ミルク - milk" },
    "ム": { pronunciation: "mu", example: "ムード - mood" },
    "メ": { pronunciation: "me", example: "メニュー - menu" },
    "モ": { pronunciation: "mo", example: "モデル - model" },

    "ヤ": { pronunciation: "ya", example: "ヤード - yard" },
    "ユ": { pronunciation: "yu", example: "ユニット - unit" },
    "ヨ": { pronunciation: "yo", example: "ヨーグルト - yoghurt" },

    "ラ": { pronunciation: "ra", example: "ラジオ - radio" },
    "リ": { pronunciation: "ri", example: "リモコン - remote control" },
    "ル": { pronunciation: "ru", example: "ルール - rule" },
    "レ": { pronunciation: "re", example: "レストラン - restaurant" },
    "ロ": { pronunciation: "ro", example: "ロボット - robot" },

    "ワ": { pronunciation: "wa", example: "ワイン - wine" },
    "ヲ": { pronunciation: "wo", example: "ヲ - rarely used particle" },
    "ン": { pronunciation: "n", example: "パン - bread (contains ン)" }
};


// FUNCTION TO CREATE CHARACTER CARDS
function createCharacterCards(data, containerId, titleId, pronunciationId, exampleId) {

    const container = document.getElementById(containerId);
    const title = document.getElementById(titleId);
    const pronunciation = document.getElementById(pronunciationId);
    const example = document.getElementById(exampleId);

    Object.keys(data).forEach(function (character) {

        // Create a card
        const card = document.createElement("div");

        card.classList.add("character-card");

        card.innerHTML = `<h3>${character}</h3>`;

        // Make the card clickable
        card.addEventListener("click", function () {

            const information = data[character];

            title.textContent = character;

            pronunciation.textContent =
                "Pronunciation: " + information.pronunciation;

            example.textContent =
                "Example: " + information.example;
        });

        // Add the card to the page
        container.appendChild(card);
    });
}


// Create all Hiragana cards
createCharacterCards(
    hiraganaData,
    "hiragana-container",
    "hiragana-title",
    "hiragana-pronunciation",
    "hiragana-example"
);

// Create all Katakana cards
createCharacterCards(
    katakanaData,
    "katakana-container",
    "katakana-title",
    "katakana-pronunciation",
    "katakana-example"
);
