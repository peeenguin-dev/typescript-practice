// Enum із трьома кольорами сторінки
enum PageColor {
  Light = "#f5f7fb",
  Mint = "#e6f7ef",
  Sand = "#fdf3e3",
}

interface UserInfo {
  name: string;
  age: number;
  hobby: string;
  hobbyExperience: number;
}

// Функція приймає ім'я та вік і повертає рядок-привітання
function buildGreeting(name: string, age: number): string {
  return `Привіт, ${name}! Тобі ${age} роки.`;
}

// Розширене привітання з хобі та досвідом (умовна логіка)
function buildHobbyMessage(hobby: string, experience: number): string {
  if (experience > 5) {
    return `Вау, ти справжній експерт у ${hobby}!`;
  }
  if (experience >= 1) {
    return `Чудово, ти вже маєш досвід у ${hobby}.`;
  }
  return "Все попереду! Починати нове хобі — це цікаво.";
}

function readUserInfo(): UserInfo {
  const name = (document.getElementById("name") as HTMLInputElement).value.trim();
  const age = Number((document.getElementById("age") as HTMLInputElement).value);
  const hobby = (document.getElementById("hobby") as HTMLInputElement).value.trim();
  const hobbyExperience = Number((document.getElementById("exp") as HTMLInputElement).value);
  return { name, age, hobby, hobbyExperience };
}

// Заповнює селект кольорами з Enum
function fillColorSelect(select: HTMLSelectElement): void {
  Object.entries(PageColor).forEach(([label, value]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.append(option);
  });
}

// Перебирає Enum у циклі та виводить усі значення списком
function renderColorList(container: HTMLElement): void {
  const list = document.createElement("ul");
  Object.values(PageColor).forEach((value) => {
    const item = document.createElement("li");
    item.textContent = value;
    list.append(item);
  });
  container.replaceChildren(list);
}

const colorSelect = document.getElementById("color") as HTMLSelectElement;
const resultBlock = document.getElementById("result") as HTMLElement;
const colorsBlock = document.getElementById("colors") as HTMLElement;

fillColorSelect(colorSelect);
renderColorList(colorsBlock);

// Зміна кольору фону на основі вибраного значення
colorSelect.addEventListener("change", () => {
  document.body.style.backgroundColor = colorSelect.value;
});

// Обробка натискання на кнопку
document.getElementById("run")!.addEventListener("click", () => {
  const user = readUserInfo();
  const greeting = buildGreeting(user.name, user.age);
  const hobbyMessage = buildHobbyMessage(user.hobby, user.hobbyExperience);
  resultBlock.replaceChildren(
    document.createTextNode(`${greeting} Твоє хобі — ${user.hobby}. ${hobbyMessage}`),
  );
});
