// password-generator.js
const generator = require('generate-password');

function createRandomPassword() {
    // Generate a simple password using the package options
    const password = generator.generate({
        length: 10,
        numbers: true
    });

    console.log('Generated Password:', password);
}

// Call the function to see the output
createRandomPassword();