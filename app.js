
document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // SAMNEX SCI - CENTRAL INTELLIGENCE
  // ==========================================

  const $ = (id) => document.getElementById(id);

  const intro = $("intro-screen");
  const canvas = $("electric-canvas");
  const profileScreen = $("profile-screen");
  const mainScreen = $("main-app");

  const beginButton = $("begin-samnex-btn");
  const sayNameButton = $("say-name-btn");
  const voiceButton = $("voice-btn");

  const profileQuestion = $("profile-question");
  const profileStatus = $("profile-status");
  const introStatus = $("intro-status");

  const geoid = $("sci-geoid");
  const verified = $("profile-verified");
  const greeting = $("sci-greeting");
  const sciStatus = $("sci-status");
  const voiceStatus = $("voice-status");

  const INTRODUCTION =
    "I'm SCI, SAMNEX Central Intelligence, made to support, associate and develop a new generation of intelligences for the world. I'm a well built SAMNEX project with the ability to perform unlimited tasks.";

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  let recognition = null;
  let listening = false;
  let manuallyStopped = false;
  let speaking = false;
  let currentScreen = "intro";
  let userName = localStorage.getItem("samnexUserName") || "";

  let selectedVoice = null;
  let introStarted = false;

  // ==========================================
  // SCREEN MANAGEMENT
  // ==========================================

  function showScreen(name) {
    currentScreen = name;

    if (intro) intro.hidden = name !== "intro";
    if (profileScreen) profileScreen.hidden = name !== "profile";
    if (mainScreen) mainScreen.hidden = name !== "main";

    if (intro) intro.style.display = name === "intro" ? "flex" : "none";
    if (profileScreen) {
      profileScreen.style.display = name === "profile" ? "flex" : "none";
    }
    if (mainScreen) mainScreen.style.display = name === "main" ? "block" : "none";
  }

  if (beginButton) {
    beginButton.hidden = true;
    beginButton.style.display = "none";
  }

  // ==========================================
  // SCI VOICE
  // ==========================================

  function getVoices() {
    if (!("speechSynthesis" in window)) return [];

    return window.speechSynthesis.getVoices();
  }

  function chooseVoice() {
    const voices = getVoices();

    selectedVoice =
      voices.find(v => v.lang === "en-NG") ||
      voices.find(v => v.lang === "en-GB") ||
      voices.find(v => v.lang.startsWith("en")) ||
      null;
  }

  if ("speechSynthesis" in window) {
    chooseVoice();
    window.speechSynthesis.onvoiceschanged = chooseVoice;
  }

  function setSpeaking(active) {
    speaking = active;

    if (geoid) {
      geoid.classList.toggle("is-speaking", active);
    }

    if (sciStatus && active) {
      sciStatus.textContent = "SCI is speaking...";
    }
  }

  function speak(message, callback) {
    if (!("speechSynthesis" in window)) {
      if (callback) callback();
      return;
    }

    // Pause listening while SCI speaks to reduce microphone echo.
    stopRecognitionTemporarily();

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "en-GB";
    utterance.rate = 0.95;
    utterance.pitch = 1;

    if (selectedVoice) utterance.voice = selectedVoice;

    utterance.onstart = () => {
      setSpeaking(true);
    };

    utterance.onend = () => {
      setSpeaking(false);

      if (callback) callback();

      restartListeningIfNeeded();
    };

    utterance.onerror = () => {
      setSpeaking(false);

      if (callback) callback();

      restartListeningIfNeeded();
    };

    window.speechSynthesis.speak(utterance);
  }

  // ==========================================
  // INTRO ANIMATION: MOTHERBOARD TO ROBOT BRAIN
  // ==========================================

  let ctx = null;
  let animationFrame = null;
  let introStartTime = 0;
  let particles = [];

  function resizeCanvas() {
    if (!canvas) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx = canvas.getContext("2d");

    if (ctx) ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    particles = Array.from({ length: 100 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: 0.4 + Math.random() * 1.5,
      size: 1 + Math.random() * 2,
      angle: Math.random() * Math.PI * 2
    }));
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function drawMotherboard(time) {
    if (!ctx || !canvas) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const cx = w / 2;
    const cy = h / 2;

    ctx.clearRect(0, 0, w, h);

    // Circuit board lines
    ctx.lineWidth = 1;

    for (let i = 0; i < 14; i++) {
      const y = (h / 15) * i;

      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(cx - 65, y);
      ctx.lineTo(cx - 35, cy);
      ctx.strokeStyle = "rgba(80,130,255,0.18)";
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(w, y);
      ctx.lineTo(cx + 65, y);
      ctx.lineTo(cx + 35, cy);
      ctx.strokeStyle = "rgba(180,70,255,0.18)";
      ctx.stroke();
    }

    // Electric particles travelling towards the centre
    particles.forEach((p) => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;

      if (p.x < 0 || p.x > w || p.y < 0 || p.y > h) {
        p.x = Math.random() * w;
        p.y = Math.random() * h;
      }

      const dx = cx - p.x;
      const dy = cy - p.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 240) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(cx, cy);
        ctx.strokeStyle = "rgba(75,150,255,0.13)";
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = "#69baff";
      ctx.shadowBlur = 12;
      ctx.shadowColor = "#557bff";
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Mechanical brain outline
    const pulse = 1 + Math.sin(time / 350) * 0.035;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(pulse, pulse);

    ctx.beginPath();
    ctx.ellipse(0, 0, 100, 76, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(100,160,255,0.8)";
    ctx.lineWidth = 3;
    ctx.shadowBlur = 22;
    ctx.shadowColor = "#536dff";
    ctx.stroke();

    // Mechanical brain divisions
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 24, -58);
      ctx.lineTo(i * 17, 58);
      ctx.strokeStyle = "rgba(170,100,255,0.65)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Central processor
    ctx.fillStyle = "#152b66";
    ctx.strokeStyle = "#72caff";
    ctx.lineWidth = 3;
    ctx.fillRect(-23, -23, 46, 46);
    ctx.strokeRect(-23, -23, 46, 46);

    ctx.fillStyle = "#8de7ff";
    ctx.beginPath();
    ctx.arc(0, 0, 7 + Math.sin(time / 120) * 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Electrical sparks
    for (let i = 0; i < 8; i++) {
      const angle = time / 500 + (Math.PI * 2 * i) / 8;
      const radius = 115 + Math.sin(time / 200 + i) * 10;

      ctx.beginPath();
      ctx.arc(
        cx + Math.cos(angle) * radius,
        cy + Math.sin(angle) * radius,
        2.5,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = i % 2 ? "#9d70ff" : "#5de4ff";
      ctx.fill();
    }
  }

  function animateIntro(time) {
    drawMotherboard(time);

    if (currentScreen === "intro") {
      animationFrame = requestAnimationFrame(animateIntro);
    }
  }

  // ==========================================
  // INTRO SEQUENCE
  // ==========================================

  function startIntro() {
    if (introStarted) return;
    introStarted = true;

    showScreen("intro");

    introStartTime = Date.now();

    if (animationFrame) cancelAnimationFrame(animationFrame);

    animationFrame = requestAnimationFrame(animateIntro);

    if (introStatus) {
      introStatus.textContent = "INITIALISING SAMNEX SYSTEM...";
    }

    setTimeout(() => {
      if (currentScreen !== "intro") return;

      if (introStatus) {
        introStatus.textContent = "MOTHERBOARD CONNECTION ESTABLISHED...";
      }
    }, 2500);

    setTimeout(() => {
      if (currentScreen !== "intro") return;

      if (introStatus) {
        introStatus.textContent = "ELECTRIC CURRENT DETECTED...";
      }
    }, 5000);

    setTimeout(() => {
      if (currentScreen !== "intro") return;

      if (introStatus) {
        introStatus.textContent = "ROBOT BRAIN FORMING...";
      }
    }, 7500);

    setTimeout(() => {
      if (currentScreen !== "intro") return;

      if (introStatus) {
        introStatus.textContent = "SAMNEX SCI ONLINE";
      }

      if (userName) {
        enterMainApp();
      } else {
        speak(INTRODUCTION, () => {
          showScreen("profile");
          askForName();
        });
      }
    }, 11000);
  }

  // ==========================================
  // NAME AND PROFILE
  // ==========================================

  function askForName() {
    if (profileQuestion) {
      profileQuestion.textContent = "What should I call you?";
    }

    if (profileStatus) {
      profileStatus.textContent =
        "Enable voice once, then say your name naturally.";
    }

    speak("Welcome. What is your name?");
  }

  function saveName(name) {
    name = name.trim().replace(/[.,!?]+$/, "");

    if (!name || name.length < 2) return;

    userName = name;

    localStorage.setItem("samnexUserName", userName);

    enterMainApp();
  }

  function enterMainApp() {
    showScreen("main");

    if (verified) {
      verified.textContent = "✓";
      verified.hidden = false;
      verified.style.display = "block";
      verified.title = "Name saved";
    }

    if (greeting) {
      greeting.textContent = "Welcome, " + userName + ".";
    }

    if (sciStatus) {
      sciStatus.textContent = "SAMNEX SCI is ready.";
    }

    speak(
      "Welcome to SAMNEX SCI, " +
      userName +
      ". I am ready to assist you. You can speak naturally or type your message."
    );
  }

  // ==========================================
  // SHAPE CONTROL
  // ==========================================

  function changeShape(shape) {
    if (!geoid) return;

    const allowedShapes = [
      "geoid",
      "circle",
      "triangle",
      "satellite",
      "square",
      "hexagon",
      "diamond",
      "star"
    ];

    if (!allowedShapes.includes(shape)) return;

    allowedShapes.forEach((item) => {
      geoid.classList.remove("shape-" + item);
    });

    geoid.classList.add("shape-" + shape);

    if (sciStatus) {
      sciStatus.textContent = "Geoid changed to " + shape + ".";
    }
  }

  function handleShapeCommand(text) {
    const command = text.toLowerCase();

    if (!command.includes("emphasize")) return false;

    if (command.includes("circle")) {
      changeShape("circle");
    } else if (command.includes("triangle")) {
      changeShape("triangle");
    } else if (command.includes("satellite")) {
      changeShape("satellite");
    } else if (command.includes("square")) {
      changeShape("square");
    } else if (command.includes("hexagon")) {
      changeShape("hexagon");
    } else if (command.includes("diamond")) {
      changeShape("diamond");
    } else if (command.includes("star")) {
      changeShape("star");
    } else if (command.includes("geoid")) {
      changeShape("geoid");
    } else {
      speak("Please tell me which shape you want.");
      return true;
    }

    speak("Shape transformation complete.");
    return true;
  }

  // Connect shape buttons if they exist
  document.querySelectorAll("[data-shape]").forEach((button) => {
    button.addEventListener("click", () => {
      const shape = button.dataset.shape;
      changeShape(shape);
      speak("Shape changed.");
    });
  });

  // ==========================================
  // CONTINUOUS VOICE LISTENING
  // ==========================================

  function updateVoiceStatus(message) {
    if (voiceStatus) voiceStatus.textContent = message;
    if (profileStatus && currentScreen === "profile") {
      profileStatus.textContent = message;
    }
  }

  function stopRecognitionTemporarily() {
    if (!recognition || !listening) return;

    try {
      recognition.stop();
    } catch (error) {
      // Recognition may already be stopped.
    }
  }

  function startRecognition() {
    if (!recognition || manuallyStopped || speaking) return;

    if (listening) return;

    try {
      recognition.start();
    } catch (error) {
      updateVoiceStatus("Preparing microphone...");
    }
  }

  function restartListeningIfNeeded() {
    if (!recognition || manuallyStopped) return;

    if (currentScreen !== "main" && currentScreen !== "profile") return;

    if (speaking) return;

    // Some browsers disconnect after silence.
    // Try to reconnect when the recognition service ends.
    startRecognition();
  }

  function processSpeech(text) {
    const message = text.trim();

    if (!message) return;

    updateVoiceStatus("You said: " + message);

    if (currentScreen === "profile" && !userName) {
      saveName(message);
      return;
    }

    if (handleShapeCommand(message)) return;

    const lower = message.toLowerCase();

    if (
      lower.includes("hello") ||
      lower.includes("hi sci") ||
      lower.includes("hey sci")
    ) {
      speak("Hello " + userName + ". How can I assist you?");
      return;
    }

    if (lower.includes("who are you")) {
      speak(INTRODUCTION);
      return;
    }

    if (lower.includes("stop listening")) {
      stopListening();
      speak("Voice listening has been stopped.");
      return;
    }

    if (lower.includes("start listening")) {
      startListening();
      speak("I am listening.");
      return;
    }

    if (lower.includes("change my name")) {
      userName = "";
      localStorage.removeItem("samnexUserName");
      showScreen("profile");
      askForName();
      return;
    }

    // This is a local demonstration response.
    // Real AI answers require an AI service connection.
    speak(
      "I heard you. I am ready to assist. My advanced AI response system still needs to be connected."
    );
  }

  function startListening() {
    if (!SpeechRecognition) {
      updateVoiceStatus(
        "Voice recognition is not supported by this browser. Please use a supported browser or type instead."
      );
      return;
    }

    if (listening) return;

    manuallyStopped = false;

    recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-NG";
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      listening = true;
      updateVoiceStatus("● SCI is listening. Speak naturally.");
      if (voiceButton) voiceButton.textContent = "Stop Listening";
    };

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          const transcript = event.results[i][0].transcript;
          processSpeech(transcript);
        }
      }
    };

    recognition.onerror = (event) => {
      listening = false;

      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        manuallyStopped = true;
        updateVoiceStatus("Microphone permission was not granted.");
        if (voiceButton) voiceButton.textContent = "Enable Voice";
        return;
      }

      if (event.error === "audio-capture") {
        updateVoiceStatus("No working microphone was found.");
        return;
      }

      updateVoiceStatus("Voice connection interrupted. Reconnecting when possible...");
    };

    recognition.onend = () => {
      listening = false;

      if (voiceButton && !manuallyStopped) {
        voiceButton.textContent = "Stop Listening";
      }

      if (!manuallyStopped && !speaking) {
        updateVoiceStatus("Reconnecting voice...");
        setTimeout(() => {
          restartListeningIfNeeded();
        }, 800);
      }
    };

    try {
      recognition.start();
    } catch (error) {
      updateVoiceStatus("Could not start voice. Please try again.");
    }
  }

  function stopListening() {
    manuallyStopped = true;

    if (recognition) {
      try {
        recognition.stop();
      } catch (error) {
        // Already stopped.
      }
    }

    listening = false;

    if (voiceButton) {
      voiceButton.textContent = "Enable Voice";
    }

    updateVoiceStatus("Voice listening is off.");
  }

  // One initial tap grants the browser a user gesture
  // to request microphone permission. No repeated mic taps.
  if (sayNameButton) {
    sayNameButton.addEventListener("click", () => {
      if (!SpeechRecognition) {
        updateVoiceStatus("Voice recognition is unavailable in this browser.");
        return;
      }

      updateVoiceStatus("Requesting microphone permission...");
      startListening();
    });
  }

  if (voiceButton) {
    voiceButton.addEventListener("click", () => {
      if (listening) {
        stopListening();
      } else {
        startListening();
      }
    });
  }

  // ==========================================
  // TEXT CHAT
  // ==========================================

  function createTextChat() {
    if (!mainScreen || $("sci-text-chat")) return;

    const chat = document.createElement("div");
    chat.id = "sci-text-chat";

    chat.style.cssText = `
      display:flex;
      gap:8px;
      margin:20px auto;
      max-width:600px;
      padding:10px;
    `;

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Type a message to SCI...";
    input.setAttribute("aria-label", "Message SCI");

    input.style.cssText = `
      flex:1;
      min-width:0;
      padding:13px;
      border-radius:12px;
      border:1px solid #6754bd;
      background:#11142b;
      color:white;
    `;

    const send = document.createElement("button");
    send.textContent = "Send";

    send.style.cssText = `
      padding:12px 18px;
      border:0;
      border-radius:12px;
      background:#6652d9;
      color:white;
      font-weight:bold;
    `;

    function sendMessage() {
      const message = input.value.trim();
      if (!message) return;

      input.value = "";
      processSpeech(message);
    }

    send.addEventListener("click", sendMessage);

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") sendMessage();
    });

    chat.appendChild(input);
    chat.appendChild(send);

    mainScreen.appendChild(chat);
  }

  // ==========================================
  // FEATURE BUTTONS
  // ==========================================

  const featureMessages = {
    "ai-assistant":
      "The AI Assistant section is ready for its AI connection.",
    "image-studio":
      "Image Studio is ready for its image generation connection.",
    "video-studio":
      "Video Studio is ready for its video generation connection.",
    "voice-centre":
      "Voice Centre is ready for voice settings.",
    "research-centre":
      "Research Centre is ready for its research connection.",
    "ai-characters":
      "AI Characters is ready for character creation."
  };

  Object.keys(featureMessages).forEach((id) => {
    const button = $(id);

    if (!button) return;

    button.addEventListener("click", () => {
      const message = featureMessages[id];

      if (sciStatus) sciStatus.textContent = message;

      speak(message);
    });
  });

  
