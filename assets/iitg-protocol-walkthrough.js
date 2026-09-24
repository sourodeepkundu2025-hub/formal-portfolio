const demo = document.querySelector("[data-protocol-demo]");

if (demo) {
  const section = demo.closest(".artifact-section");
  const diagram = section?.querySelector(".protocol-diagram");
  const steps = [...demo.querySelectorAll("[data-protocol-step]")];
  const stageButtons = [...demo.querySelectorAll("[data-stage-button]")];
  const controls = demo.querySelector("[data-protocol-controls]");
  const live = demo.querySelector("[data-protocol-live]");
  const previous = demo.querySelector("[data-previous]");
  const next = demo.querySelector("[data-next]");
  const play = demo.querySelector("[data-play]");
  const reset = demo.querySelector("[data-reset]");
  const motionNote = demo.querySelector("[data-motion-note]");
  const motionPreference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  let current = 0;
  let timer = null;

  const stop = () => {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    play.textContent = "Play sequence";
    play.setAttribute("aria-pressed", "false");
  };

  const setStage = (index) => {
    current = Math.max(0, Math.min(index, steps.length - 1));
    const stepNumber = String(current + 1);
    const currentStep = steps[current];
    const title = currentStep.querySelector("h4").textContent;
    const summary = currentStep.querySelector("p").textContent;

    demo.dataset.stage = stepNumber;
    steps.forEach((step, position) => {
      if (position === current) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
    stageButtons.forEach((button, position) => {
      button.setAttribute("aria-pressed", String(position === current));
    });
    diagram?.querySelectorAll("[data-focus]").forEach((element) => {
      const stages = element.dataset.focus.split(/\s+/);
      element.classList.toggle("is-active", stages.includes(stepNumber));
    });
    if (live) live.textContent = `Stage ${stepNumber} of ${steps.length}: ${title}. ${summary}`;
    previous.disabled = current === 0;
    next.disabled = current === steps.length - 1;
    if (current === steps.length - 1) stop();
  };

  if (steps.length && stageButtons.length === steps.length && controls && live && previous && next && play && reset) {
    diagram?.setAttribute("data-interactive", "true");
    controls.hidden = false;
    setStage(0);
    if (motionPreference?.matches) {
      play.disabled = true;
      play.textContent = "Auto-play off";
      play.title = "Choose stages manually because reduced motion is enabled";
      if (motionNote) motionNote.hidden = false;
    }

    stageButtons.forEach((button, index) => button.addEventListener("click", () => {
      stop();
      setStage(index);
    }));
    previous.addEventListener("click", () => {
      stop();
      setStage(current - 1);
    });
    next.addEventListener("click", () => {
      stop();
      setStage(current + 1);
    });
    reset.addEventListener("click", () => {
      stop();
      setStage(0);
    });
    play.addEventListener("click", () => {
      if (motionPreference?.matches) return;
      if (timer !== null) {
        stop();
        return;
      }
      if (current === steps.length - 1) setStage(0);
      timer = window.setInterval(() => setStage(current + 1), 1600);
      play.textContent = "Pause sequence";
      play.setAttribute("aria-pressed", "true");
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
    });
    motionPreference?.addEventListener?.("change", (event) => {
      if (event.matches) {
        stop();
        play.disabled = true;
        play.textContent = "Auto-play off";
        play.title = "Choose stages manually because reduced motion is enabled";
        if (motionNote) motionNote.hidden = false;
      } else {
        play.disabled = false;
        play.title = "Play the six stages automatically";
        if (motionNote) motionNote.hidden = true;
      }
    });
  }
}
