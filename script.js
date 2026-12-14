
/*
Kanji stroke path data adapted from KanjiVG.
Original project: https://kanjivg.tagaini.net/
Copyright Ulrich Apel and contributors.
Licensed under Creative Commons Attribution-ShareAlike 3.0.
https://creativecommons.org/licenses/by-sa/3.0/
*/

// Get the homepage sections
const homeSection = document.getElementById("home");
const categoriesSection = document.getElementById("categories");

// Get the learning sections
const hiraganaSection = document.getElementById("hiragana-learning");
const katakanaSection = document.getElementById("katakana-learning");
const vocabularySection = document.getElementById("vocabulary-learning");
const kanjiSection = document.getElementById("kanji-learning");

// Get the Kanji lesson elements
const n5Level = document.getElementById("n5-level");
const n5Lessons = document.getElementById("n5-lessons");
const n5Lesson1 = document.getElementById("n5-lesson-1");

// Get the Kanji popup elements
const kanjiPopup = document.getElementById("kanji-popup");
const kanjiClose = document.getElementById("kanji-close");

// Get the category cards
const hiraganaCard = document.getElementById("hiragana");
const katakanaCard = document.getElementById("katakana");
const vocabularyCard = document.getElementById("vocabulary");
const kanjiCard = document.getElementById("kanji");

// Get the navigation links
const hiraganaLink = document.querySelector('nav a[href="#hiragana"]');
const katakanaLink = document.querySelector('nav a[href="#katakana"]');
const vocabularyLink = document.querySelector('nav a[href="#vocabulary"]');
const kanjiLink = document.querySelector('nav a[href="#kanji"]');

console.log("Hiragana link:", hiraganaLink);
console.log("Katakana link:", katakanaLink);



// Function to open a learning section
function openLearningSection(section) {

    homeSection.style.display = "none";
    categoriesSection.style.display = "none";

    hiraganaSection.style.display = "none";
    katakanaSection.style.display = "none";
    vocabularySection.style.display = "none";
    kanjiSection.style.display = "none";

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

// Open Vocabulary
vocabularyCard.addEventListener("click", function () {
    openLearningSection(vocabularySection);
});

// Open Kanji
kanjiCard.addEventListener("click", function () {
    openLearningSection(kanjiSection);
});

// Open Hiragana from navigation
hiraganaLink.addEventListener("click", function(event) {
    event.preventDefault();
    openLearningSection(hiraganaSection);
});

// Open Katakana from navigation
katakanaLink.addEventListener("click", function(event) {
    event.preventDefault();
    openLearningSection(katakanaSection);
});

// Open Vocabulary from navigation
vocabularyLink.addEventListener("click", function(event) {
    event.preventDefault();
    openLearningSection(vocabularySection);
});

// Open Kanji from navigation
kanjiLink.addEventListener("click", function(event) {
    event.preventDefault();
    openLearningSection(kanjiSection);
});

// Show N5 lessons
n5Level.addEventListener("click", function () {
    n5Lessons.hidden = false;
});

// Open N5 Lesson 1
n5Lesson1.addEventListener("click", function () {
    currentKanjiIndex = 0;
    updateKanji();

    kanjiPopup.hidden = false;
    document.body.classList.add("kanji-open");
});

// Close Kanji popup
kanjiClose.addEventListener("click", function () {
    kanjiPopup.hidden = true;
    document.body.classList.remove("kanji-open");
});



// N5 Kanji data - Lesson 1
const n5Kanji = [
    {
        character: "一",
        meaning: "One",
        onyomi: ["イチ"],
        kunyomi: ["ひと(つ)"],
        examples: [
            { japanese: "一年", reading: "いちねん", meaning: "One year" },
            { japanese: "一つ", reading: "ひとつ", meaning: "One thing" }
        ],

       strokePaths: [
    "M11,54.25c3.19,0.62,6.25,0.75,9.73,0.5c20.64-1.5,50.39-5.12,68.58-5.24c3.6-0.02,5.77,0.24,7.57,0.49"
],

    },
    {
        character: "二",
        meaning: "Two",
        onyomi: ["ニ"],
        kunyomi: ["ふた(つ)"],
        examples: [
            { japanese: "二年", reading: "にねん", meaning: "Two years" },
            { japanese: "二つ", reading: "ふたつ", meaning: "Two things" }
        ],

strokePaths: [
    "M25.25,32.4c1.77,0.37,4.78,0.56,6.55,0.37c10.82-1.15,28.82-3.4,41.24-3.76c2.95-0.09,4.73,0.18,6.21,0.36",
    "M12,80.75c2.37,0.5,6.73,0.67,9.09,0.5c23.79-1.75,45.04-4.12,67.49-4.74c3.95-0.11,6.32,0.24,8.3,0.49"
],
    },
    {
        character: "三",
        meaning: "Three",
        onyomi: ["サン"],
        kunyomi: ["みっ(つ)"],
        examples: [
            { japanese: "三人", reading: "さんにん", meaning: "Three people" },
            { japanese: "三つ", reading: "みっつ", meaning: "Three things" }
        ],

strokePaths: [
    "M27.5,23.65c3.09,0.73,6.29,0.36,9.4,0.06c10.2-1,27-2.94,38.97-3.57c3.06-0.16,6.09-0.2,9.14,0.23",
    "M28.75,55.14c3.13,0.76,6.46,0.43,9.64,0.2c10.03-0.72,23.97-2.63,34.73-3.12c2.7-0.12,5.45-0.16,8.13,0.3",
    "M13,87.83c3.94,1.01,7.72,0.96,11.75,0.72c18.41-1.07,41.27-3.39,61.12-4.07c3.63-0.13,7.2-0.1,10.75,0.78"
],
    },
    {
        character: "四",
        meaning: "Four",
        onyomi: ["シ"],
        kunyomi: ["よん", "よっ(つ)"],
        examples: [
            { japanese: "四月", reading: "しがつ", meaning: "April" },
            { japanese: "四つ", reading: "よっつ", meaning: "Four things" }
        ],
strokePaths: [
    "M14.5,31.48c1.51,1.51,2.25,3.27,2.53,5.2c1.14,7.9,2.61,25.18,4.39,40.83c0.29,2.55,0.34,3.81,0.64,6.24",
    "M17.85,34.04c21.65-1.92,51.52-3.92,67.82-4.3c4.85-0.11,6.31,2.62,6.04,5.38c-0.9,9.02-4.17,28.29-6.41,39.62c-0.49,2.49-0.94,4.6-1.3,6.13",
    "M40.5,36c0.08,0.64,0.12,1.65-0.16,2.57c-2.22,7.3-5.1,14.55-13.35,22.68",
    "M59.75,34.25c0.8,1.05,1.44,2.29,1.49,3.92c0.11,3.62,0.05,7.05,0.05,9.89c0,6.94,0.71,7.54,9.47,7.54c4.99,0,8.86-0.72,10.25-1.72",
    "M22.73,79.32c13.77-0.57,43.64-1.8,61.18-2.08"
],
    },
    {
        character: "五",
        meaning: "Five",
        onyomi: ["ゴ"],
        kunyomi: ["いつ(つ)"],
        examples: [
            { japanese: "五分", reading: "ごふん", meaning: "Five minutes" },
            { japanese: "五つ", reading: "いつつ", meaning: "Five things" }
        ],
strokePaths: [
    "M31.75,23.15c2.8,0.67,5.54,0.42,8.36,0.12c9.3-0.99,22.18-2.4,34.14-3.21c2.49-0.17,5.04-0.33,7.5,0.2",
    "M55.75,25.25c0.62,1.25,1.02,3.01,0.5,5c-3.12,11.88-14,44.12-19.75,59",
    "M25.5,55.25c2.07,1.24,4.73,1.03,7,0.81c15.49-1.45,29.89-3.03,42.25-4.06c3-0.25,4.25,1.75,3.5,3.75c-2.24,5.96-6,20.75-7.75,31.5",
    "M11.25,90.5c3.04,0.81,6.52,0.63,9.63,0.41c15.71-1.1,43.9-2.8,67.75-3.8c3.41-0.14,6.9-0.4,10.25,0.39"
],
    },
    {
        character: "六",
        meaning: "Six",
        onyomi: ["ロク"],
        kunyomi: ["むっ(つ)"],
        examples: [
            { japanese: "六時", reading: "ろくじ", meaning: "Six o'clock" },
            { japanese: "六つ", reading: "むっつ", meaning: "Six things" }
        ],
strokePaths: [
    "M51.87,17.5c1.78,1.78,2.71,3.48,2.71,6.5c0,6.46,0.12,9.16,0.12,14.35",
    "M13.5,42.13c3.27,0.74,7.11,0.89,9.93,0.64c21.56-1.9,41.78-5.02,61.41-5.47c4.8-0.11,7.49,0.31,11.06,1.07",
    "M38.11,58.6c0.51,1.37,0.42,3.67-0.49,5.29C33.38,71.38,24,82.38,15.41,88.75",
    "M70.16,59.92c9.96,8.61,18.18,18.54,23.16,28.99"
],
    },
    {
        character: "七",
        meaning: "Seven",
        onyomi: ["シチ"],
        kunyomi: ["なな", "なな(つ)"],
        examples: [
            { japanese: "七時", reading: "しちじ", meaning: "Seven o'clock" },
            { japanese: "七つ", reading: "ななつ", meaning: "Seven things" }
        ],
strokePaths: [
    "M15.5,51.75c1.82,0.5,4.38,0.88,6.96,0.5c16.91-2.45,50.92-8.12,64.44-8.74c3.02-0.14,4.84,0.24,6.35,0.49",
    "M43,20c1.38,1.38,2.15,3.25,2.15,5.26C45.15,29.5,45,71.84,45,76c0,10.5,2.25,12.25,20.25,12.25c18.75,0,20-3.75,20-2.75"
],
    },
    {
        character: "八",
        meaning: "Eight",
        onyomi: ["ハチ"],
        kunyomi: ["やっ(つ)"],
        examples: [
            { japanese: "八月", reading: "はちがつ", meaning: "August" },
            { japanese: "八つ", reading: "やっつ", meaning: "Eight things" }
        ],
strokePaths: [
    "M37.22,45c0.28,1.5,0.2,3.21-0.86,5.48c-4.23,9.02-11.48,20.4-24.1,32.02",
    "M48,27.25c9.38,0.25,21.12,30,37.27,45.72c3.79,3.69,6.73,5.66,9.98,7.03"
],
    },
    {
        character: "九",
        meaning: "Nine",
        onyomi: ["キュウ", "ク"],
        kunyomi: ["ここの(つ)"],
        examples: [
            { japanese: "九時", reading: "くじ", meaning: "Nine o'clock" },
            { japanese: "九つ", reading: "ここのつ", meaning: "Nine things" }
        ],
strokePaths: [
    "M41.88,14.38c1,1.38,1.5,3.25,1.5,5.12c0,40.13-9.12,57.5-28.5,68.75",
    "M13.5,45.75c2.88,0.85,5.78,0.05,8.58-0.66c8.47-2.14,39.88-9.79,40.92-9.84c2.5-0.12,4.75,0.5,4.25,4.75c-0.5,4.25-5.5,20.75-7,32.5c-2.23,17.46,2,19.37,18.21,19.37c13.79,0,19.01-1.07,19.27-10.12"
],
    },
    {
        character: "十",
        meaning: "Ten",
        onyomi: ["ジュウ"],
        kunyomi: ["とお"],
        examples: [
            { japanese: "十月", reading: "じゅうがつ", meaning: "October" },
            { japanese: "十", reading: "とお", meaning: "Ten" }
        ],
 strokePaths: [
    "M11.88,50.98c3.18,0.89,6.62,0.61,9.87,0.35c19.92-1.58,45.23-4.76,63.38-5.82c3.85-0.23,7.23-0.07,11,0.56",
    "M52.22,11.63c1.4,1.4,2.2,3.96,2.2,6.26c0,1.13-0.03,51.22-0.19,73.41c-0.03,3.96-0.06,6.83-0.08,8.08"
]
    }
];





// Display a kanji
function showKanji(index) {

    const kanji = n5Kanji[index];

    document.getElementById("kanji-card-number").textContent =
        `Kanji ${index + 1}`;

    // Display the animated kanji
    renderKanjiAnimation(kanji);

    document.getElementById("kanji-meaning").textContent =
        kanji.meaning;

    document.getElementById("kanji-onyomi").textContent =
        kanji.onyomi.join("、");

    document.getElementById("kanji-kunyomi").textContent =
        kanji.kunyomi.join("、");

    document.getElementById("kanji-examples").innerHTML =
        kanji.examples.map(example => `
            <div class="kanji-example">
                <h3>${example.japanese}</h3>
                <p>${example.reading}</p>
                <p>${example.meaning}</p>
            </div>
        `).join("");
}


// Draw and animate the kanji
function renderKanjiAnimation(kanji) {

    const characterContainer =
        document.getElementById("kanji-character");

    const paths = kanji.strokePaths || [];

    characterContainer.innerHTML = `
        <svg viewBox="0 0 109 109"
             class="animated-kanji"
             xmlns="http://www.w3.org/2000/svg">

            ${paths.map((path, index) => `
                <path
                    d="${path}"
                    pathLength="1"
                    class="kanji-stroke"
                    style="animation-delay: ${index * 0.7}s;"
                />
            `).join("")}

        </svg>
    `;
}


// Replay animation when clicking the large kanji
document.getElementById("kanji-character")
    .addEventListener("click", function () {

        renderKanjiAnimation(
            n5Kanji[currentKanjiIndex]
        );

    });


// Track the currently displayed kanji
let currentKanjiIndex = 0;

// Previous and Next buttons
const kanjiPrevious = document.getElementById("kanji-previous");
const kanjiNext = document.getElementById("kanji-next");

// Update the kanji and button states
function updateKanji() {
    showKanji(currentKanjiIndex);

    kanjiPrevious.disabled = currentKanjiIndex === 0;
    kanjiNext.disabled = currentKanjiIndex === n5Kanji.length - 1;

    // Scroll the popup back to the top
    kanjiPopup.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Next button
kanjiNext.addEventListener("click", function () {
    if (currentKanjiIndex < n5Kanji.length - 1) {
        currentKanjiIndex++;
        updateKanji();
    }
});

// Previous button
kanjiPrevious.addEventListener("click", function () {
    if (currentKanjiIndex > 0) {
        currentKanjiIndex--;
        updateKanji();
    }
});


// Function to return to the homepage
function goHome() {

    homeSection.style.display = "block";
    categoriesSection.style.display = "block";

    hiraganaSection.style.display = "none";
    katakanaSection.style.display = "none";
    vocabularySection.style.display = "none";
    kanjiSection.style.display = "none";
}
// Make the Home navigation link work
const homeLink = document.querySelector('nav a[href="#home"]');

homeLink.addEventListener("click", function(event) {
    event.preventDefault();
    goHome();
});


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
    "ん": { pronunciation: "n", example: "ほん - book" },

        // Dakuten (Tenten)
    "が": { pronunciation: "ga", example: "がくせい - student" },
    "ぎ": { pronunciation: "gi", example: "ぎんこう - bank" },
    "ぐ": { pronunciation: "gu", example: "ぐんて - gloves" },
    "げ": { pronunciation: "ge", example: "げんき - healthy" },
    "ご": { pronunciation: "go", example: "ごはん - rice" },

    "ざ": { pronunciation: "za", example: "ざっし - magazine" },
    "じ": { pronunciation: "ji", example: "じかん - time" },
    "ず": { pronunciation: "zu", example: "みず - water" },
    "ぜ": { pronunciation: "ze", example: "ぜんぶ - everything" },
    "ぞ": { pronunciation: "zo", example: "ぞう - elephant" },

    "だ": { pronunciation: "da", example: "だいがく - university" },
    "ぢ": { pronunciation: "dji", example: "rarely used sound" },
    "づ": { pronunciation: "dzu", example: "rarely used sound" },
    "で": { pronunciation: "de", example: "でんわ - telephone" },
    "ど": { pronunciation: "do", example: "どようび - Saturday" },

    "ば": { pronunciation: "ba", example: "ばんごはん - dinner" },
    "び": { pronunciation: "bi", example: "びょういん - hospital" },
    "ぶ": { pronunciation: "bu", example: "ぶた - pig" },
    "べ": { pronunciation: "be", example: "べんとう - lunchbox" },
    "ぼ": { pronunciation: "bo", example: "ぼうし - hat" },

    // Handakuten (Maru)
    "ぱ": { pronunciation: "pa", example: "ぱん - bread (informal spelling)" },
    "ぴ": { pronunciation: "pi", example: "ぴあの - piano" },
    "ぷ": { pronunciation: "pu", example: "ぷりん - pudding" },
    "ぺ": { pronunciation: "pe", example: "ぺん - pen" },
    "ぽ": { pronunciation: "po", example: "ぽすと - postbox" }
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
    "ン": { pronunciation: "n", example: "パン - bread (contains ン)" },

        // Dakuten (Tenten)
    "ガ": { pronunciation: "ga", example: "ガラス - glass" },
    "ギ": { pronunciation: "gi", example: "ギター - guitar" },
    "グ": { pronunciation: "gu", example: "グラス - glass" },
    "ゲ": { pronunciation: "ge", example: "ゲーム - game" },
    "ゴ": { pronunciation: "go", example: "ゴルフ - golf" },

    "ザ": { pronunciation: "za", example: "ザーザー - pouring rain" },
    "ジ": { pronunciation: "ji", example: "ジュース - juice (starts with ジュ)" },
    "ズ": { pronunciation: "zu", example: "チーズ - cheese" },
    "ゼ": { pronunciation: "ze", example: "ゼロ - zero" },
    "ゾ": { pronunciation: "zo", example: "ゾウ - elephant" },

    "ダ": { pronunciation: "da", example: "ダンス - dance" },
    "ヂ": { pronunciation: "dji", example: "rarely used sound" },
    "ヅ": { pronunciation: "dzu", example: "rarely used sound" },
    "デ": { pronunciation: "de", example: "デザイン - design" },
    "ド": { pronunciation: "do", example: "ドア - door" },

    "バ": { pronunciation: "ba", example: "バス - bus" },
    "ビ": { pronunciation: "bi", example: "ビール - beer" },
    "ブ": { pronunciation: "bu", example: "ブーツ - boots" },
    "ベ": { pronunciation: "be", example: "ベッド - bed" },
    "ボ": { pronunciation: "bo", example: "ボール - ball" },

    // Handakuten (Maru)
    "パ": { pronunciation: "pa", example: "パン - bread" },
    "ピ": { pronunciation: "pi", example: "ピアノ - piano" },
    "プ": { pronunciation: "pu", example: "プール - swimming pool" },
    "ペ": { pronunciation: "pe", example: "ペン - pen" },
    "ポ": { pronunciation: "po", example: "ポスト - postbox" }
};


// FUNCTION TO CREATE CHARACTER CARDS

function createCharacterCards(data, containerId) {

    const container = document.getElementById(containerId);

    // Detect whether we are using Hiragana or Katakana
    const isHiragana = containerId === "hiragana-container";

    // Organise characters into groups
    const groups = isHiragana ? {
        "Vowels": ["あ", "い", "う", "え", "お"],
        "K group": ["か", "き", "く", "け", "こ"],
        "G group (Dakuten)": ["が", "ぎ", "ぐ", "げ", "ご"],
        "S group": ["さ", "し", "す", "せ", "そ"],
        "Z group (Dakuten)": ["ざ", "じ", "ず", "ぜ", "ぞ"],
        "T group": ["た", "ち", "つ", "て", "と"],
        "D group (Dakuten)": ["だ", "ぢ", "づ", "で", "ど"],
        "N group": ["な", "に", "ぬ", "ね", "の"],
        "H group": ["は", "ひ", "ふ", "へ", "ほ"],
        "B group (Dakuten)": ["ば", "び", "ぶ", "べ", "ぼ"],
        "P group (Handakuten)": ["ぱ", "ぴ", "ぷ", "ぺ", "ぽ"],
        "M group": ["ま", "み", "む", "め", "も"],
        "Y group": ["や", "ゆ", "よ"],
        "R group": ["ら", "り", "る", "れ", "ろ"],
        "W group": ["わ", "を", "ん"]
    } : {
        "Vowels": ["ア", "イ", "ウ", "エ", "オ"],
        "K group": ["カ", "キ", "ク", "ケ", "コ"],
        "G group (Dakuten)": ["ガ", "ギ", "グ", "ゲ", "ゴ"],
        "S group": ["サ", "シ", "ス", "セ", "ソ"],
        "Z group (Dakuten)": ["ザ", "ジ", "ズ", "ゼ", "ゾ"],
        "T group": ["タ", "チ", "ツ", "テ", "ト"],
        "D group (Dakuten)": ["ダ", "ヂ", "ヅ", "デ", "ド"],
        "N group": ["ナ", "ニ", "ヌ", "ネ", "ノ"],
        "H group": ["ハ", "ヒ", "フ", "ヘ", "ホ"],
        "B group (Dakuten)": ["バ", "ビ", "ブ", "ベ", "ボ"],
        "P group (Handakuten)": ["パ", "ピ", "プ", "ペ", "ポ"],
        "M group": ["マ", "ミ", "ム", "メ", "モ"],
        "Y group": ["ヤ", "ユ", "ヨ"],
        "R group": ["ラ", "リ", "ル", "レ", "ロ"],
        "W group": ["ワ", "ヲ", "ン"]
    };

    Object.keys(groups).forEach(function(groupName) {

        const heading = document.createElement("h3");
        heading.classList.add("character-group-title");
        heading.textContent = groupName;

        container.appendChild(heading);

        const row = document.createElement("div");
        row.classList.add("character-row");

        groups[groupName].forEach(function(character) {

            const information = data[character];

            if (!information) return;

            const card = document.createElement("div");
            card.classList.add("character-card");

            card.innerHTML = `
                <div class="character-card-inner">
                    <div class="character-card-front">
                        <h3>${character}</h3>
                    </div>
                    <div class="character-card-back">
                        <h3>${character}</h3>
                        <p>Pronunciation: ${information.pronunciation}</p>
                        <p>Example: ${information.example}</p>
                    </div>
                </div>
            `;

            function flipCard() {
                card.classList.toggle("is-flipped");
            }

            card.addEventListener("click", flipCard);
            card.setAttribute("tabindex", "0");
            card.setAttribute("role", "button");

            card.addEventListener("keydown", function(event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    flipCard();
                }
            });

            row.appendChild(card);
        });

        container.appendChild(row);
    });
}




// Create all Hiragana cards
createCharacterCards(
    hiraganaData,
    "hiragana-container"
);

// Create all Katakana cards
createCharacterCards(
    katakanaData,
    "katakana-container"
);

// Set up Hiragana and Katakana practice
function setupPractice(data, type) {

    // Get the HTML elements
    const startButton = document.getElementById(`${type}-practice-btn`);
    const practiceArea = document.getElementById(`${type}-practice`);
    const characterContainer = document.getElementById(`${type}-container`);

    const closeButton = document.getElementById(`${type}-close`);
    const questionNumber = document.getElementById(`${type}-question-number`);

    const card = document.getElementById(`${type}-practice-card`);
    const characterDisplay = document.getElementById(`${type}-practice-character`);
    const correctAnswerDisplay = document.getElementById(`${type}-correct-answer`);
    const resultDisplay = document.getElementById(`${type}-result`);

    const answerInput = document.getElementById(`${type}-answer`);
    const submitButton = document.getElementById(`${type}-submit`);
    const nextButton = document.getElementById(`${type}-next`);

    const feedback = document.getElementById(`${type}-feedback`);
    const scoreDisplay = document.getElementById(`${type}-score`);

    // Practice variables
    let questions = [];
    let currentIndex = 0;
    let score = 0;
    let finished = false;

    // Randomise the characters
    function shuffleArray(array) {
        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }

    // Start a practice session
    function startPractice() {

        questions = shuffleArray(Object.keys(data)).slice(0, 30);

        currentIndex = 0;
        score = 0;
        finished = false;

        practiceArea.hidden = false;
        document.body.classList.add("practice-open");

        characterContainer.style.display = "none";

        card.style.display = "block";
        answerInput.style.display = "block";
        submitButton.style.display = "inline-block";

        nextButton.textContent = "Next Character";
        nextButton.hidden = true;

        showQuestion();
    }

    // Display the current question
    function showQuestion() {

        const character = questions[currentIndex];

        questionNumber.textContent = `Question ${currentIndex + 1} of 30`;

        characterDisplay.textContent = character;

        correctAnswerDisplay.textContent = "";
        resultDisplay.textContent = "";

        answerInput.value = "";
        feedback.textContent = "";

        scoreDisplay.textContent = `Score: ${score}`;

        card.classList.remove("is-flipped");

        submitButton.hidden = false;
        nextButton.hidden = true;

        answerInput.focus();
    }

    // Check the user's answer
    function checkAnswer() {

        if (finished || !nextButton.hidden) {
            return;
        }

        const userAnswer = answerInput.value.trim().toLowerCase();

        if (userAnswer === "") {
            feedback.textContent = "Please enter an answer!";
            return;
        }

        const character = questions[currentIndex];
        const correctAnswer = data[character].pronunciation.toLowerCase();

        const isCorrect = userAnswer === correctAnswer;

        if (isCorrect) {
            score++;
            resultDisplay.textContent = "Correct!";
        } else {
            resultDisplay.textContent = "Not quite!";
        }

        correctAnswerDisplay.textContent = correctAnswer;

        feedback.textContent = isCorrect
            ? "Well done!"
            : `Your answer: ${userAnswer}`;

        scoreDisplay.textContent = `Score: ${score}`;

        card.classList.add("is-flipped");

        submitButton.hidden = true;
        nextButton.hidden = false;
    }

    // Move to the next question
    function nextQuestion() {

        if (finished) {
            startPractice();
            return;
        }

        if (currentIndex < questions.length - 1) {
            currentIndex++;
            showQuestion();
        } else {
            finishPractice();
        }
    }

    // Finish the practice session
    function finishPractice() {

        finished = true;

        questionNumber.textContent = "Practice Complete!";

        card.style.display = "none";
        answerInput.style.display = "none";
        submitButton.style.display = "none";

        feedback.textContent = `You scored ${score} out of 30!`;

        scoreDisplay.textContent =
            `Final result: ${Math.round((score / 30) * 100)}%`;

        nextButton.textContent = "Practice Again";
        nextButton.hidden = false;
    }

    // Close the popup
    function closePractice() {

        practiceArea.hidden = true;
        document.body.classList.remove("practice-open");

        characterContainer.style.display = "";
    }

    // Button events
    startButton.addEventListener("click", startPractice);
    closeButton.addEventListener("click", closePractice);
    submitButton.addEventListener("click", checkAnswer);
    nextButton.addEventListener("click", nextQuestion);

    // Allow Enter to submit an answer
    answerInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            checkAnswer();
        }
    });

    // Allow Escape to close the popup
    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape" && !practiceArea.hidden) {
            closePractice();
        }
    });
}

// Initialise both practice sessions
setupPractice(hiraganaData, "hiragana");
setupPractice(katakanaData, "katakana");



// VOCABULARY POPUP

// Get popup elements
const vocabularyPopup = document.getElementById("vocabulary-popup");
const vocabularyPopupTitle = document.getElementById("vocabulary-popup-title");
const vocabularyPopupDescription = document.getElementById("vocabulary-popup-description");
const vocabularyClose = document.getElementById("vocabulary-close");

const vocabularyFlashcard = document.getElementById("vocabulary-flashcard");
const vocabularyCardFront = document.getElementById("vocabulary-card-front");
const vocabularyCardBack = document.getElementById("vocabulary-card-back");

const vocabularyEnglish = document.getElementById("vocabulary-english");
const vocabularyImage = document.getElementById("vocabulary-image");
const vocabularyJapanese = document.getElementById("vocabulary-japanese");
const vocabularyRomaji = document.getElementById("vocabulary-romaji");

const vocabularyPrevious = document.getElementById("vocabulary-previous");
const vocabularyNext = document.getElementById("vocabulary-next");
const vocabularyCardNumber = document.getElementById("vocabulary-card-number");

// Get vocabulary packs
const foodPack = document.getElementById("food-pack");
const animalsPack = document.getElementById("animals-pack");
const travelPack = document.getElementById("travel-pack");
const schoolPack = document.getElementById("school-pack");
const phrasesPack = document.getElementById("phrases-pack");

// Food vocabulary
const foodVocabulary = [
    { english: "Rice", japanese: "ごはん", romaji: "gohan", image: "🍚" },
    { english: "Water", japanese: "みず", romaji: "mizu", image: "💧" },
    { english: "Tea", japanese: "おちゃ", romaji: "ocha", image: "🍵" },
    { english: "Bread", japanese: "パン", romaji: "pan", image: "🍞" },
    { english: "Egg", japanese: "たまご", romaji: "tamago", image: "🥚" },
    { english: "Fish", japanese: "さかな", romaji: "sakana", image: "🐟" },
    { english: "Meat", japanese: "にく", romaji: "niku", image: "🍖" },
    { english: "Apple", japanese: "りんご", romaji: "ringo", image: "🍎" },
    { english: "Sushi", japanese: "すし", romaji: "sushi", image: "🍣" },
    { english: "Ramen", japanese: "ラーメン", romaji: "raamen", image: "🍜" }
];


// Animals vocabulary
const animalsVocabulary = [
    { english: "Dog", japanese: "いぬ", romaji: "inu", image: "🐕" },
    { english: "Cat", japanese: "ねこ", romaji: "neko", image: "🐈" },
    { english: "Bird", japanese: "とり", romaji: "tori", image: "🐦" },
    { english: "Fish", japanese: "さかな", romaji: "sakana", image: "🐟" },
    { english: "Horse", japanese: "うま", romaji: "uma", image: "🐎" },
    { english: "Cow", japanese: "うし", romaji: "ushi", image: "🐄" },
    { english: "Pig", japanese: "ぶた", romaji: "buta", image: "🐖" },
    { english: "Rabbit", japanese: "うさぎ", romaji: "usagi", image: "🐇" },
    { english: "Elephant", japanese: "ぞう", romaji: "zou", image: "🐘" },
    { english: "Bear", japanese: "くま", romaji: "kuma", image: "🐻" }
];

// Travel vocabulary
const travelVocabulary = [
    { english: "Train", japanese: "でんしゃ", romaji: "densha", image: "🚆" },
    { english: "Station", japanese: "えき", romaji: "eki", image: "🚉" },
    { english: "Airport", japanese: "くうこう", romaji: "kuukou", image: "✈️" },
    { english: "Airplane", japanese: "ひこうき", romaji: "hikouki", image: "🛫" },
    { english: "Hotel", japanese: "ホテル", romaji: "hoteru", image: "🏨" },
    { english: "Ticket", japanese: "きっぷ", romaji: "kippu", image: "🎫" },
    { english: "Map", japanese: "ちず", romaji: "chizu", image: "🗺️" },
    { english: "Toilet", japanese: "トイレ", romaji: "toire", image: "🚻" },
    { english: "Right", japanese: "みぎ", romaji: "migi", image: "➡️" },
    { english: "Left", japanese: "ひだり", romaji: "hidari", image: "⬅️" }
];

// School vocabulary
const schoolVocabulary = [
    { english: "School", japanese: "がっこう", romaji: "gakkou", image: "🏫" },
    { english: "Teacher", japanese: "せんせい", romaji: "sensei", image: "👩‍🏫" },
    { english: "Student", japanese: "がくせい", romaji: "gakusei", image: "🧑‍🎓" },
    { english: "Book", japanese: "ほん", romaji: "hon", image: "📖" },
    { english: "Pencil", japanese: "えんぴつ", romaji: "enpitsu", image: "✏️" },
    { english: "Desk", japanese: "つくえ", romaji: "tsukue", image: "🪑" },
    { english: "Chair", japanese: "いす", romaji: "isu", image: "💺" },
    { english: "Classroom", japanese: "きょうしつ", romaji: "kyoushitsu", image: "🏫" },
    { english: "Homework", japanese: "しゅくだい", romaji: "shukudai", image: "📝" },
    { english: "Eraser", japanese: "けしゴム", romaji: "keshigomu", image: "🧽" }
];

const phrasesVocabulary = [
    { english: "Good morning", japanese: "おはようございます", romaji: "ohayou gozaimasu", image: "🌅" },
    { english: "Hello", japanese: "こんにちは", romaji: "konnichiwa", image: "👋" },
    { english: "Good evening", japanese: "こんばんは", romaji: "konbanwa", image: "🌙" },
    { english: "Thank you", japanese: "ありがとう", romaji: "arigatou", image: "🙏" },
    { english: "Thank you (polite)", japanese: "ありがとうございます", romaji: "arigatou gozaimasu", image: "🙇" },
    { english: "Amazing! / Wow!", japanese: "すごい", romaji: "sugoi", image: "✨" },
    { english: "Excuse me / Sorry", japanese: "すみません", romaji: "sumimasen", image: "🙋" },
    { english: "Please", japanese: "おねがいします", romaji: "onegaishimasu", image: "🙏" },
    { english: "It's okay", japanese: "だいじょうぶ", romaji: "daijoubu", image: "👌" },
    { english: "How much is it?", japanese: "いくらですか", romaji: "ikura desu ka", image: "💴" }
];


// Current flashcard information
let currentVocabulary = [];
let currentVocabularyIndex = 0;
let isVocabularyFlipped = false;

// Display the current flashcard
function displayVocabularyCard() {

    const word = currentVocabulary[currentVocabularyIndex];

    vocabularyEnglish.textContent = word.english;
    vocabularyImage.textContent = word.image;
    vocabularyJapanese.textContent = word.japanese;
    vocabularyRomaji.textContent = word.romaji;

    // Always show the English side first
    isVocabularyFlipped = false;
    vocabularyCardFront.hidden = false;
    vocabularyCardBack.hidden = true;

    // Update card number
    vocabularyCardNumber.textContent =
        `${currentVocabularyIndex + 1} / ${currentVocabulary.length}`;

    // Disable buttons at the beginning and end
    vocabularyPrevious.disabled = currentVocabularyIndex === 0;
    vocabularyNext.disabled =
        currentVocabularyIndex === currentVocabulary.length - 1;
}

// Open a vocabulary pack
function openVocabularyPack(title, description, words = []) {

    vocabularyPopupTitle.textContent = title;
    vocabularyPopupDescription.textContent = description;

    currentVocabulary = words;
    currentVocabularyIndex = 0;

    vocabularyPopup.hidden = false;
    document.body.classList.add("vocabulary-open");

    if (words.length > 0) {

        vocabularyFlashcard.hidden = false;
        document.querySelector(".vocabulary-card-controls").hidden = false;

        displayVocabularyCard();

    } else {

        vocabularyFlashcard.hidden = true;
        document.querySelector(".vocabulary-card-controls").hidden = true;

        vocabularyPopupDescription.textContent =
            description + " This pack is coming soon!";
    }
}

// Flip the flashcard when clicked
vocabularyFlashcard.addEventListener("click", function() {

    isVocabularyFlipped = !isVocabularyFlipped;

    vocabularyCardFront.hidden = isVocabularyFlipped;
    vocabularyCardBack.hidden = !isVocabularyFlipped;
});

// Previous card
vocabularyPrevious.addEventListener("click", function() {

    if (currentVocabularyIndex > 0) {
        currentVocabularyIndex--;
        displayVocabularyCard();
    }
});

// Next card
vocabularyNext.addEventListener("click", function() {

    if (currentVocabularyIndex < currentVocabulary.length - 1) {
        currentVocabularyIndex++;
        displayVocabularyCard();
    }
});

// Open Food pack
foodPack.addEventListener("click", function() {
    openVocabularyPack(
        "🍜 Food",
        "Learn the names of common Japanese foods.",
        foodVocabulary
    );
});


// Other vocabulary packs

animalsPack.addEventListener("click", function() {
    openVocabularyPack(
        "🐈 Animals",
        "Discover the Japanese names of animals.",
        animalsVocabulary
    );
});

travelPack.addEventListener("click", function() {
    openVocabularyPack(
        "🚉 Travel",
        "Learn useful words for travelling in Japan.",
        travelVocabulary
    );
});

schoolPack.addEventListener("click", function() {
    openVocabularyPack(
        "📚 School",
        "Learn Japanese school-related vocabulary.",
        schoolVocabulary
    );
});

phrasesPack.addEventListener("click", function() {
    openVocabularyPack(
        "💬 Common Phrases",
        "Learn useful everyday Japanese expressions.",
        phrasesVocabulary
    );
});




// Close popup
function closeVocabularyPopup() {
    vocabularyPopup.hidden = true;
    document.body.classList.remove("vocabulary-open");
}

vocabularyClose.addEventListener("click", closeVocabularyPopup);

// Escape key closes popup
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && !vocabularyPopup.hidden) {
        closeVocabularyPopup();
    }
});


/* VOCABULARY PRACTICE */

// Get practice elements
const vocabularyPracticeButton =
    document.getElementById("vocabulary-practice-btn");

const vocabularyPracticePopup =
    document.getElementById("vocabulary-practice-popup");

const vocabularyPracticeClose =
    document.getElementById("vocabulary-practice-close");

const vocabularyPracticeQuestion =
    document.getElementById("vocabulary-practice-question-number");

const vocabularyPracticeEnglish =
    document.getElementById("vocabulary-practice-english");

const vocabularyPracticeImage =
    document.getElementById("vocabulary-practice-image");

const vocabularyPracticeAnswer =
    document.getElementById("vocabulary-practice-answer");

const vocabularyPracticeSubmit =
    document.getElementById("vocabulary-practice-submit");

const vocabularyPracticeNext =
    document.getElementById("vocabulary-practice-next");

const vocabularyPracticeFeedback =
    document.getElementById("vocabulary-practice-feedback");

const vocabularyPracticeScore =
    document.getElementById("vocabulary-practice-score");

const vocabularyPracticeRestart =
    document.getElementById("vocabulary-practice-restart");

// Combine all vocabulary packs
const allVocabulary = [
    ...foodVocabulary,
    ...animalsVocabulary,
    ...travelVocabulary,
    ...schoolVocabulary,
    ...phrasesVocabulary
];

// Practice variables
let practiceWords = [];
let practiceIndex = 0;
let practiceScore = 0;
let practiceFinished = false;

// Shuffle vocabulary
function shuffleVocabulary(words) {

    const shuffled = [...words];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[randomIndex]] =
            [shuffled[randomIndex], shuffled[i]];
    }

    return shuffled;
}

// Start practice
function startVocabularyPractice() {

    practiceWords = shuffleVocabulary(allVocabulary);

    practiceIndex = 0;
    practiceScore = 0;
    practiceFinished = false;

    vocabularyPracticePopup.hidden = false;
    document.body.classList.add("vocabulary-open");

    vocabularyPracticeScore.textContent = "";

    vocabularyPracticeRestart.hidden = true;

    vocabularyPracticeSubmit.hidden = false;
    vocabularyPracticeNext.hidden = true;

    displayVocabularyQuestion();
}

// Display question
function displayVocabularyQuestion() {

    const word = practiceWords[practiceIndex];

    vocabularyPracticeQuestion.textContent =
        `Question ${practiceIndex + 1} / ${practiceWords.length}`;

    vocabularyPracticeEnglish.textContent = word.english;
    vocabularyPracticeImage.textContent = word.image;

    vocabularyPracticeAnswer.value = "";
    vocabularyPracticeAnswer.disabled = false;

    vocabularyPracticeFeedback.textContent = "";

    vocabularyPracticeSubmit.hidden = false;
    vocabularyPracticeNext.hidden = true;

    vocabularyPracticeAnswer.focus();

    vocabularyPracticeAnswer.hidden = false;
}

// Check answer
function checkVocabularyAnswer() {

    if (practiceFinished) return;

    const word = practiceWords[practiceIndex];

    const userAnswer = vocabularyPracticeAnswer.value
        .trim()
        .toLowerCase();

    const correctRomaji = word.romaji.toLowerCase();
    const correctJapanese = word.japanese.toLowerCase();

    if (userAnswer === "") {
        vocabularyPracticeFeedback.textContent =
            "Please enter an answer first.";
        return;
    }

    if (
        userAnswer === correctRomaji ||
        userAnswer === correctJapanese
    ) {

        practiceScore++;

        vocabularyPracticeFeedback.textContent =
            "Correct! ✓";

    } else {

        vocabularyPracticeFeedback.textContent =
            `Not quite! The answer is ${word.japanese} (${word.romaji}).`;
    }

    vocabularyPracticeAnswer.disabled = true;

    vocabularyPracticeSubmit.hidden = true;
    vocabularyPracticeNext.hidden = false;

    vocabularyPracticeScore.textContent =
        `Score: ${practiceScore} / ${practiceWords.length}`;
}

// Next question
function nextVocabularyQuestion() {

    practiceIndex++;

    if (practiceIndex < practiceWords.length) {

        displayVocabularyQuestion();

    } else {

        finishVocabularyPractice();
    }
}

// Finish practice
function finishVocabularyPractice() {

    practiceFinished = true;

    vocabularyPracticeQuestion.textContent =
        "Practice Complete!";

    vocabularyPracticeEnglish.textContent =
        `You scored ${practiceScore} out of ${practiceWords.length}!`;

    vocabularyPracticeImage.textContent = "🎉";

    vocabularyPracticeAnswer.hidden = true;
    vocabularyPracticeSubmit.hidden = true;
    vocabularyPracticeNext.hidden = true;

    vocabularyPracticeFeedback.textContent =
        "Well done! Keep practising your Japanese.";

    vocabularyPracticeScore.textContent =
        `Final score: ${Math.round(
            (practiceScore / practiceWords.length) * 100
        )}%`;

    vocabularyPracticeRestart.hidden = false;
}

// Close practice
function closeVocabularyPractice() {

    vocabularyPracticePopup.hidden = true;
    document.body.classList.remove("vocabulary-open");

    vocabularyPracticeAnswer.hidden = false;
}

// Event listeners
vocabularyPracticeButton.addEventListener(
    "click",
    startVocabularyPractice
);

vocabularyPracticeClose.addEventListener(
    "click",
    closeVocabularyPractice
);

vocabularyPracticeSubmit.addEventListener(
    "click",
    checkVocabularyAnswer
);

vocabularyPracticeNext.addEventListener(
    "click",
    nextVocabularyQuestion
);

vocabularyPracticeRestart.addEventListener(
    "click",
    startVocabularyPractice
);

// Allow Enter to submit or move to next question
vocabularyPracticeAnswer.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkVocabularyAnswer();
    }
});

document.addEventListener("keydown", function(event) {

    if (
        event.key === "Escape" &&
        !vocabularyPracticePopup.hidden
    ) {
        closeVocabularyPractice();
    }
});


