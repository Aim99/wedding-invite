// Simple client-side behaviors: RSVP mailto, copy-to-clipboard
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('rsvp-form');
  const emailRSVP = 'aimmulhafidz06@gmail.com'; // <-- sudah diisi sesuai permintaan
  const displayPhone = document.getElementById('display-rsvp-phone');
  const rsvpPhone = document.getElementById('rsvp-phone');
  const copyButtons = document.querySelectorAll('.copy');

  // Update visible placeholders (replace these values in HTML for permanent change)
  displayPhone.textContent = rsvpPhone.textContent;

  // Copy handler (supports data-copy-target attribute)
  copyButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-copy-target');
      const target = document.getElementById(targetId);
      if (!target) return;
      const text = target.textContent.trim();
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = 'Disalin';
        setTimeout(()=> btn.textContent = 'Salin', 2000);
      }).catch(()=> alert('Gagal menyalin. Silakan salin manual.'));
    });
  });

  // Copy email button
  document.getElementById('copy-email').addEventListener('click', function () {
    navigator.clipboard.writeText(emailRSVP).then(()=> {
      alert('Email RSVP disalin: ' + emailRSVP);
    }).catch(()=> alert('Gagal menyalin email.'));
  });

  // Submit: open mailto with prefilled subject and body
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('guest-name').value.trim();
    const attend = document.getElementById('guest-attend').value;
    const phone = document.getElementById('guest-phone').value.trim();
    const note = document.getElementById('guest-note').value.trim();

    const subject = encodeURIComponent('RSVP Undangan: ' + name);
    const bodyLines = [
      'Assalamu\'alaikum,',
      '',
      'Nama: ' + name,
      'Hadir?: ' + attend,
      'No. HP/WA: ' + phone,
      'Pesan/Doa: ' + (note || '-'),
      '',
      'Terima kasih.'
    ];
    const body = encodeURIComponent(bodyLines.join('\n'));
    // open mail client
    window.location.href = `mailto:${emailRSVP}?subject=${subject}&body=${body}`;
  });
});
