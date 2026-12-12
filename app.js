import { isValidMessage } from "./src/message.js";

const form = document.querySelector("#message-form");
const input = document.querySelector("#message-input");
const list = document.querySelector("#message-list");
const feedback = document.querySelector("#feedback");
const count = document.querySelector("#message-count");
const emptyState = document.querySelector("#empty-state");

let messages = [];

function renderMessages() {
  list.replaceChildren();
  messages.forEach((message, index) => {
    const item = document.createElement("li");
    item.className = "message-item";
    const text = document.createElement("span");
    text.textContent = message;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Törlés";
    remove.setAttribute("aria-label", `Üzenet törlése: ${message}`);
    remove.addEventListener("click", () => {
      messages.splice(index, 1);
      renderMessages();
    });
    item.append(text, remove);
    list.append(item);
  });
  count.textContent = `${messages.length} db`;
  emptyState.hidden = messages.length > 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!isValidMessage(message)) {
    feedback.textContent = "Az üzenet 1–120 karakter hosszú legyen.";
    return;
  }
  messages.push(message);
  input.value = "";
  feedback.textContent = "";
  renderMessages();
});

renderMessages();
