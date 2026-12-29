async function launchGame() {
  const screen = document.querySelector("#game-loading");
  const surfaces = document.querySelectorAll("canvas");
  const message = screen.querySelector("[role=status]");
  const retry = screen.querySelector("button");
  surfaces.forEach((canvas) => { canvas.inert = true; });


  try {
    await new Promise((resolve, reject) => {
      const gameScript = document.createElement("script");
      gameScript.src = "game.js";
      gameScript.onload = resolve;
      gameScript.onerror = reject;
      document.body.append(gameScript);
    });
    await rainwrightReady;
    if (window.report) throw new Error(window.report);
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await screen.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: "forwards" }).finished;
    }
  } catch {
    screen.classList.add("load-failed");
    message.textContent = "The game couldn’t load.";
    retry.hidden = false;
    retry.addEventListener("click", () => location.reload());
    return;
  }

  screen.remove();
  surfaces.forEach((canvas) => { canvas.inert = false; });
}

launchGame();
