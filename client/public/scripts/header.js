const header = document.createElement('header')
const headerContainer = document.createElement('div')
headerContainer.className = 'header-container'

const headerLeft = document.createElement('div')
headerLeft.className = 'header-left'

const headerLogo = document.createElement('img')
headerLogo.src = '/logo.png'

const headerTitle = document.createElement('h1')
headerTitle.textContent = 'UnEarthed'

headerLeft.appendChild(headerLogo)
headerLeft.appendChild(headerTitle)

const headerRight = document.createElement('div')
headerRight.className = 'header-right'

const headerButton = document.createElement('button')
headerButton.textContent = 'Home'

headerButton.addEventListener('click', function handleClick() { 
    window.location = '/'  
})

headerRight.append(headerButton)

headerContainer.append(headerRight)
headerContainer.append(headerLeft)

header.append(headerContainer)

const app = document.getElementById('app')
app.appendChild(header)
console.log('header.js loaded')