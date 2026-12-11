const form = document.querySelector('#sign-up');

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
    const phone = document.querySelector('#phone').value;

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

    if (fname.length<8 || fname.length>20){
        showError('fname' , 'First Name is required and must be between 2 and 20 characters long.');
        isValid=false;
    }

    if (lname.length<8 || lname.length>20){
        showError('lname' , 'Last Name is required and must be between 2 and 20 characters long.');
        isValid=false;
    }

    if (email.trim()===''){
        showError ('email' , 'Email is required.');
        isValid=false;
    } else if (!email.includes ('@')) {
        showError ('email' , 'Please enter a valid email address!');
        isValid=false;
    }

    if (!phonePattern.test(phoneInput)){
        showError('phone','Phone number is optional but must match format "123-456-7890".');
        isValid=false;
    }

    if (isValid){
        form.submit();
    }
});

