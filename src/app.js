if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/service-worker.js");
}

function createCard(service) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.className = "card";
  link.href = service.href;

  const title = document.createElement("h2");
  title.className = "card-title";
  title.textContent = service.title;
  link.append(title);

  const desc = document.createElement("p");
  desc.className = "card-desc";
  desc.textContent = service.description;
  link.append(desc);

  if (service.tags && service.tags.length > 0) {
    const tags = document.createElement("ul");
    tags.className = "card-tags";
    for (const tag of service.tags) {
      const li = document.createElement("li");
      li.textContent = tag;
      tags.append(li);
    }
    link.append(tags);
  }

  item.append(link);
  return item;
}

async function renderServices() {
  const grid = document.getElementById("services");
  const status = document.getElementById("services-status");

  try {
    const response = await fetch("/services.json");
    if (!response.ok) throw new Error(response.status);

    const services = await response.json();
    grid.append(...services.map(createCard));
  } catch (err) {
    console.error("Failed to load services", err);
    status.textContent = "서비스 목록을 불러오지 못했습니다.";
    status.hidden = false;
  }
}

renderServices();
