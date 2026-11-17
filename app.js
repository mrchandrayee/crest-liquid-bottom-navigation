(() => {
  const tabs = [...document.querySelectorAll(".nav-button")];
  const dots = [...document.querySelectorAll(".dot")];
  const liquid = document.querySelector("#liquid");
  const title = document.querySelector("#screenTitle");
  const subtitle = document.querySelector("#screenSubtitle");
  const pill = document.querySelector(".nav-pill");

  const copy = {
    Home: ["Everything, in one place.", "A calm overview of your space."],
    Messages: ["Three unread. All of them polite.", "Your conversations, right where you left them."],
    Files: ["Nothing gets lost.", "Your documents, gathered together."],
    Notifications: ["Only what matters.", "A little signal, never too much noise."],
    Profile: ["You, as the system sees you.", "Your details. Your settings. Your space."]
  };

  const positions = { Home: 0, Messages: 1, Files: 2, Notifications: 3, Profile: 4 };
  let active = "Home";
  let currentX = 0;
  let velocity = 0;
  let targetX = 0;
  let lastTime = 0;
  let raf = 0;

  // A small spring gives the liquid marker a soft, weighted follow.
  const K = 210;
  const C = 24;
  const V_MAX = 900;

  function layout() {
    const style = getComputedStyle(pill);
    const pad = parseFloat(style.paddingLeft) || 13;
    const inner = pill.clientWidth - pad * 2;
    const pitch = inner / 5;
    const markerWidth = liquid.getBoundingClientRect().width;
    targetX = pad + positions[active] * pitch;
    if (!raf) {
      currentX = targetX;
      liquid.style.transform = `translateX(${currentX}px)`;
    }
  }

  function animate(time) {
    if (!lastTime) lastTime = time;
    const dt = Math.min((time - lastTime) / 1000, 0.032);
    lastTime = time;

    const v = velocity;
    const q = Math.abs(v) / V_MAX;
    const hillW = 35;
    const hillH = 13;
    const front = hillW * (1 - 0.50 * q);
    const back = hillW * (1 + 0.85 * q);
    const hT = hillH * (1 - 0.32 * q);

    velocity += (K * (targetX - currentX) - C * velocity) * dt;
    currentX += velocity * dt;

    liquid.style.transform = `translateX(${currentX}px)`;
    liquid.style.setProperty("--front", `${Math.max(17, front)}px`);
    liquid.style.setProperty("--back", `${Math.min(52, back)}px`);
    liquid.style.setProperty("--hill-height", `${Math.max(8, hT)}px`);

    if (Math.abs(targetX - currentX) > 0.12 || Math.abs(velocity) > 0.12) {
      raf = requestAnimationFrame(animate);
    } else {
      currentX = targetX;
      velocity = 0;
      liquid.style.transform = `translateX(${currentX}px)`;
      raf = 0;
      lastTime = 0;
    }
  }

  function setActive(name) {
    if (!copy[name]) return;
    active = name;
    title.textContent = name;
    subtitle.textContent = copy[name][0];

    tabs.forEach(button => {
      const selected = button.dataset.tab === name;
      button.classList.toggle("active", selected);
      if (selected) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });

    // The three tiny dots echo the selected home/messages/profile sections.
    dots.forEach(dot => dot.classList.toggle("active", dot.dataset.dot === name));
    layout();
    if (!raf) raf = requestAnimationFrame(animate);
  }

  tabs.forEach(button => button.addEventListener("click", () => setActive(button.dataset.tab)));
  dots.forEach(dot => dot.addEventListener("click", () => setActive(dot.dataset.dot)));

  window.addEventListener("resize", () => {
    layout();
    if (!raf) raf = requestAnimationFrame(animate);
  });

  // Keyboard support: arrow keys move through the five tabs.
  pill.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const next = Math.max(0, Math.min(tabs.length - 1,
      positions[active] + (event.key === "ArrowRight" ? 1 : -1)));
    setActive(tabs[next].dataset.tab);
    tabs[next].focus();
  });

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches) document.body.classList.add("reduce-motion");
  reduce.addEventListener?.("change", event => {
    document.body.classList.toggle("reduce-motion", event.matches);
  });

  layout();
  setActive("Home");
})();