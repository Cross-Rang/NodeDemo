import * as cowsay from 'cowsay';

const output = cowsay.say({
    text: `Whoever designed Windows Powershell like that
    absolutely sucks, I had to open like 3 different terminals
    just to install cowsay.` 
});

console.log(output);