// Isi dengan Tracking ID Amazon Associates setelah akun dibuat, contoh: 'namaanda-20'.
// Kosong = link biasa, dan kalimat disclosure tetap tersembunyi.
const TAG = '';
if (TAG) {
  document.querySelectorAll('a[href^="https://www.amazon.com/dp/"]').forEach(a => {
    const u = new URL(a.href); u.searchParams.set('tag', TAG); a.href = u;
  });
  document.querySelectorAll('.disc').forEach(p => p.hidden = false);
}
