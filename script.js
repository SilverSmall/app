let use24Hour = true;
let alarmVolume = 0.7; // Global volume for all alarm sounds
let manualTime = null;
let manualTimeSetAt = 0; // timestamp when manualTime was set
let currentLanguage = 'uk'; // Початкова мова
let lastSelectedCustomSoundId = null; // NEW: ID останнього обраного custom звуку з IndexedDB

// Об'єкт для перекладів
const translations = {
    uk: {
        app_title: "Мульти-годинник",
        menu_heading: "Меню",
        clock_tab: "Годинник",
        alarm_tab: "Будильник",
        timer_tab: "Таймер",
        stopwatch_tab: "Секундомір",
        todo_tab: "Список справ",
        theme_auto: "Авто",
        theme_violet: "Фіолетова",
        theme_dark: "Темна",
        theme_light: "Світла",
        time_format_label: "12-годинний формат",
        sync_time_button: "Синхронізувати час",
        set_manual_time_button: "Встановити час вручну",
        language_label: "Мова:",
        alarm_heading: "Будильник",
        alarm_name_placeholder: "Назва будильника (необов'язково)",
        alarm_sound_label: "Звук будильника:",
        sound_standard: "Стандартний",
        sound_bell: "Дзвінок",
        sound_chime: "Куранти",
        sound_custom: "Власний звук",
        upload_custom_sound_label: "Завантажити свій звук:",
        custom_sound_info: "Рекомендовано .mp3, .wav до 5MB",
        delete_sound_button: "Видалити вибраний звук",
        alarm_repeat_label: "Повторювати:",
        day_monday: "ПН",
        day_tuesday: "ВТ",
        day_wednesday: "СР",
        day_thursday: "ЧТ",
        day_friday: "ПТ",
        day_saturday: "СБ",
        day_sunday: "НД",
        add_alarm_button: "Додати будильник",
        start_button: "Старт",
        pause_button: "Пауза",
        reset_button: "Скинути",
        set_manual_time_heading: "Встановити час вручну",
        set_button: "Встановити",
        cancel_button: "Скасувати",
        todo_empty_task: "Нова справа...",
        add_button: "Додати",
        alarm_triggered_title: "Будильник!",
        snooze_button: "Відкласти (5 хв)",
        dismiss_button: "Закрити",
        alarm_on: "Увімкнено",
        alarm_off: "Вимкнено",
        alarm_delete_confirm: "Ви впевнені, що хочете видалити цей будильник?",
        timer_finished_title: "Таймер завершено!",
        timer_finished_message: "Час вийшов.",
        audio_unlock_message: "Натисніть будь-де, щоб увімкнути звук",
        delete_button: "Видалити",
        day_once: "Одноразово",
        edit_button: "Редагувати",
        save_button: "Зберегти",
        cancel_edit_button: "Скасувати",
        no_alarms_message: "Немає будильників",
        volume_label: "Гучність:",
        preview_sound_button: "▶ Послухати",
        lap_button: "Коло",
        laps_heading: "Кола"
    },
    en: {
        app_title: "Multi-Clock",
        menu_heading: "Menu",
        clock_tab: "Clock",
        alarm_tab: "Alarm",
        timer_tab: "Timer",
        stopwatch_tab: "Stopwatch",
        todo_tab: "Todo List",
        theme_auto: "Auto",
        theme_violet: "Violet",
        theme_dark: "Dark",
        theme_light: "Light",
        time_format_label: "12-hour format",
        sync_time_button: "Sync Time",
        set_manual_time_button: "Set Manual Time",
        language_label: "Language:",
        alarm_heading: "Alarm",
        alarm_name_placeholder: "Alarm Name (optional)",
        alarm_sound_label: "Alarm Sound:",
        sound_standard: "Standard",
        sound_bell: "Bell",
        sound_chime: "Chime",
        sound_custom: "Custom Sound",
        upload_custom_sound_label: "Upload your sound:",
        custom_sound_info: "Recommended .mp3, .wav up to 5MB",
        delete_sound_button: "Delete Selected Sound",
        alarm_repeat_label: "Repeat:",
        day_monday: "MON",
        day_tuesday: "TUE",
        day_wednesday: "WED",
        day_thursday: "THU",
        day_friday: "FRI",
        day_saturday: "SAT",
        day_sunday: "SUN",
        add_alarm_button: "Add Alarm",
        start_button: "Start",
        pause_button: "Pause",
        reset_button: "Reset",
        set_manual_time_heading: "Set Manual Time",
        set_button: "Set",
        cancel_button: "Cancel",
        todo_empty_task: "New task...",
        add_button: "Add",
        alarm_triggered_title: "Alarm!",
        snooze_button: "Snooze (5 min)",
        dismiss_button: "Dismiss",
        alarm_on: "On",
        alarm_off: "Off",
        alarm_delete_confirm: "Are you sure you want to delete this alarm?",
        timer_finished_title: "Timer Finished!",
        timer_finished_message: "Time is up.",
        audio_unlock_message: "Click anywhere to enable audio",
        delete_button: "Delete",
        day_once: "Once",
        edit_button: "Edit",
        save_button: "Save",
        cancel_edit_button: "Cancel",
        no_alarms_message: "No alarms set",
        volume_label: "Volume:",
        preview_sound_button: "▶ Preview",
        lap_button: "Lap",
        laps_heading: "Laps"
    }
};


// === DOM Elements ===
const currentTimeDiv = document.getElementById('currentTime');
const currentDateDiv = document.getElementById('currentDate');
const currentDayDiv = document.getElementById('currentDay');
const timeFormatToggle = document.getElementById('timeFormatToggle');
const languageSelect = document.getElementById('languageSelect');

const alarmTimeInput = document.getElementById('alarmTimeInput');
const alarmNameInput = document.getElementById('alarmNameInput');
const alarmSoundSelect = document.getElementById('alarmSoundSelect');
const repeatDayCheckboxes = document.querySelectorAll('.repeat-days input[type="checkbox"]');
const alarmList = document.getElementById('alarmList');
const customSoundFileInput = document.getElementById('customSoundFileInput');
const customSoundUploadSection = document.getElementById('customSoundUploadSection');
const customSoundListSelect = document.getElementById('customSoundListSelect');
const deleteCustomSoundButton = document.getElementById('deleteCustomSoundButton');

const timerHoursInput = document.getElementById('timerHours');
const timerMinutesInput = document.getElementById('timerMinutes');
const timerSecondsInput = document.getElementById('timerSeconds');
const timerDisplay = document.getElementById('timerDisplay');

const stopwatchDisplay = document.getElementById('stopwatchDisplay');

const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');

const alarmSound = document.getElementById('alarmSound');
const bellSound = document.getElementById('bellSound');
const chimeSound = document.getElementById('chimeSound');
const timerEndSound = document.getElementById('timerEndSound');

const alarmModal = document.getElementById('alarmModal');
const manualTimeModal = document.getElementById('manualTimeModal');
const manualDateTimeInput = document.getElementById('manualDateTimeInput');

const menuBtn = document.querySelector('.menu-btn');
const sideMenu = document.getElementById('sideMenu');

const audioUnlockOverlay = document.getElementById('audioUnlockOverlay'); // NEW

let alarms = [];
let alarmIntervalId;
let currentPlayingAlarmId = null;
let currentAlarmModal = null; // Для відстеження активної модалки будильника

let timerIntervalId;
let timerEndTime;
let timerPaused = false;
let timerRemainingTime = 0;

let stopwatchIntervalId;
let stopwatchStartTime;
let stopwatchElapsedTime = 0;
let stopwatchRunning = false;


// === IndexedDB for Custom Sounds ===
let db;
const DB_NAME = 'AlarmClockDB';
const STORE_NAME = 'customSounds';
const DB_VERSION = 1;

function openDb() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
            db = event.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
            }
        };

        request.onsuccess = (event) => {
            db = event.target.result;
            resolve(db);
        };

        request.onerror = (event) => {
            console.error("IndexedDB error:", event.target.errorCode);
            reject(event.target.errorCode);
        };
    });
}

async function addCustomSound(name, dataURL) {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const sound = { name: name, dataURL: dataURL, timestamp: Date.now() };
    const request = store.add(sound);

    return new Promise((resolve, reject) => {
        request.onsuccess = () => {
            console.log("Custom sound added:", sound);
            resolve(request.result); // Returns the ID
        };
        request.onerror = (event) => {
            console.error("Error adding custom sound:", event.target.error);
            reject(event.target.error);
        };
    });
}

async function getCustomSound(id) {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(id);

    return new Promise((resolve, reject) => {
        request.onsuccess = () => {
            resolve(request.result);
        };
        request.onerror = (event) => {
            console.error("Error getting custom sound:", event.target.error);
            reject(event.target.error);
        };
    });
}

async function getAllCustomSounds() {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();

    return new Promise((resolve, reject) => {
        request.onsuccess = () => {
            resolve(request.result);
        };
        request.onerror = (event) => {
            console.error("Error getting all custom sounds:", event.target.error);
            reject(event.target.error);
        };
    });
}

async function deleteCustomSound(id) {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);

    return new Promise((resolve, reject) => {
        request.onsuccess = () => {
            console.log("Custom sound deleted:", id);
            resolve();
        };
        request.onerror = (event) => {
            console.error("Error deleting custom sound:", event.target.error);
            reject(event.target.error);
        };
    });
}

async function populateCustomSoundSelect() {
    const sounds = await getAllCustomSounds();
    customSoundListSelect.innerHTML = ''; // Clear previous options
    if (sounds.length > 0) {
        customSoundListSelect.style.display = 'block';
        deleteCustomSoundButton.style.display = 'inline-block';
        sounds.forEach(sound => {
            const option = document.createElement('option');
            option.value = sound.id;
            option.textContent = sound.name;
            customSoundListSelect.appendChild(option);
        });
        // Select the last selected sound if it exists in the list
        if (lastSelectedCustomSoundId && sounds.some(s => s.id === lastSelectedCustomSoundId)) {
            customSoundListSelect.value = lastSelectedCustomSoundId;
        } else {
            lastSelectedCustomSoundId = sounds[0].id; // Select the first one
        }
    } else {
        customSoundListSelect.style.display = 'none';
        deleteCustomSoundButton.style.display = 'none';
        lastSelectedCustomSoundId = null;
    }
}

customSoundFileInput.addEventListener('change', async (event) => {
    const file = event.target.files[0];
    if (file) {
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            alert("Файл занадто великий. Максимальний розмір - 5MB.");
            customSoundFileInput.value = ''; // Clear the input
            return;
        }

        const reader = new FileReader();
        reader.onload = async (e) => {
            const dataURL = e.target.result;
            const soundId = await addCustomSound(file.name, dataURL);
            lastSelectedCustomSoundId = soundId;
            await populateCustomSoundSelect();
            alarmSoundSelect.value = 'custom';
        };
        reader.readAsDataURL(file);
    }
});

deleteCustomSoundButton.addEventListener('click', async () => {
    const selectedSoundId = parseInt(customSoundListSelect.value);
    if (selectedSoundId && confirm(translations[currentLanguage]['alarm_delete_confirm'])) { // Re-using alarm_delete_confirm for generic confirmation
        await deleteCustomSound(selectedSoundId);
        await populateCustomSoundSelect();
        // If no custom sounds left, switch back to standard
        if (customSoundListSelect.style.display === 'none') {
            alarmSoundSelect.value = 'standard';
        }
    }
});


// Show/hide custom sound upload section
alarmSoundSelect.addEventListener('change', () => {
    if (alarmSoundSelect.value === 'custom') {
        customSoundUploadSection.style.display = 'block';
    } else {
        customSoundUploadSection.style.display = 'none';
    }
});


// === Time and Date Functions ===
function updateClock() {
    const now = manualTime ? new Date(manualTime.getTime() + (Date.now() - manualTimeSetAt)) : new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const formattedTime = formatTimeHMS(hours, minutes, seconds);

    currentTimeDiv.textContent = formattedTime;

    const optionsDate = { year: 'numeric', month: 'long', day: 'numeric' };
    currentDateDiv.textContent = now.toLocaleDateString(currentLanguage, optionsDate);

    const optionsDay = { weekday: 'long' };
    currentDayDiv.textContent = now.toLocaleDateString(currentLanguage, optionsDay);
}

function formatTimeHMS(h, m, s) {
    if (use24Hour) {
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    } else {
        const ampm = h >= 12 ? 'PM' : 'AM';
        const displayHours = h % 12 === 0 ? 12 : h % 12;
        return `${String(displayHours).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')} ${ampm}`;
    }
}

function formatTime(totalMinutes) {
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;

    if (use24Hour) {
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    } else {
        const ampm = h >= 12 ? 'PM' : 'AM';
        const displayHours = h % 12 === 0 ? 12 : h % 12;
        return `${String(displayHours).padStart(2, '0')}:${String(m).padStart(2, '0')} ${ampm}`;
    }
}

function syncTime() {
    manualTime = null;
    manualTimeSetAt = 0;
    updateClock();
    saveManualTime();
}

function showManualTimeModal() {
    const now = manualTime || new Date();
    // Format to YYYY-MM-DDTHH:mm for datetime-local input
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    manualDateTimeInput.value = `${year}-${month}-${day}T${hours}:${minutes}`;
    manualTimeModal.style.display = 'flex';
}

function closeManualTimeModal() {
    manualTimeModal.style.display = 'none';
}

function setManualTime() {
    const dateTimeString = manualDateTimeInput.value;
    if (dateTimeString) {
        manualTime = new Date(dateTimeString);
        manualTimeSetAt = Date.now();
        updateClock();
        saveManualTime();
        closeManualTimeModal();
    } else {
        alert("Будь ласка, оберіть дату і час.");
    }
}

function saveManualTime() {
    localStorage.setItem('manualTime', manualTime ? manualTime.toISOString() : '');
    localStorage.setItem('manualTimeSetAt', manualTime ? manualTimeSetAt.toString() : '');
}

function loadManualTime() {
    const savedManualTime = localStorage.getItem('manualTime');
    const savedManualTimeSetAt = localStorage.getItem('manualTimeSetAt');
    if (savedManualTime && savedManualTimeSetAt) {
        manualTime = new Date(savedManualTime);
        manualTimeSetAt = parseInt(savedManualTimeSetAt);
    }
}

// === Time Format Toggle ===
timeFormatToggle.addEventListener('change', () => {
    use24Hour = !timeFormatToggle.checked;
    updateClock();
    saveTimeFormat();
    renderAlarms(); // Перерендерити будильники, щоб оновити формат часу
});

function saveTimeFormat() {
    localStorage.setItem('use24Hour', use24Hour);
}

function loadTimeFormat() {
    const savedFormat = localStorage.getItem('use24Hour');
    if (savedFormat !== null) {
        use24Hour = (savedFormat === 'true');
        timeFormatToggle.checked = !use24Hour;
    }
}

// === Language ===
languageSelect.addEventListener('change', () => {
    currentLanguage = languageSelect.value;
    applyLanguage();
    saveLanguage();
});

function applyLanguage() {
    document.querySelectorAll('[data-lang-key]').forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                element.setAttribute('placeholder', translations[currentLanguage][key]);
            } else {
                element.textContent = translations[currentLanguage][key];
            }
        }
    });
    // Оновлення для особливих випадків
    updateClock();
    renderAlarms(); // Перерендерити для оновлення тексту кнопок
    // Оновити текст повідомлення про розблокування аудіо
    document.getElementById('audioUnlockOverlay').querySelector('span').textContent = translations[currentLanguage]['audio_unlock_message'];
}

function saveLanguage() {
    localStorage.setItem('language', currentLanguage);
}

function loadLanguage() {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
        currentLanguage = savedLanguage;
        languageSelect.value = savedLanguage;
    }
}


// === Alarm Functions ===
function addAlarm() {
    const time = alarmTimeInput.value;
    const name = alarmNameInput.value.trim();
    const sound = alarmSoundSelect.value;
    const customSoundId = sound === 'custom' ? parseInt(customSoundListSelect.value) : null;
    const repeatDays = Array.from(repeatDayCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.dataset.day);

    if (!time) {
        alert("Будь ласка, оберіть час для будильника.");
        return;
    }

    const newAlarm = {
        id: Date.now(), // Унікальний ID
        time: time,
        name: name,
        sound: sound,
        customSoundId: customSoundId,
        repeatDays: repeatDays,
        enabled: true,
        timeoutId: null // Для зберігання ID setTimeout
    };

    alarms.push(newAlarm);
    saveAlarms();
    renderAlarms();
    setNextAlarm(); // Перерахувати наступний будильник

    // Clear form
    alarmTimeInput.value = '';
    alarmNameInput.value = '';
    alarmSoundSelect.value = 'standard';
    repeatDayCheckboxes.forEach(cb => cb.checked = false);
    customSoundUploadSection.style.display = 'none'; // Hide custom sound section
}

function renderAlarms() {
    alarmList.innerHTML = '';
    if (alarms.length === 0) {
        // alarmList.innerHTML = `<li class="no-alarms">${translations[currentLanguage]['no_alarms_message']}</li>`; // If you want a "no alarms" message
    }
    alarms.forEach(alarm => {
        const li = document.createElement('li');
        li.classList.add('alarm-item');

        const displayTime = formatTime(
            parseInt(alarm.time.split(':')[0]) * 60 + parseInt(alarm.time.split(':')[1])
        );

        let repeatText = alarm.repeatDays.length > 0
            ? alarm.repeatDays.map(dayKey => translations[currentLanguage][`day_${dayKey}`]).join(', ')
            : translations[currentLanguage]['day_once'] || 'Одноразово'; // 'day_once' needs to be added to translations

        li.innerHTML = `
            <span>${displayTime}</span>
            <span class="alarm-name">${alarm.name || translations[currentLanguage]['alarm_heading']}</span>
            <span class="alarm-repeat">${repeatText}</span>
            <button class="alarm-toggle-btn ${alarm.enabled ? 'alarm-toggle-on' : 'alarm-toggle-off'}" onclick="toggleAlarm(${alarm.id})">
                ${alarm.enabled ? translations[currentLanguage]['alarm_on'] : translations[currentLanguage]['alarm_off']}
            </button>
            <button class="delete-button" onclick="deleteAlarm(${alarm.id})">${translations[currentLanguage]['delete_button'] || 'Видалити'}</button>
        `;
        alarmList.appendChild(li);
    });
}

function toggleAlarm(id) {
    const alarm = alarms.find(a => a.id === id);
    if (alarm) {
        alarm.enabled = !alarm.enabled;
        if (!alarm.enabled && alarm.timeoutId) {
            clearTimeout(alarm.timeoutId);
            alarm.timeoutId = null;
        }
        saveAlarms();
        renderAlarms();
        setNextAlarm(); // Перерахувати наступний будильник
    }
}

function deleteAlarm(id) {
    if (confirm(translations[currentLanguage]['alarm_delete_confirm'])) {
        const alarm = alarms.find(a => a.id === id);
        if (alarm && alarm.timeoutId) {
            clearTimeout(alarm.timeoutId);
        }
        alarms = alarms.filter(a => a.id !== id);
        saveAlarms();
        renderAlarms();
        setNextAlarm(); // Перерахувати наступний будильник
    }
}

function saveAlarms() {
    localStorage.setItem('alarms', JSON.stringify(alarms));
}

function loadAlarms() {
    const savedAlarms = localStorage.getItem('alarms');
    if (savedAlarms) {
        alarms = JSON.parse(savedAlarms);
        renderAlarms();
        setNextAlarm(); // Встановити будильник після завантаження
    }
}

function setNextAlarm() {
    // Clear any existing alarms
    alarms.forEach(alarm => {
        if (alarm.timeoutId) {
            clearTimeout(alarm.timeoutId);
            alarm.timeoutId = null;
        }
    });

    const now = manualTime || new Date();
    let nextAlarm = null;
    let minDelay = Infinity;

    alarms.filter(a => a.enabled).forEach(alarm => {
        const [alarmHour, alarmMinute] = alarm.time.split(':').map(Number);
        const alarmDateTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), alarmHour, alarmMinute, 0);

        let delay = alarmDateTime.getTime() - now.getTime();

        // If alarm is in the past, consider it for tomorrow or next repeat day
        if (delay < 0) {
            alarmDateTime.setDate(alarmDateTime.getDate() + 1);
            delay = alarmDateTime.getTime() - now.getTime();
        }

        // Handle repeat days
        if (alarm.repeatDays && alarm.repeatDays.length > 0) {
            let foundNextDay = false;
            let currentDayIndex = now.getDay(); // 0 for Sunday, 1 for Monday...
            let daysToAdd = 0;

            // Map JS getDay() to our string days
            const dayMap = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
            const targetDayIndices = alarm.repeatDays.map(day => dayMap.indexOf(day));

            // If the alarm time for today/tomorrow passed, find the next valid repeat day
            for (let i = 0; i < 7; i++) {
                const checkDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), alarmHour, alarmMinute, 0);
                checkDate.setDate(now.getDate() + i);
                const checkDayIndex = checkDate.getDay();

                if (targetDayIndices.includes(checkDayIndex)) {
                    // If it's today and time hasn't passed yet, or a future day
                    if (checkDate.getTime() > now.getTime()) {
                        delay = checkDate.getTime() - now.getTime();
                        foundNextDay = true;
                        break;
                    }
                }
            }
            if (!foundNextDay) {
                // Should not happen if loop correctly covers 7 days, but as a fallback
                // find the first repeat day in the next week
                const nextWeekAlarmDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), alarmHour, alarmMinute, 0);
                nextWeekAlarmDate.setDate(nextWeekAlarmDate.getDate() + 7);
                delay = nextWeekAlarmDate.getTime() - now.getTime();
            }

        } else { // One-time alarm
            // If it's a one-time alarm and its time has passed for today, disable it
            if (alarmDateTime.getTime() <= now.getTime()) {
                alarm.enabled = false; // Disable it
                saveAlarms();
                renderAlarms(); // Re-render to show it's disabled
                return; // Don't set timeout for this alarm
            }
        }


        if (delay > 0 && delay < minDelay) {
            minDelay = delay;
            nextAlarm = alarm;
        }
    });

    if (nextAlarm) {
        // Set a timeout for the next alarm
        nextAlarm.timeoutId = setTimeout(() => triggerAlarm(nextAlarm.id), minDelay);
        console.log(`Наступний будильник встановлено на: ${new Date(now.getTime() + minDelay).toLocaleString()} (ID: ${nextAlarm.id})`);
    } else {
        console.log("Немає активних будильників для встановлення.");
    }
}

// NEW: Centralized function to play alarm sound
async function playAlarmSound(alarm) {
    let soundElement;
    let playPromise;

    // Stop any currently playing alarm sound
    stopAlarmSound();

    if (alarm.sound === 'custom' && alarm.customSoundId) {
        try {
            const soundData = await getCustomSound(alarm.customSoundId);
            if (soundData && soundData.dataURL) {
                soundElement = new Audio(soundData.dataURL);
            } else {
                console.warn("Custom sound not found or dataURL missing. Falling back to standard sound.");
                soundElement = alarmSound;
            }
        } catch (e) {
            console.error("Error retrieving custom sound:", e);
            soundElement = alarmSound; // Fallback
        }
    } else if (alarm.sound === 'bell') {
        soundElement = bellSound;
    } else if (alarm.sound === 'chime') {
        soundElement = chimeSound;
    } else if (alarm.sound === 'timer_end') {
        soundElement = timerEndSound;
    } else {
        soundElement = alarmSound; // Standard
    }

    if (soundElement) {
        soundElement.loop = true;
        soundElement.currentTime = 0;
        soundElement.volume = alarmVolume;

        playPromise = soundElement.play();

        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.error("Error playing sound (likely autoplay blocked or user interaction needed):", error);
                if (audioUnlockOverlay.style.display !== 'flex') {
                    audioUnlockOverlay.style.display = 'flex';
                }
            });
        }
        currentPlayingAlarmSoundElement = soundElement;
    }
}

function saveVolume() {
    localStorage.setItem('alarmVolume', alarmVolume);
}

function loadVolume() {
    const saved = localStorage.getItem('alarmVolume');
    if (saved !== null) {
        alarmVolume = parseFloat(saved);
        const slider = document.getElementById('volumeSlider');
        const valDisplay = document.getElementById('volumeValue');
        if (slider) slider.value = Math.round(alarmVolume * 100);
        if (valDisplay) valDisplay.textContent = Math.round(alarmVolume * 100) + '%';
    }
}


function stopAlarmSound() {
    if (currentPlayingAlarmSoundElement) {
        currentPlayingAlarmSoundElement.pause();
        currentPlayingAlarmSoundElement.currentTime = 0;
        currentPlayingAlarmSoundElement = null;
    }
}

let currentPlayingAlarmSoundElement = null;
let previewSoundElement = null;

async function previewSound() {
    // Stop any preview already playing
    if (previewSoundElement) {
        previewSoundElement.pause();
        previewSoundElement.currentTime = 0;
        previewSoundElement = null;
        const btn = document.getElementById('previewSoundBtn');
        if (btn) btn.textContent = translations[currentLanguage]['preview_sound_button'];
        return;
    }

    const sound = alarmSoundSelect.value;
    let soundElement;

    if (sound === 'custom' && lastSelectedCustomSoundId) {
        try {
            const soundData = await getCustomSound(lastSelectedCustomSoundId);
            if (soundData && soundData.dataURL) {
                soundElement = new Audio(soundData.dataURL);
            }
        } catch (e) { /* fallback */ }
    } else if (sound === 'bell') {
        soundElement = bellSound.cloneNode();
    } else if (sound === 'chime') {
        soundElement = chimeSound.cloneNode();
    } else {
        soundElement = alarmSound.cloneNode();
    }

    if (soundElement) {
        soundElement.volume = alarmVolume;
        soundElement.loop = false;
        previewSoundElement = soundElement;
        const btn = document.getElementById('previewSoundBtn');
        if (btn) btn.textContent = '⏹ Стоп';
        soundElement.play().catch(() => {});
        soundElement.onended = () => {
            previewSoundElement = null;
            if (btn) btn.textContent = translations[currentLanguage]['preview_sound_button'];
        };
    }
}

function triggerAlarm(alarmId) {
    const alarm = alarms.find(a => a.id === alarmId);
    if (!alarm || !alarm.enabled) return;

    // Play the sound
    playAlarmSound(alarm);

    currentPlayingAlarmId = alarmId;
    currentAlarmModal = document.getElementById('alarmModal');
    document.getElementById('modalAlarmTitle').textContent = alarm.name || translations[currentLanguage]['alarm_triggered_title'];
    document.getElementById('modalAlarmTime').textContent = formatTime(
        parseInt(alarm.time.split(':')[0]) * 60 + parseInt(alarm.time.split(':')[1])
    );
    currentAlarmModal.style.display = 'flex';

    // Ensure buttons are clickable (event listeners are handled in dismiss/snooze)
    document.getElementById('snoozeButton').onclick = () => snoozeAlarm(alarm.id);
    document.getElementById('dismissButton').onclick = () => dismissAlarm(alarm.id);

    // Disable the alarm if it's a one-time alarm
    if (alarm.repeatDays.length === 0) {
        alarm.enabled = false;
        saveAlarms();
        renderAlarms();
    }

    setNextAlarm(); // Re-evaluate and set the next alarm
}


function dismissAlarm(id) {
    stopAlarmSound();
    if (currentAlarmModal) {
        currentAlarmModal.style.display = 'none';
        currentAlarmModal = null;
    }
    currentPlayingAlarmId = null;
}

function snoozeAlarm(id) {
    stopAlarmSound();
    if (currentAlarmModal) {
        currentAlarmModal.style.display = 'none';
        currentAlarmModal = null;
    }
    currentPlayingAlarmId = null;

    const alarm = alarms.find(a => a.id === id);
    if (alarm) {
        // Set a new temporary alarm for 5 minutes later
        const now = manualTime || new Date();
        const snoozeTime = new Date(now.getTime() + 5 * 60 * 1000); // 5 minutes from now

        const tempAlarm = {
            id: Date.now(), // New ID for snooze
            time: `${String(snoozeTime.getHours()).padStart(2, '0')}:${String(snoozeTime.getMinutes()).padStart(2, '0')}`,
            name: (alarm.name || translations[currentLanguage]['alarm_heading']) + " (Відкладено)",
            sound: alarm.sound,
            customSoundId: alarm.customSoundId,
            repeatDays: [], // Snooze is always one-time
            enabled: true,
            timeoutId: null
        };
        alarms.push(tempAlarm);
        saveAlarms();
        renderAlarms();
        setNextAlarm(); // Re-evaluate and set the next alarm including snooze
    }
}


// === Timer Functions ===
let timerTotalSeconds = 0; // Track total for progress bar

function updateTimerDisplay() {
    const now = new Date();
    const remaining = Math.max(0, timerEndTime - now.getTime());

    timerRemainingTime = remaining;

    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

    timerDisplay.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    // Update progress bar
    const progressBar = document.getElementById('timerProgressBar');
    if (progressBar && timerTotalSeconds > 0) {
        const elapsed = timerTotalSeconds * 1000 - remaining;
        const pct = Math.min(100, (elapsed / (timerTotalSeconds * 1000)) * 100);
        progressBar.style.width = pct + '%';
    }

    if (remaining === 0) {
        clearInterval(timerIntervalId);
        timerIntervalId = null;
        if (progressBar) progressBar.style.width = '100%';
        playAlarmSound({ sound: 'timer_end' });
        showModal(translations[currentLanguage]['timer_finished_title'], translations[currentLanguage]['timer_finished_message']);
        timerPaused = false;
    }
}

function startTimer() {
    if (timerIntervalId) return; // Already running

    let totalSeconds;
    if (timerPaused) {
        totalSeconds = Math.floor(timerRemainingTime / 1000);
        timerPaused = false;
    } else {
        const hours = parseInt(timerHoursInput.value) || 0;
        const minutes = parseInt(timerMinutesInput.value) || 0;
        const seconds = parseInt(timerSecondsInput.value) || 0;
        totalSeconds = (hours * 3600) + (minutes * 60) + seconds;
    }

    if (totalSeconds <= 0) {
        alert("Будь ласка, введіть дійсний час для таймера.");
        return;
    }

    if (!timerPaused) timerTotalSeconds = totalSeconds;

    const now = new Date();
    timerEndTime = now.getTime() + (totalSeconds * 1000);

    timerIntervalId = setInterval(updateTimerDisplay, 1000);
    updateTimerDisplay(); // immediate update
}

function pauseTimer() {
    if (timerIntervalId) {
        clearInterval(timerIntervalId);
        timerIntervalId = null;
        timerPaused = true;
    }
}

function resetTimer() {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
    timerPaused = false;
    timerRemainingTime = 0;
    timerTotalSeconds = 0;
    timerDisplay.textContent = "00:00:00";
    timerHoursInput.value = "0";
    timerMinutesInput.value = "0";
    timerSecondsInput.value = "0";
    const progressBar = document.getElementById('timerProgressBar');
    if (progressBar) progressBar.style.width = '0%';
    stopAlarmSound();
    if (currentAlarmModal && currentAlarmModal.style.display === 'flex') {
        currentAlarmModal.style.display = 'none';
    }
}

function showModal(title, message) {
    currentAlarmModal = document.getElementById('alarmModal'); // Re-use alarm modal for simplicity
    document.getElementById('modalAlarmTitle').textContent = title;
    document.getElementById('modalAlarmTime').textContent = message;
    document.getElementById('snoozeButton').style.display = 'none'; // Hide snooze for timer
    document.getElementById('dismissButton').style.display = 'inline-block';
    document.getElementById('dismissButton').onclick = () => {
        currentAlarmModal.style.display = 'none';
        stopAlarmSound();
        currentAlarmModal = null;
    };
    currentAlarmModal.style.display = 'flex';
}


// === Stopwatch Functions ===
function updateStopwatchDisplay() {
    stopwatchElapsedTime = Date.now() - stopwatchStartTime;

    const hours = Math.floor(stopwatchElapsedTime / (1000 * 60 * 60));
    const minutes = Math.floor((stopwatchElapsedTime % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((stopwatchElapsedTime % (1000 * 60)) / 1000);
    const milliseconds = Math.floor((stopwatchElapsedTime % 1000) / 10);

    stopwatchDisplay.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(2, '0')}`;
}

function startStopwatch() {
    if (stopwatchRunning) return;
    stopwatchRunning = true;
    stopwatchStartTime = Date.now() - stopwatchElapsedTime;
    stopwatchIntervalId = setInterval(updateStopwatchDisplay, 10);
}

function stopStopwatch() {
    stopwatchRunning = false;
    clearInterval(stopwatchIntervalId);
}

let laps = [];

function addLap() {
    if (!stopwatchRunning) return;
    const display = stopwatchDisplay.textContent;
    laps.push({ num: laps.length + 1, time: display });
    renderLaps();
}

function renderLaps() {
    const lapList = document.getElementById('lapList');
    if (!lapList) return;
    lapList.innerHTML = '';
    [...laps].reverse().forEach(lap => {
        const li = document.createElement('li');
        li.classList.add('lap-item');
        li.textContent = `#${lap.num}  ${lap.time}`;
        lapList.appendChild(li);
    });
}

function resetStopwatch() {
    stopStopwatch();
    stopwatchElapsedTime = 0;
    laps = [];
    stopwatchDisplay.textContent = "00:00:00.00";
    renderLaps();
}


// === Todo List Functions ===
function addTodo() {
    const todoText = todoInput.value.trim();
    if (todoText === '') {
        alert(translations[currentLanguage]['todo_empty_task']);
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: todoText,
        completed: false
    };

    todos.push(newTodo);
    saveTodos();
    renderTodos();
    todoInput.value = '';
}

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.classList.add('todo-item');
        if (todo.completed) li.classList.add('completed');
        li.setAttribute('draggable', 'true');
        li.dataset.id = todo.id;

        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? 'checked' : ''} onclick="toggleTodoComplete(${todo.id})">
            <span class="todo-text">${todo.text}</span>
            <button class="edit-button" onclick="startEditTodo(${todo.id})">${translations[currentLanguage]['edit_button'] || 'Редагувати'}</button>
            <button class="delete-button" onclick="deleteTodo(${todo.id})">${translations[currentLanguage]['delete_button'] || 'Видалити'}</button>
        `;
        todoList.appendChild(li);
    });
    addTodoDragListeners();
}

function startEditTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    const li = todoList.querySelector(`[data-id="${id}"]`);
    if (!li) return;

    li.setAttribute('draggable', 'false');
    li.innerHTML = `
        <input type="checkbox" ${todo.completed ? 'checked' : ''} disabled>
        <input type="text" class="edit-todo-input" value="${todo.text.replace(/"/g, '&quot;')}" id="editInput_${id}">
        <button class="save-edit-button" onclick="saveTodoEdit(${id})">${translations[currentLanguage]['save_button'] || 'Зберегти'}</button>
        <button class="cancel-edit-button" onclick="renderTodos()">${translations[currentLanguage]['cancel_edit_button'] || 'Скасувати'}</button>
    `;
    const input = document.getElementById(`editInput_${id}`);
    if (input) { input.focus(); input.select(); }
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') saveTodoEdit(id);
        if (e.key === 'Escape') renderTodos();
    });
}

function saveTodoEdit(id) {
    const input = document.getElementById(`editInput_${id}`);
    if (!input) return;
    const newText = input.value.trim();
    if (!newText) return;
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.text = newText;
        saveTodos();
        renderTodos();
    }
}

function toggleTodoComplete(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
        renderTodos();
    }
}

let todos = []; // Переміщено сюди, щоб було ініціалізовано перед loadTodos

// === Drag and Drop for Todos ===
function addTodoDragListeners() {
    const todoItems = document.querySelectorAll('.todo-item');
    todoItems.forEach(item => {
        item.addEventListener('dragstart', dragStart);
        item.addEventListener('dragover', dragOver);
        item.addEventListener('drop', drop);
        item.addEventListener('dragend', dragEnd);
    });
}

let draggedItem = null;

function dragStart(e) {
    draggedItem = this;
    setTimeout(() => this.classList.add('dragging'), 0);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', this.innerHTML);
}

function dragOver(e) {
    e.preventDefault(); // Necessary to allow drop
    const afterElement = getDragAfterElement(todoList, e.clientY);
    if (afterElement == null) {
        todoList.appendChild(draggedItem);
    } else {
        todoList.insertBefore(draggedItem, afterElement);
    }
}

function drop(e) {
    e.preventDefault();
    // This event fires on the target, so the list order is already updated by dragOver
}

function dragEnd() {
    this.classList.remove('dragging');
    draggedItem = null;
    updateTodoOrder(); // Save the new order
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.todo-item:not(.dragging)')];

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: -Infinity }).element;
}

function updateTodoOrder() {
    const newOrder = [];
    document.querySelectorAll('.todo-item').forEach(item => {
        const id = parseInt(item.dataset.id);
        const originalTodo = todos.find(todo => todo.id === id);
        if (originalTodo) {
            newOrder.push(originalTodo);
        }
    });
    todos = newOrder;
    saveTodos();
}


// === Theme ===
const themeSelect = document.getElementById('themeSelect');
themeSelect.addEventListener('change', applyTheme);
function applyTheme() {
    const theme = themeSelect.value;
    document.body.classList.remove('theme-dark', 'theme-light', 'theme-violet');
    if (theme === 'dark') document.body.classList.add('theme-dark');
    else if (theme === 'light') document.body.classList.add('theme-light');
    else if (theme === 'violet') document.body.classList.add('theme-violet');
    else if (theme === 'auto') {
        // Apply theme based on system preference if 'auto' is selected
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.body.classList.add('theme-dark');
        } else {
            document.body.classList.add('theme-light');
        }
    }
    saveTheme();
}

function saveTheme() {
    localStorage.setItem('theme', themeSelect.value);
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        themeSelect.value = savedTheme;
    } else {
        // Default to 'auto' if no theme saved
        themeSelect.value = 'auto';
    }
    applyTheme();
}


let currentActiveTab = 'main';

function showTab(tabId) {
    document.querySelectorAll('.main-tab').forEach(tab => {
        tab.classList.remove('active');
        tab.style.animationName = 'fadeOut';
    });
    setTimeout(() => {
        const activeTab = document.getElementById(tabId + 'Tab');
        if (activeTab) {
            activeTab.classList.add('active');
            activeTab.style.animationName = 'fadeIn';
        }
    }, 100);

    // Highlight active menu button
    currentActiveTab = tabId;
    document.querySelectorAll('.menu-tab-btn').forEach(btn => {
        btn.classList.remove('active-tab');
    });
    const activeBtn = document.querySelector(`.menu-tab-btn[data-tab="${tabId}"]`);
    if (activeBtn) activeBtn.classList.add('active-tab');

    toggleMenu();
}

// === Side Menu Toggle ===
function toggleMenu() {
    sideMenu.classList.toggle('open');
    menuBtn.classList.toggle('active');
}

// Close menu when clicking outside (on desktop/larger screens)
document.addEventListener('click', (event) => {
    if (sideMenu.classList.contains('open') && !sideMenu.contains(event.target) && !menuBtn.contains(event.target)) {
        toggleMenu();
    }
});

// === Audio Unlock Logic (NEW) ===
let audioContextUnlocked = false;

function setupAudioUnlock() {
    if (audioContextUnlocked) return;

    // Спробувати відтворити кожен аудіо елемент
    const audioElements = [alarmSound, bellSound, chimeSound, timerEndSound];
    Promise.all(audioElements.map(audio => {
        if (audio) {
            audio.volume = 0; // Налаштуємо гучність на 0, щоб не було чути
            return audio.play().then(() => {
                audio.pause();
                audio.currentTime = 0;
                audio.volume = alarmVolume; // Повертаємо нормальну гучність
            }).catch(e => {
                console.warn("Failed to autoplay audio:", e);
                return Promise.reject(e); // Позначаємо, що аудіо не розблоковано
            });
        }
        return Promise.resolve();
    }))
        .then(() => {
            audioContextUnlocked = true;
            audioUnlockOverlay.style.display = 'none'; // Приховуємо оверлей
            console.log("Audio context unlocked successfully.");
        })
        .catch(() => {
            // Якщо хоча б один не вдалося відтворити (наприклад, через політику автозапуску)
            // Залишаємо оверлей і чекаємо кліку
            audioUnlockOverlay.style.display = 'flex';
            console.log("Audio context still locked, waiting for user interaction.");
        });
}


// === Initialization ===
// Event listeners for modals (moved here for better scope management)
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        if (alarmModal.style.display === 'flex') {
            dismissAlarm(currentPlayingAlarmId); // Викликаємо dismiss для поточного будильника
        }
        if (manualTimeModal.style.display === 'flex') {
            closeManualTimeModal();
        }
    }
});

window.addEventListener('click', (event) => {
    // Only close if the click is directly on the modal background
    if (alarmModal.style.display === 'flex' && event.target === alarmModal) {
        dismissAlarm(currentPlayingAlarmId);
    }
    if (event.target === manualTimeModal) {
        closeManualTimeModal();
    }
});


// Callbacks on page load
window.addEventListener('DOMContentLoaded', async () => {
    await openDb(); // Відкриваємо IndexedDB
    loadLanguage(); // Завантажуємо мову першою
    loadTodos();
    loadTimeFormat();
    loadAlarms();
    loadTheme();
    loadManualTime(); // FIX: was missing
    loadVolume();
    // При першому завантаженні, перевірити і показати секцію завантаження, якщо вибрано custom
    if (alarmSoundSelect.value === 'custom') {
        customSoundUploadSection.style.display = 'block';
    }
    await populateCustomSoundSelect(); // Заповнюємо список власних звуків

    // NEW: Attempt to unlock audio on DOMContentLoaded
    setupAudioUnlock();

    // Setup interval for clock only if not manual time
    setInterval(updateClock, 1000);
    updateClock(); // Initial clock update
});

// NEW: Add click listener to the overlay to unlock audio
audioUnlockOverlay.addEventListener('click', () => {
    setupAudioUnlock(); // Attempt to unlock audio on click
});

// Add listeners for custom sound select change (after populate)
customSoundListSelect.addEventListener('change', () => {
    lastSelectedCustomSoundId = parseInt(customSoundListSelect.value);
});

// Volume slider display sync
document.addEventListener('DOMContentLoaded', () => {
    const volSlider = document.getElementById('volumeSlider');
    const volValue = document.getElementById('volumeValue');
    if (volSlider && volValue) {
        volSlider.addEventListener('input', () => {
            volValue.textContent = volSlider.value + '%';
        });
    }
});