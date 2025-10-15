const menuOpen = document.querySelector('.menu-open')
const links = document.querySelector('.btn-con')

menuOpen.addEventListener('click',()=>{
    links.classList.toggle('active')
})

const errorMessage = document.querySelector('.error-message')
const form = document.querySelector('form')

form.addEventListener('submit', (e) => {
    e.preventDefault()

    const short = form.elements.short.value.trim()
    const shortInput = form.elements.short
    let hasError = false

    let shortError = ''
    if (!short) {
        shortError = 'Please add a link'
        shortInput.classList.add('error')
        hasError = true
        // short.classList.add('error')
    } else {
        shortInput.classList.remove('error')

    }

    errorMessage.textContent = shortError
    if(!hasError){

        shortenUrl(short)
         document.getElementById('short').value = ''

    }    
    
})

async function shortenUrl(url) {
    const rapid = 'https://url-shortner10.p.rapidapi.com/lits.rocks/'
    const options = {
        method: 'POST',
        headers: {
            'x-rapidapi-key': '0b6b60b23dmshe8aa4328b6f4c08p12ab20jsn1dfb8177d872',
            'x-rapidapi-host': 'url-shortner10.p.rapidapi.com',
            'Content-Type': 'application/json'
        },
        body: {
            url: url
        }
    };

    try {
        const response = await fetch(rapid, options);
        const result = await response.json();
        // console.log(result);
        //     const data = await response.text()


        if (result.shortUrl) {
            displayLink(url, result.shortUrl);
        } else if (result.error) {
            errorMessage.textContent = result.error;
        }

    } catch (err) {
        console.error('error', err)
    }

}

function displayLink(original, short) {
    const resultContainer = document.querySelector('.result')

    const result = `
        <div class='result-con'>
            <p>${original}</p>
            
            <div class='short-copy-con'>
                <a href='${short}' target='_blank'>${short}</a>
                <button class='copy-btn'>copy</button>
            
            </div>
        </div>
    `
    resultContainer.insertAdjacentHTML('beforeend', result)
}

document.addEventListener('click', (e)=>{
    if(e.target.classList.contains('copy-btn')){
        const links = e.target.previousElementSibling.textContent
        navigator.clipboard.writeText(links)
        e.target.textContent = 'copied!'
        e.target.style.backgroundColor = 'black'
    }
})

// const sub = document.querySelector('.sub')
// sub.addEventListener('click', ()=>{
//     // document.getElementById('short').value = ''
// })

// console.log('huejhsd');
