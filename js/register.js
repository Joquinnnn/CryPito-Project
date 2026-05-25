const form = document.getElementById('form')
const username = document.getElementById('username')
const email = document.getElementById('email')
const password = document.getElementById('password')
const conPassword = document.getElementById('conPassword')
const dob = document.getElementById('dob')
const male = document.getElementById('male')
const female = document.getElementById('female')
const agreement = document.getElementById('agreement')

function validateRegister(event){
    event.preventDefault();

    let valid = true

    if(username.value.length < 5){
        valid = false
        alert('Username length must more than 5!')
    }
    else if(!email.value.endsWith('@gmail.com')){
        valid = false
        alert('Email must end with @gmai.com!')
    }
     else if(!isAlphaNum(password.value)){
        valid = false
        alert('Password must be AlphaNum!')
    }
     else if(password.value != conPassword.value){
        valid = false
        alert('Password must be same!')
    }
     else if(!dob.value){
        valid = false
        alert('Date of birth must be selected!')
    }
     else if(!male.checked && !female.checked){
        valid = false
        alert('Gender must be selected!')
    }
     else if(!agreement.checked){
        valid = false
        alert('Agreement must be checked!')
    }
    if(valid){
        confirm('Form succesfuly insert!')
    }
}

function isAlphaNum(password){
    let isAlpha = false
    let isNum = false

    for(let i = 0; i < password.length; i++){
        if(isNaN(password[i]))
                isAlpha = true
        
    else{
        isNum = true
        }
    }
    return isAlpha && isNum
}

form.addEventListener('submit', validateRegister)