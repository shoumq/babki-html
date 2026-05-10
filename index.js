(function () {
  const SESSION_ID = "user-1";
  const API_URL = "http://45.95.235.124:8010/chat";

  const root = document.createElement("div");
  root.id = "ai-widget";
  root.innerHTML = `
    <style>
      #ai-widget {
        color-scheme: light;
        --ai-bg: #ffffff;
        --ai-panel: #ffffff;
        --ai-panel-alt: #f7f7f8;
        --ai-text: #151515;
        --ai-muted: #6b6b73;
        --ai-border: rgba(17, 17, 19, 0.08);
        --ai-accent: #171717;
        --ai-shadow: 0 18px 50px rgba(15, 15, 15, 0.16);
        --ai-user-bubble: #171717;
        --ai-bot-bubble: #f3f3f4;
        font-family: "Inter", "Segoe UI", sans-serif;
      }

      #ai-widget #ai-open {
        position: fixed;
        right: 24px;
        bottom: 24px;
        z-index: 99999;
        width: 56px;
        height: 56px;
        border: 1px solid var(--ai-border);
        border-radius: 18px;
        background: var(--ai-accent);
        color: #ffffff;
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 0.06em;
        cursor: pointer;
        box-shadow: 0 14px 35px rgba(15, 15, 15, 0.18);
        transition: transform 180ms ease, box-shadow 180ms ease;
      }

      #ai-widget #ai-open:hover {
        transform: translateY(-1px);
        box-shadow: 0 18px 40px rgba(15, 15, 15, 0.22);
      }

      #ai-widget #ai-chat {
        position: fixed;
        right: 24px;
        bottom: 92px;
        z-index: 99999;
        width: min(390px, calc(100vw - 24px));
        height: min(560px, calc(100vh - 116px));
        display: none;
        flex-direction: column;
        overflow: hidden;
        border: 1px solid var(--ai-border);
        border-radius: 24px;
        background: var(--ai-bg);
        box-shadow: var(--ai-shadow);
      }

      #ai-widget #ai-chat.ai-visible {
        display: flex;
      }

      #ai-widget .ai-header {
        padding: 20px 20px 16px;
        color: var(--ai-text);
        background: var(--ai-panel);
        border-bottom: 1px solid var(--ai-border);
      }

      #ai-widget .ai-title-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      #ai-widget .ai-badge {
        display: inline-block;
        font-size: 11px;
        font-weight: 600;
        color: var(--ai-muted);
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }

      #ai-widget .ai-title {
        margin: 8px 0 4px;
        font-size: 20px;
        line-height: 1.15;
        font-weight: 700;
      }

      #ai-widget .ai-subtitle {
        margin: 0;
        font-size: 13px;
        line-height: 1.5;
        color: var(--ai-muted);
        max-width: 250px;
      }

      #ai-widget .ai-close {
        width: 34px;
        height: 34px;
        border: 1px solid var(--ai-border);
        border-radius: 12px;
        background: var(--ai-panel-alt);
        color: var(--ai-text);
        font-size: 18px;
        cursor: pointer;
      }

      #ai-widget #ai-messages {
        flex: 1;
        padding: 16px;
        overflow: auto;
        display: flex;
        flex-direction: column;
        gap: 10px;
        background: var(--ai-panel);
      }

      #ai-widget .ai-message {
        max-width: 85%;
        padding: 12px 14px;
        border-radius: 16px;
        line-height: 1.45;
        font-size: 14px;
        white-space: pre-wrap;
        word-break: break-word;
      }

      #ai-widget .ai-message-user {
        align-self: flex-end;
        color: #ffffff;
        background: var(--ai-user-bubble);
        border-bottom-right-radius: 6px;
      }

      #ai-widget .ai-message-bot,
      #ai-widget .ai-message-status {
        align-self: flex-start;
        color: var(--ai-text);
        background: var(--ai-bot-bubble);
        border: 1px solid var(--ai-border);
        border-bottom-left-radius: 6px;
      }

      #ai-widget .ai-message-status {
        color: var(--ai-muted);
        font-style: italic;
      }

      #ai-widget .ai-composer {
        padding: 14px 16px 16px;
        border-top: 1px solid var(--ai-border);
        background: var(--ai-panel);
      }

      #ai-widget .ai-input-wrap {
        display: flex;
        align-items: flex-end;
        gap: 10px;
        padding: 8px;
        border-radius: 18px;
        background: var(--ai-panel-alt);
        border: 1px solid var(--ai-border);
      }

      #ai-widget #ai-input {
        flex: 1;
        min-height: 24px;
        max-height: 120px;
        resize: none;
        border: 0;
        outline: none;
        background: transparent;
        color: var(--ai-text);
        font: inherit;
        line-height: 1.45;
        padding: 6px 4px;
      }

      #ai-widget #ai-input::placeholder {
        color: #9a9aa3;
      }

      #ai-widget #ai-send {
        width: 42px;
        height: 42px;
        border: 0;
        border-radius: 14px;
        background: var(--ai-accent);
        color: #ffffff;
        font-size: 16px;
        cursor: pointer;
      }

      #ai-widget #ai-send:disabled {
        opacity: 0.65;
        cursor: not-allowed;
      }

      #ai-widget .ai-note {
        margin: 10px 2px 0;
        font-size: 11px;
        color: var(--ai-muted);
      }

      @media (max-width: 640px) {
        #ai-widget #ai-open {
          right: 16px;
          bottom: 16px;
          width: 54px;
          height: 54px;
        }

        #ai-widget #ai-chat {
          right: 12px;
          left: 12px;
          bottom: 82px;
          width: auto;
          height: calc(100vh - 96px);
          border-radius: 20px;
        }

        #ai-widget .ai-title {
          font-size: 18px;
        }

        #ai-widget .ai-subtitle {
          max-width: none;
        }
      }
    </style>

    <button id="ai-open" aria-label="Открыть AI-чат">AI</button>

    <section id="ai-chat" aria-live="polite">
      <div class="ai-header">
        <div class="ai-title-row">
          <div>
            <h1 class="ai-title">AI-помощник</h1>
          </div>
          <button class="ai-close" id="ai-close" aria-label="Закрыть чат">×</button>
        </div>
      </div>

      <div id="ai-messages"></div>

      <div class="ai-composer">
        <div class="ai-input-wrap">
          <textarea id="ai-input" rows="1" placeholder="Напишите вопрос..."></textarea>
          <button id="ai-send" aria-label="Отправить сообщение">→</button>
        </div>
      </div>
    </section>
  `;

  document.body.appendChild(root);

  const open = document.getElementById("ai-open");
  const chat = document.getElementById("ai-chat");
  const close = document.getElementById("ai-close");
  const input = document.getElementById("ai-input");
  const send = document.getElementById("ai-send");
  const messages = document.getElementById("ai-messages");

  function appendMessage(text, type) {
    const node = document.createElement("div");
    node.className = `ai-message ai-message-${type}`;
    node.textContent = text;
    messages.appendChild(node);
    messages.scrollTop = messages.scrollHeight;
    return node;
  }

  function toggleChat(forceOpen) {
    const shouldOpen =
      typeof forceOpen === "boolean" ? forceOpen : !chat.classList.contains("ai-visible");

    chat.classList.toggle("ai-visible", shouldOpen);

    if (shouldOpen) {
      input.focus();
    }
  }

  function autoResize() {
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, 120)}px`;
  }

  async function sendMessage() {
    const text = input.value.trim();
    if (!text || send.disabled) {
      return;
    }

    appendMessage(text, "user");
    input.value = "";
    autoResize();
    send.disabled = true;

    const statusNode = appendMessage("Печатает...", "status");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question: text,
          session_id: SESSION_ID
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const answer =
        data.answer ?? data.response ?? data.message ?? "Сервер вернул пустой ответ.";

      statusNode.remove();
      appendMessage(answer, "bot");
    } catch (error) {
      statusNode.remove();
      appendMessage(`Ошибка запроса: ${error.message}`, "bot");
    } finally {
      send.disabled = false;
      input.focus();
    }
  }

  open.addEventListener("click", () => toggleChat());
  close.addEventListener("click", () => toggleChat(false));
  send.addEventListener("click", sendMessage);
  input.addEventListener("input", autoResize);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  });

  appendMessage("Здравствуйте. Задайте вопрос, и я отвечу на него.", "bot");
  autoResize();
})();
