export const products = [
  { id: 1, name: 'ยาง Michelin 195/65 R15', price: 2600, type: 'tire', icon: '🛞' },
  { id: 2, name: 'ยาง Bridgestone 205/55 R16', price: 2900, type: 'tire', icon: '🛞' },
  { id: 3, name: 'ยาง Yokohama 265/65 R17', price: 3800, type: 'tire', icon: '🛞' },
  { id: 4, name: 'โช๊คอัพหน้า Monroe', price: 1800, type: 'shock', icon: '🔧' },
  { id: 5, name: 'โช๊คอัพหลัง KYB', price: 1900, type: 'shock', icon: '🔧' },
  { id: 6, name: 'โช๊คอัพโหลดสูง (กระบะ)', price: 2400, type: 'shock', icon: '🔧' },
]

function addToCart(id) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')
  const item = cart.find(i => i.id === id)
  if (item) item.qty++
  else cart.push({ id, qty: 1 })
  localStorage.setItem('cart', JSON.stringify(cart))
  alert('เพิ่มลงตะกร้าแล้ว')
}

function render(filter = 'all') {
  const list = products.filter(p => filter === 'all' || p.type === filter)
  const tab = (key, label) => `
    <button data-filter="${key}"
      class="rounded-full border px-5 py-2 ${filter === key ? 'bg-flame text-white border-flame' : 'hover:border-flame'}">
      ${label}
    </button>`

  document.querySelector('#app').innerHTML = `
    <section class="mx-auto max-w-5xl px-6 py-16">
      <h1 class="text-center text-3xl font-bold">สินค้า</h1>
      <div class="mt-6 flex justify-center gap-3">
        ${tab('all', 'ทั้งหมด')}${tab('tire', 'ยางรถ')}${tab('shock', 'โช๊คอัพ')}
      </div>
      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        ${list.map(p => `
          <div class="rounded-lg border p-6 text-center">
            <div class="text-5xl">${p.icon}</div>
            <h3 class="mt-3 font-semibold">${p.name}</h3>
            <p class="my-2 text-flame">${p.price.toLocaleString()} บาท</p>
            <button data-add="${p.id}"
              class="rounded bg-carbon px-5 py-2 text-white hover:bg-flame">
              เพิ่มลงตะกร้า
            </button>
          </div>`).join('')}
      </div>
    </section>`

  document.querySelectorAll('[data-filter]').forEach(b =>
    b.addEventListener('click', () => render(b.dataset.filter)))
  document.querySelectorAll('[data-add]').forEach(b =>
    b.addEventListener('click', () => addToCart(Number(b.dataset.add))))
}

export function productspage() {
  render()
}