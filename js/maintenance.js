(() => {
  const openButton = document.getElementById('open-statement');
  const statement = document.getElementById('statement');
  const music = document.getElementById('statement-music');

  openButton?.addEventListener('click', () => {
    const isHidden = statement.hidden;
    statement.hidden = !isHidden;
    openButton.innerHTML = isHidden
      ? 'Згорнути звернення <span aria-hidden="true">↑</span>'
      : 'Переглянути звернення <span aria-hidden="true">↓</span>';

    if (isHidden) {
      music.volume = 0.38;
      music.play().catch((error) => {
        console.warn('Не вдалося відтворити локальний аудіофайл.', error);
      });
      statement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      music.pause();
    }
  });
})();
