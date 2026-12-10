const lessonDialog = document.querySelector('#lesson-dialog');
const campaignDialog = document.querySelector('#campaign-dialog');
let campaignPending = false;

document.querySelectorAll('.lesson-image').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.lesson-card');
    const image = button.querySelector('img');
    const dialogImage = document.querySelector('#lesson-dialog-image');

    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    document.querySelector('#lesson-dialog-kicker').textContent = card.querySelector('.card-kicker').textContent;
    document.querySelector('#lesson-dialog-title').textContent = card.querySelector('h4').textContent;
    document.querySelector('#lesson-dialog-description').textContent = card.querySelector('p:last-child').textContent;
    lessonDialog.showModal();
  });
});

document.querySelectorAll('dialog [data-close]').forEach((control) => {
  control.addEventListener('click', () => control.closest('dialog').close());
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    }
  });
});

lessonDialog.addEventListener('close', () => {
  if (campaignPending) {
    campaignPending = false;
    campaignDialog.showModal();
  }
});

setTimeout(() => {
  if (lessonDialog.open) {
    campaignPending = true;
  } else {
    campaignDialog.showModal();
  }
}, 7000);
