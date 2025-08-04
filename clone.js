function toggleLanguage() {
  const btn = document.querySelector(".footer-bottom button");
  if (btn.textContent.includes("English")) {
    btn.textContent = "🌐 हिंदी (IN)";
  } else {
    btn.textContent = "🌐 English (IN)";
  }
}
