
(() => {
  // ==================================
  // НАСТРОЙКИ РЕКЛАМНОГО БАННЕРА
  // ==================================

  const campaign = {
    // Ссылка, куда перейдёт посетитель
    link: "https://pump.fun/u/stepik_124",

    // Путь к изображению в папке сайта
    image: "/promo_pumpfun.png",

    // Альтернативное описание
    alt: "Рекламный баннер"
  };

  // ==================================
  // МЕСТА РАЗМЕЩЕНИЯ
  // ==================================

  const placements = [
    { id: "promo-top", name: "top" },
    { id: "promo-middle", name: "middle" }
  ];

  placements.forEach(({ id, name }) => {
    const container = document.getElementById(id);
    if (!container) return;

    const link = document.createElement("a");
    link.href = campaign.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.style.display = "block";
    link.style.maxWidth = "1000px";
    link.style.width = "100%";
    link.style.margin = "24px auto";
    link.style.lineHeight = "0";

    const image = document.createElement("img");
    image.src = campaign.image;
    image.alt = campaign.alt;
    image.loading = "lazy";
    image.style.display = "block";
    image.style.width = "100%";
    image.style.height = "auto";
    image.style.borderRadius = "12px";

    link.appendChild(image);
    container.appendChild(link);

    // Учитываем показ, когда баннер виден
    let counted = false;

    const observer = new IntersectionObserver(entries => {
      if (counted) return;

      if (entries.some(entry =>
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.5
      )) {
        counted = true;
        observer.disconnect();

        fetch("/api/impression", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            placement: name,
            page: location.pathname
          }),
          keepalive: true
        }).catch(() => {});
      }
    }, { threshold: [0.5] });

    observer.observe(link);

    // Учитываем клик перед переходом
    link.addEventListener("click", event => {
      event.preventDefault();

      const destination = link.href;

      fetch("/api/click", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          placement: name,
          page: location.pathname
        }),
        keepalive: true
      }).catch(() => {}).finally(() => {
        window.open(destination, "_blank", "noopener");
      });
    });
  });
})();
