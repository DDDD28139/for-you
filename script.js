let hearts = 0;
let inventory = [];
let unlockedStickers = [];

const gachaTable = [
    {emoji:"💗", rarity:"Common", rate:90, encouragement:"💗 เธอน่ารักมากเลยนะ!"},
    {emoji:"✨", rarity:"Common", rate:90, encouragement:"✨ เปล่งประกายเหมือนดาวเลย!"},
    {emoji:"☁️", rarity:"Rare",   rate:70, encouragement:"☁️ สบายใจขึ้นแล้วใช่ไหม?"},
    {emoji:"🧸", rarity:"Rare",   rate:70, encouragement:"🧸 มากอดน่ารัก ๆ ก่อนนะ"},
    {emoji:"🏹", rarity:"Epic",   rate:60, encouragement:"🏹 พลังใจเต็มเปี่ยม!"},
    {emoji:"💖", rarity:"Epic",   rate:60, encouragement:"💖 ส่งใจให้เธอเสมอ"},
    {emoji:"👑", rarity:"Legendary", rate:50, encouragement:"👑 เธอเจ๋งที่สุดแล้ว!"},
    {emoji:"🪽", rarity:"Legendary", rate:50, encouragement:"🪽 บินสูงไปเลยนะ!"},
];

const generalEncouragement = [
    "เธอเก่งมาก อย่าลืมพักด้วย ",
    "วันนี้เหนื่อยใช่ไหม มากอดก่อนมา 🤍",
    "อย่าลืมกินผักนะะ ✨",
    "🌷",
];

function addHeart() {
    hearts++;
    updateHeart();
}

function updateHeart() {
    document.getElementById("hearts").innerText = "หัวใจ: " + hearts;
}

function rollGacha() {
    if (hearts < 5) {
        alert("หัวใจไม่พอนะ ต้องใช้ 5 หัวใจ 💗");
        return;
    }

    hearts -= 5;
    updateHeart();
    spawnHeartEffect();

    let result = getRandomSticker();
    inventory.push(result.emoji);

    document.getElementById("stickerResult").innerHTML =
        result.emoji + `<br><span style='font-size:20px'>(${result.rarity})</span>`;

    document.getElementById("message").innerText =
        result.encouragement + " " + generalEncouragement[Math.floor(Math.random() * generalEncouragement.length)];

    updateInventory();
    addSticker(result.emoji); 
}

function getRandomSticker() {
    let r = Math.random() * 100;
    let cumulative = 0;
    for (let item of gachaTable) {
        cumulative += item.rate;
        if (r <= cumulative) return item;
    }
    return gachaTable[0];
}

function updateInventory() {
    document.getElementById("inventory").innerHTML =
        inventory.map(s => `<span class="sticker">${s}</span>`).join("");
}

function spawnHeartEffect() {
    const heart = document.createElement("div");
    heart.className = "float-heart";
    heart.innerHTML = "💖";
    heart.style.left = (50 + Math.random()*20 - 10) + "%";
    heart.style.top = "60%";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1500);
}

function addSticker(symbol) {
    unlockedStickers.push(symbol);
    updateStickerCollection();
}

function updateStickerCollection() {
    const grid = document.getElementById("collectionGrid");
    grid.innerHTML = "";

    unlockedStickers.forEach(s => {
        let div = document.createElement("div");
        div.classList.add("sticker-item");
        div.innerHTML = `<div style="font-size:50px">${s}</div>`;
        grid.appendChild(div);
    });
}