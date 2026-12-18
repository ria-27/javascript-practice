var h1 = document.createElement('h1');  //create heading (h1  element)....it doesnt appear on the webpage yet

h1.innerText = "Type into the input to make this text change"; //give the heading some text

var input = document.createElement('input'); //create an input box.... html input element created

input.setAttribute('type', 'text'); //set its type so that input ele is a text input

document.body.innerText = ''; //clear the webpage's body
//add elements to the webpage
document.body.appendChild(h1);
document.body.appendChild(input);

input.addEventListener('change', function() {
    h1.innerText = input.value; //retriever whatever user typed in the input box
});
