function isNullOrEmpty(input) {
    // return true if input is undefined, null or empty
    return (input === undefined 
        || input === null 
        ||  input === '');
}

// Export to make the function available to other packages
module.exports = isNullOrEmpty;