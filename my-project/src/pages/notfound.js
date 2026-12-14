export function notfoundpage() {
  document.querySelector('#app').innerHTML = `
    <section class="py-32 text-center">
      <h1 class="text-5xl font-bold text-flame">404</h1>
      <p class="mt-4 text-stone-600">ไม่พบหน้าที่ต้องการ</p>
      <a href="/" class="mt-8 inline-block rounded-lg bg-flame px-6 py-2 font-semibold text-white">กลับหน้าแรก</a>
    </section>`
}