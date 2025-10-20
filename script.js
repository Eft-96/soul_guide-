const verses = {
  Love: [
    { verse: "He has created for you from yourselves mates that you may find tranquility in them. (Qur'an 30:21)", hadith: "The most complete of the believers in faith is the one who is best in character and kindest to his wife. (Tirmidhi)", explanation: "Love in Islam is built on mercy and kindness." },
    { verse: "And He placed between you affection and mercy. (Qur'an 30:21)", hadith: "None of you truly believes until he loves for his brother what he loves for himself. (Bukhari)", explanation: "Love is not just emotion, it’s empathy and care." }
  ],
  Sad: [
    { verse: "Verily, with hardship comes ease. (Qur'an 94:6)", hadith: "No fatigue or sorrow afflicts a Muslim but that Allah removes some of his sins thereby. (Bukhari)", explanation: "Sadness purifies and strengthens faith." },
    { verse: "So do not grieve; indeed Allah is with us. (Qur'an 9:40)", hadith: "Be patient, for what Allah has destined will surely come to pass.", explanation: "Sadness is temporary; Allah’s support is permanent." }
  ],
  // (add more emotions if you want)
  Happy: [
    { verse: "If you are grateful, I will surely increase you. (Qur'an 14:7)", hadith: "The most beloved deed to Allah is that which is consistent, even if small. (Bukhari)", explanation: "Happiness grows with gratitude." }
  ],
  Anxiety: [
    { verse: "Indeed, Allah is with those who are patient. (Qur'an 2:153)", hadith: "Be mindful of Allah, and He will protect you. (Tirmidhi)", explanation: "Calmness comes from remembrance." }
  ],
  Depressed: [
    { verse: "Do not lose hope, nor be sad. (Qur'an 3:139)", hadith: "Amazing is the affair of the believer! Everything that happens to him is good. (Muslim)", explanation: "Even hardship carries hidden mercy." }
  ],
  Fear: [
    { verse: "Whoever relies upon Allah – He is sufficient for him. (Qur'an 65:3)", hadith: "If you ask, ask Allah; if you seek help, seek it from Allah. (Tirmidhi)", explanation: "Trust removes fear." }
  ],
  Hope: [
    { verse: "Despair not of the mercy of Allah. (Qur'an 39:53)", hadith: "Allah is more merciful to His servants than a mother to her child. (Bukhari)", explanation: "Hope revives your heart." }
  ],
  Lonely: [
    { verse: "Indeed, my Lord is with me; He will guide me. (Qur'an 26:62)", hadith: "Remember Allah and He will remember you. (Tirmidhi)", explanation: "You are never alone with Allah." }
  ],
  Angry: [
    { verse: "Those who restrain anger and pardon people – Allah loves the doers of good. (Qur'an 3:134)", hadith: "The strong man is not he who defeats others, but who controls his anger. (Bukhari)", explanation: "Anger is strength when controlled." }
  ],
  Grateful: [
    { verse: "And few of My servants are truly grateful. (Qur'an 34:13)", hadith: "He who does not thank people does not thank Allah. (Abu Dawood)", explanation: "Gratitude brings light to life." }
  ]
};

// Home page buttons
if (document.querySelector(".emotion-btn")) {
  document.querySelectorAll(".emotion-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const emotion = btn.dataset.emotion;
      localStorage.setItem("emotion", emotion);
      window.location.href = "verse.html";
    });
  });
}

// Verse page
const emotion = localStorage.getItem("emotion");
const verseContainer = document.getElementById("verse-container");
const title = document.getElementById("emotion-title");

function loadNewVerse() {
  if (!emotion || !verses[emotion]) {
    verseContainer.innerHTML = "<p>No verse found for this emotion.</p>";
    return;
  }
  title.textContent = emotion + " 🌙";
  const random = verses[emotion][Math.floor(Math.random() * verses[emotion].length)];
  verseContainer.innerHTML = `
    <p><strong>Qur'an:</strong> ${random.verse}</p>
    <p><strong>Hadith:</strong> ${random.hadith}</p>
    <p><em>${random.explanation}</em></p>
  `;
}

if (verseContainer) loadNewVerse();

function goBack() {
  window.location.href = "index.html";
}
