const form = document.querySelector('#signup-form');

//Listen for submission attempt, prevent submission before validation, remove session storage items after submission
form.addEventListener ('submit' , function (event){
    event.preventDefault();

    clearError('fname');
    clearError('lname');
    clearError('email');
    clearError('phone');

    let isValid=true;

    const fname = document.querySelector('#fname').value;
    const lname = document.querySelector('#lname').value;
    const email = document.querySelector('#email').value;
    const phoneInput = document.querySelector('#phone').value;
   
    const phonePattern= /^\d{3}-\d{3}-\d{4}$/;

//JS helpers to show and clear errors

function showError(inputId, message) {
const input = document.querySelector(`#${inputId}`);
const errorSpan = document.querySelector(`#${inputId}-error`);

input.classList.add('input-error');
errorSpan.textContent = message;
}

function clearError(inputId) {
const input = document.querySelector(`#${inputId}`);
const errorSpan = document.querySelector(`#${inputId}-error`);

input.classList.remove('input-error');
errorSpan.textContent = '';
}

//Specific requirements for each text field & corresponding error messages if not met

    if (fname.trim().length<2 || fname.trim().length>20){
        showError('fname' , 'First Name is required and must be between 2 and 20 characters long.');
        isValid=false;
    }else{
        clearError('fname');
        isValid=true;
    }

    if (lname.trim().length<2 || lname.trim().length>20){
        showError('lname' , 'Last Name is required and must be between 2 and 20 characters long.');
        isValid=false;
    }else{
        clearError('lname');
        isValid=true;
    }

    if (email.trim()===''){
        showError ('email' , 'Email is required.');
        isValid=false;
    } else if (!email.includes ('@')) {
        showError ('email' , 'Please enter a valid email address!');
        isValid=false;
    }else{
        clearError('email');
        isValid=true;
    }

    if (!phonePattern.test(phoneInput)){
        showError('phone','Phone number is optional but must match format "123-456-7890".');
        isValid=false;
    }else{
        clearError('phone');
        isValid=true;
    }

    if (isValid){
        form.submit();
    }
//Save form data to session storage whenever user input changes
form.addEventListener('input' ,function (event){

const formdata = new FormData (form);
const object = Object.fromEntries (formdata);

const json = JSON.stringify(object);

sessionStorage.setItem('form' , json);
})

});

