//console.log("it works");
//Take our string and convert it to a URL
//path /index.html/
//query string ?color=red
//hash/fragment #value
//Developers can store values in the hash that are relevant to the browser not a server
//domain -message.com
    
//Destructure from window object
const { hash } = window.location;

//Replace hash with empty string
//How do we know there is hash
//hash property is available from the window
message = atob(hash.replace('#', ""));

if(message) {
    document.querySelector('#message-form').classList.add('hide');
    document.querySelector('.message-show').classList.remove('hide');

    document.querySelector('h1').innerHTML = message;
}

//Retrieve the form
document.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    
    //Hide message form
    document.querySelector('#message-form').classList.add('hide');
    //Display message link
    document.querySelector('#link-form').classList.remove('hide');

    const input = document.querySelector('#message-input');
    console.log(input.value);
    //Convert input to base 64
    const encrypted = btoa(input.value);

    const linkInput = document.querySelector('#link-input');
    linkInput.value = `${window.location}#${encrypted}`;
    linkInput.select();
});;

//Character codes for encryption
//ASCII 
//Every character has a number representation
//Base 64 Character Code - fewer characters
//Taking ascii and getting the numbers
//Then converting them to base 64
//Asci spans from 0 to 127
//Base 64 spans from 0 to 63

//s get character code
//convert to binary representation
//join together
//Take the string and split into groups of 6
//Convert each group of 6 into a character
//Join characters together

//Call btoa with a string that we want to convery to base64
//console.log(btoa('sec'));
//Cal atob to convet b64 to normal characters
//console.log(atob('c2Vj'));
