"use strict";
// Enum із трьома кольорами сторінки
var PageColor;
(function (PageColor) {
    PageColor["Light"] = "#f5f7fb";
    PageColor["Mint"] = "#e6f7ef";
    PageColor["Sand"] = "#fdf3e3";
})(PageColor || (PageColor = {}));
// Функція приймає ім'я та вік і повертає рядок-привітання
function buildGreeting(name, age) {
    return `Привіт, ${name}! Тобі ${age} роки.`;
}
// Розширене привітання з хобі та досвідом (умовна логіка)
function buildHobbyMessage(hobby, experience) {
    if (experience > 5) {
        return `Вау, ти справжній експерт у ${hobby}!`;
    }
    if (experience >= 1) {
        return `Чудово, ти вже маєш досвід у ${hobby}.`;
    }
    return "Все попереду! Починати нове хобі — це цікаво.";
}
function readUserInfo() {
    const name = document.getElementById("name").value.trim();
    const age = Number(document.getElementById("age").value);
    const hobby = document.getElementById("hobby").value.trim();
    const hobbyExperience = Number(document.getElementById("exp").value);
    return { name, age, hobby, hobbyExperience };
}
// Заповнює селект кольорами з Enum
function fillColorSelect(select) {
    Object.entries(PageColor).forEach(([label, value]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.append(option);
    });
}
// Перебирає Enum у циклі та виводить усі значення списком
function renderColorList(container) {
    const list = document.createElement("ul");
    Object.values(PageColor).forEach((value) => {
        const item = document.createElement("li");
        item.textContent = value;
        list.append(item);
    });
    container.replaceChildren(list);
}
const colorSelect = document.getElementById("color");
const resultBlock = document.getElementById("result");
const colorsBlock = document.getElementById("colors");
fillColorSelect(colorSelect);
renderColorList(colorsBlock);
// Зміна кольору фону на основі вибраного значення
colorSelect.addEventListener("change", () => {
    document.body.style.backgroundColor = colorSelect.value;
});
// Обробка натискання на кнопку
document.getElementById("run").addEventListener("click", () => {
    const user = readUserInfo();
    const greeting = buildGreeting(user.name, user.age);
    const hobbyMessage = buildHobbyMessage(user.hobby, user.hobbyExperience);
    resultBlock.replaceChildren(document.createTextNode(`${greeting} Твоє хобі — ${user.hobby}. ${hobbyMessage}`));
});
