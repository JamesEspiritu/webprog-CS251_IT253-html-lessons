document.addEventListener("DOMContentLoaded", function () {
  const bgMusic = document.getElementById("bg-music");
  const audioToggle = document.getElementById("audio-toggle");
  const volumeSlider = document.getElementById("volume-slider");
  const navLinks = document.querySelectorAll("#quick-nav a");
  const sections = document.querySelectorAll("main section[id]");

  bgMusic.volume = parseFloat(volumeSlider.value);

  function updateButtonState(isPlaying) {
    if (isPlaying) {
      audioToggle.textContent = "Pause";
      audioToggle.classList.add("playing");
      audioToggle.setAttribute("aria-label", "Pause background music");
    } else {
      audioToggle.textContent = "Play";
      audioToggle.classList.remove("playing");
      audioToggle.setAttribute("aria-label", "Play background music");
    }
  }

  audioToggle.addEventListener("click", function () {
    if (bgMusic.paused) {
      bgMusic.play().then(function () {
        updateButtonState(true);
      }).catch(function () {
        updateButtonState(false);
      });
    } else {
      bgMusic.pause();
      updateButtonState(false);
    }
  });

  volumeSlider.addEventListener("input", function () {
    bgMusic.volume = parseFloat(volumeSlider.value);
  });

  window.addEventListener("scroll", function () {
    let currentId = "";
    const scrollPosition = window.scrollY + 140;

    sections.forEach(function (section) {
      if (scrollPosition >= section.offsetTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + currentId) {
        link.classList.add("active");
      }
    });
  });
});