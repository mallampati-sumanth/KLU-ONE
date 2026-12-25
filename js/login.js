// Login / sign-up: panel switching, validation, password visibility and API calls.
const container = document.getElementById('container')
const signInTab = document.getElementById('signIn')
const signUpTab = document.getElementById('signUp')

function setPanel(signUp) {
    container.classList.toggle('right-panel-active', signUp)
    signInTab.setAttribute('aria-selected', String(!signUp))
    signUpTab.setAttribute('aria-selected', String(signUp))
}

signUpTab.addEventListener('click', () => setPanel(true))
signInTab.addEventListener('click', () => setPanel(false))

// Show / hide password
document.querySelectorAll('.password-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
        const input = document.getElementById(btn.getAttribute('aria-controls'))
        const show = input.type === 'password'
        input.type = show ? 'text' : 'password'
        btn.setAttribute('aria-pressed', String(show))
        btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password')
        btn.querySelector('i').className = show ? 'fas fa-eye-slash' : 'fas fa-eye'
    })
})

function setStatus(form, message, type) {
    const status = form.querySelector('.form-status')
    status.textContent = message
    status.className = 'form-status' + (type ? ' is-' + type : '')
}

// Mark empty / malformed fields and return the first invalid one
function validate(form) {
    let firstInvalid = null
    form.querySelectorAll('input[required]').forEach((input) => {
        input.removeAttribute('aria-invalid')
        if (!input.checkValidity()) {
            input.setAttribute('aria-invalid', 'true')
            if (!firstInvalid) firstInvalid = input
        }
    })
    return firstInvalid
}

function describeInvalid(input) {
    const label = input.closest('.field').querySelector('label').textContent
    if (input.validity.valueMissing) return `${label} is required.`
    if (input.validity.typeMismatch) return 'Please enter a valid email address.'
    if (input.validity.tooShort) return `${label} must be at least ${input.minLength} characters.`
    return `Please check ${label.toLowerCase()}.`
}

function setBusy(form, busy, label) {
    const btn = form.querySelector('button[type="submit"]')
    if (!btn.dataset.label) btn.dataset.label = btn.textContent
    btn.disabled = busy
    btn.textContent = busy ? label : btn.dataset.label
}

// Signup Function
document.querySelector('.sign-up-container form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const invalid = validate(form)
    if (invalid) {
        setStatus(form, describeInvalid(invalid), 'error')
        invalid.focus()
        return
    }
    const name = document.querySelector('.sign-up-container input[name="name"]').value
    const email = document.querySelector('.sign-up-container input[name="email"]').value
    const password = document.querySelector('.sign-up-container input[name="password"]').value

    setBusy(form, true, 'Creating account…')
    setStatus(form, '', '')
    try {
        const res = await fetch('http://127.0.0.1:7100/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        })
        const data = await res.json()
        if (res.ok) {
            form.reset()
            setPanel(false)
            setStatus(document.querySelector('.sign-in-container form'), data.message || 'Account created. Please sign in.', 'success')
        } else {
            setStatus(form, data.message || 'Signup failed!', 'error')
        }
    } catch (err) {
        console.error(err)
        setStatus(form, 'Signup failed! The account service could not be reached.', 'error')
    } finally {
        setBusy(form, false)
    }
})

// Login Function
document.querySelector('.sign-in-container form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const invalid = validate(form)
    if (invalid) {
        setStatus(form, describeInvalid(invalid), 'error')
        invalid.focus()
        return
    }
    const email = document.querySelector('.sign-in-container input[name="email"]').value
    const password = document.querySelector('.sign-in-container input[name="password"]').value

    setBusy(form, true, 'Signing in…')
    setStatus(form, '', '')
    try {
        const res = await fetch('http://127.0.0.1:7100/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
        await res.json()
        if (res.ok) {
            setStatus(form, 'Login successful!', 'success')
            window.location.href = '../index.html'
        } else {
            setStatus(form, 'Invalid credentials', 'error')
        }
    } catch (err) {
        console.error(err)
        setStatus(form, 'Login failed! The account service could not be reached.', 'error')
    } finally {
        setBusy(form, false)
    }
})

// Clear a field's error state as soon as the user edits it
document.addEventListener('input', (e) => {
    if (e.target.matches('.form-container input')) e.target.removeAttribute('aria-invalid')
})
