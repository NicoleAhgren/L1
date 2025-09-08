const div = document.getElementById('message')
div.style.display = 'none'

const button = document.getElementById('sendBtn')
const container = document.getElementById('container')

button.addEventListener('click', () => {
  container.style.display = 'none'
  div.style.display = 'flex'

  const name = document.getElementById('name')
  const p = document.createElement('p')
  const h1 = document.createElement('h1')
  h1.id = 'message-title'
  p.id = 'message-text'
  h1.textContent = `🦋Välkommen ${name.value}!🦋`
  p.textContent = 'Visste du att pingviner kan hoppa upp till 2 meter rakt upp i luften?🐧'
  div.appendChild(h1)
  div.appendChild(p)
})

