// Check username
function checkAndStoreName() {
    const welcomeSpeech = document.getElementById('welcome-speech')
    let userName = localStorage.getItem('user_name') 

    if (userName) {
        welcomeSpeech.innerText = `Hi, ${userName}. Welcome to XCompany's Company Profile.`
    } else {
        userName = window.prompt("Welcome! How should we call you?")

        if (userName) {
            welcomeSpeech.innerText = `Hi, ${userName}. Welcome to XCompany's Company Profile.`
            localStorage.setItem('user_name', userName) 
        } else {
            alert("By not providing a name, you are viewing as a guest.")
        }
    }
}

window.onload = checkAndStoreName

const form = document.getElementById('contactForm')
const outputDisplay = document.getElementById('outputDisplay')

form.addEventListener('submit', displayMessage)

function displayMessage(e) {
    e.preventDefault()

    const name = document.getElementById('name').value
    const birth = document.getElementById('birth').value
    const gender = document.querySelector('input[name="gender"]:checked')
    const message = document.getElementById('formMessage').value

    console.log(message)

    const now = new Date()
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

    const day = weekdays[now.getDay()]
    const month = months[now.getMonth()]
    const date = now.getDate()
    const year = now.getFullYear()
    const hours = String(now.getHours()).padStart(2, '0')
    const minutes = String(now.getMinutes()).padStart(2, '0')
    const seconds = String(now.getSeconds()).padStart(2, '0')

    // Hitung
    const offsetMinutes = now.getTimezoneOffset()
    const offsetHours = String(Math.abs(Math.floor(offsetMinutes / 60))).padStart(2, '0')
    const offsetMins = String(Math.abs(offsetMinutes % 60)).padStart(2, '0')
    const offsetSign = offsetMinutes > 0 ? '-' : '+'
    const gmtOffset = `GMT${offsetSign}${offsetHours}${offsetMins}`
    const formattedTime = `${day} ${month} ${date} ${year} ${hours}:${minutes}:${seconds} ${gmtOffset}`

    document.getElementById('currentTime').innerHTML = `<span class="font-bold">Current time</span> : ${formattedTime}`
    document.getElementById('outputName').innerHTML = `<span class="font-bold">Nama</span> : ${name}`
    document.getElementById('outputBirth').innerHTML = `<span class="font-bold">Tanggal Lahir</span> : ${birth}`
    document.getElementById('outputGender').innerHTML = `<span class="font-bold">Jenis Kelamin</span> : ${gender ? gender.value : 'N/A'}`
    document.getElementById('outputMessage').innerHTML = `<span class="font-bold">Pesan</span> : ${message}`
}
