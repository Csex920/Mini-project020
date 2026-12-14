export function homepage() {
  document.querySelector('#app').innerHTML = `
    <section class="flex flex-col items-center justify-center text-center py-32 px-6">
      <h1 class="text-5xl font-bold text-flame">🛞 มาแง๊นกัน</h1>
      <p class="mt-4 text-stone-600">ยางรถ โช๊คอัพ อะไหล่แท้ ราคาเป็นกันเอง ขับมันส์ ขับปลอดภัย</p>
      <a href="/products"
         class="mt-8 rounded-lg bg-flame px-8 py-3 font-semibold text-white hover:bg-orange-700">
        ดูสินค้าทั้งหมด
      </a>
    </section>

    <section class="mx-auto grid max-w-4xl gap-6 px-6 pb-24 sm:grid-cols-2">
      <div class="rounded-xl border p-8 text-center">
        <div class="text-5xl">🛞</div>
        <h2 class="mt-3 text-xl font-bold">ยางรถยนต์</h2>
        <p class="text-stone-600">ยางหลายยี่ห้อ หลายขนาด</p>
      </div>
      <div class="rounded-xl border p-8 text-center">
        <div class="text-5xl">🔧</div>
        <h2 class="mt-3 text-xl font-bold">โช๊คอัพ</h2>
        <p class="text-stone-600">นุ่ม แน่น คุมรถอยู่</p>
      </div>
    </section>
  `
}