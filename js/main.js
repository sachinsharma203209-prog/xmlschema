document.addEventListener('DOMContentLoaded', function() {
    console.log('XML Validation Hub website loaded successfully!');

    const validateBtn = document.getElementById('validate-btn');
    if (validateBtn) {
        validateBtn.addEventListener('click', function() {
            const xmlInput = document.getElementById('xml-input').value;
            const validationResult = document.getElementById('validation-result');

            // Clear previous results and classes
            validationResult.innerHTML = '';
            validationResult.classList.remove('success', 'error');

            if (xmlInput.trim() === '') {
                validationResult.innerHTML = '<p>Please enter XML code to validate.</p>';
                validationResult.classList.add('error');
                return;
            }

            const parser = new DOMParser();
            const doc = parser.parseFromString(xmlInput, 'application/xml');

            const parserError = doc.querySelector('parsererror');
            if (parserError) {
                validationResult.innerHTML = '<p>XML is not well-formed!</p><pre>' + parserError.innerHTML + '</pre>';
                validationResult.classList.add('error');
            } else {
                validationResult.innerHTML = '<p>XML is well-formed!</p>';
                validationResult.classList.add('success');
            }
        });
    }
});
