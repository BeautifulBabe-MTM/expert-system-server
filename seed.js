import mongoose from "mongoose";
import dotenv from "dotenv";
import Software from "./models/Software.js";

dotenv.config();

const data = [
  // 🧾 ОФІСНІ ПРОГРАМИ
  {
    name: "LibreOffice",
    category: "Офісні програми",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["офіс", "навчання"],
    description: "Безкоштовний офісний пакет з підтримкою документів Microsoft Office."
  },
  {
    name: "Microsoft Office",
    category: "Офісні програми",
    os: ["Windows", "macOS"],
    free: false,
    suitableFor: ["досвідчений", "професіонал"],
    purpose: ["офіс"],
    description: "Комерційний офісний пакет із Word, Excel, PowerPoint."
  },
  {
    name: "WPS Office",
    category: "Офісні програми",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["офіс", "навчання"],
    description: "Зручний офісний пакет із сучасним інтерфейсом і підтримкою форматів DOCX, XLSX, PPTX."
  },
  {
    name: "Google Docs",
    category: "Офісні програми",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений", "професіонал"],
    purpose: ["офіс", "навчання"],
    description: "Онлайн-редактор документів із спільною роботою та автозбереженням."
  },

  // 💻 РОЗРОБКА
  {
    name: "Visual Studio Code",
    category: "Розробка",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений", "професіонал"],
    purpose: ["розробка"],
    description: "Безкоштовний редактор коду від Microsoft із підтримкою розширень."
  },
  {
    name: "JetBrains IntelliJ IDEA",
    category: "Розробка",
    os: ["Windows", "Linux", "macOS"],
    free: false,
    suitableFor: ["досвідчений", "професіонал"],
    purpose: ["розробка"],
    description: "Потужне середовище для розробки Java та інших мов із глибоким аналізом коду."
  },
  {
    name: "PyCharm",
    category: "Розробка",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["досвідчений", "професіонал"],
    purpose: ["розробка"],
    description: "IDE для Python від JetBrains із автодоповненням, налагодженням і віртуальними середовищами."
  },
  {
    name: "Android Studio",
    category: "Розробка",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["досвідчений", "професіонал"],
    purpose: ["розробка"],
    description: "Офіційна IDE для Android-розробки з емулятором і візуальним редактором інтерфейсу."
  },
  {
    name: "Sublime Text",
    category: "Розробка",
    os: ["Windows", "Linux", "macOS"],
    free: false,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["розробка"],
    description: "Легкий і швидкий редактор тексту з потужними можливостями для програмістів."
  },

  // 🎨 ДИЗАЙН / ГРАФІКА
  {
    name: "Adobe Photoshop",
    category: "Графіка та дизайн",
    os: ["Windows", "macOS"],
    free: false,
    suitableFor: ["досвідчений", "професіонал"],
    purpose: ["мультимедіа", "дизайн"],
    description: "Професійний редактор растрової графіки."
  },
  {
    name: "GIMP",
    category: "Графіка та дизайн",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["мультимедіа", "дизайн"],
    description: "Безкоштовна альтернатива Photoshop для редагування зображень."
  },
  {
    name: "Inkscape",
    category: "Графіка та дизайн",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["дизайн"],
    description: "Редактор векторної графіки, аналог Adobe Illustrator."
  },
  {
    name: "Blender",
    category: "3D моделювання",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["досвідчений", "професіонал"],
    purpose: ["мультимедіа", "дизайн"],
    description: "Потужний інструмент для створення 3D-моделей, анімації та візуалізації."
  },
  {
    name: "Adobe Illustrator",
    category: "Графіка та дизайн",
    os: ["Windows", "macOS"],
    free: false,
    suitableFor: ["професіонал"],
    purpose: ["дизайн"],
    description: "Професійний редактор векторної графіки."
  },

  // 🎮 ІГРИ / ПЛАТФОРМИ
  {
    name: "Steam",
    category: "Ігри",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["ігри"],
    description: "Популярна платформа для купівлі та запуску комп’ютерних ігор."
  },
  {
    name: "Epic Games Launcher",
    category: "Ігри",
    os: ["Windows", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["ігри"],
    description: "Платформа для ігор від Epic Games з безкоштовними релізами щотижня."
  },
  {
    name: "Discord",
    category: "Комунікації / Ігри",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["ігри", "комунікації"],
    description: "Чат і голосовий сервіс для геймерів і спільнот."
  },

  // 🎧 МУЛЬТИМЕДІА
  {
    name: "VLC Media Player",
    category: "Мультимедіа",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["мультимедіа"],
    description: "Медіаплеєр, що відтворює будь-які аудіо- та відеоформати."
  },
  {
    name: "Audacity",
    category: "Мультимедіа",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["мультимедіа", "навчання"],
    description: "Безкоштовний редактор аудіо для запису, обрізання й обробки звуку."
  },
  {
    name: "Spotify",
    category: "Мультимедіа",
    os: ["Windows", "macOS", "Linux"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["мультимедіа"],
    description: "Стрімінговий сервіс для прослуховування музики."
  },

  // 🧠 НАВЧАННЯ
  {
    name: "Anki",
    category: "Навчання",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["навчання"],
    description: "Програма для запам’ятовування інформації з використанням флеш-карт."
  },
  {
    name: "GeoGebra",
    category: "Навчання",
    os: ["Windows", "Linux", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["навчання"],
    description: "Інструмент для побудови графіків і вивчення математики."
  },
  {
    name: "Notion",
    category: "Організація / Навчання",
    os: ["Windows", "macOS"],
    free: true,
    suitableFor: ["новачок", "досвідчений", "професіонал"],
    purpose: ["навчання", "офіс"],
    description: "Зручний застосунок для ведення нотаток, баз даних і планування проєктів."
  },
  {
    name: "Obsidian",
    category: "Організація / Навчання",
    os: ["Windows", "macOS", "Linux"],
    free: true,
    suitableFor: ["досвідчений", "професіонал"],
    purpose: ["навчання", "офіс"],
    description: "Інструмент для зберігання нотаток у вигляді пов’язаних markdown-файлів."
  },

  // ⚙️ СИСТЕМНІ УТИЛІТИ
  {
    name: "7-Zip",
    category: "Системні утиліти",
    os: ["Windows"],
    free: true,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["офіс", "система"],
    description: "Архіватор із високим ступенем стиснення."
  },
  {
    name: "WinRAR",
    category: "Системні утиліти",
    os: ["Windows"],
    free: false,
    suitableFor: ["новачок", "досвідчений"],
    purpose: ["офіс", "система"],
    description: "Популярний архіватор файлів із зручним інтерфейсом."
  },
  {
    name: "CCleaner",
    category: "Системні утиліти",
    os: ["Windows"],
    free: true,
    suitableFor: ["новачок"],
    purpose: ["система"],
    description: "Інструмент для очищення системи від непотрібних файлів."
  },
  {
    name: "Docker Desktop",
    category: "Системні утиліти",
    os: ["Windows", "macOS"],
    free: true,
    suitableFor: ["професіонал"],
    purpose: ["розробка"],
    description: "Платформа для контейнеризації додатків і мікросервісів."
  },
  {
    name: "VMware Workstation",
    category: "Системні утиліти",
    os: ["Windows", "Linux"],
    free: false,
    suitableFor: ["досвідчений", "професіонал"],
    purpose: ["розробка", "система"],
    description: "Професійне середовище для створення та управління віртуальними машинами."
  }
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ Підключено до MongoDB");
    await Software.deleteMany({});
    await Software.insertMany(data);
    console.log(`🌱 База даних успішно заповнена! (${data.length} об'єктів)`);
    mongoose.connection.close();
  })
  .catch((err) => console.error("Помилка при підключенні до MongoDB:", err));
