async function search() {
    // 1. Grab the elements using your new HTML IDs
    const inputElement = document.getElementById('search-input');
    const categoryElement = document.getElementById('search-category');
    const resultsList = document.getElementById('results-list');

    // Extract the actual values
    const inputValue = inputElement.value.trim();
    const categoryValue = categoryElement.value; // e.g., 'url', 'email', or 'phone'

    // 2. Basic Validation: Don't search if the box is empty
    if (!inputValue) {
        resultsList.innerHTML = "<p style='color: #d97706;'>⚠️ Please enter a value to search.</p>";
        return;
    }

    // 3. Show a loading state
    resultsList.innerHTML = "<p>Scanning database...</p>";

    try {
        // 4. Send the request to your Node.js backend
        // We are now sending BOTH the user input and the selected category
        const response = await fetch('http://localhost:3000/api/check-scam', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
                userInput: inputValue,
                category: categoryValue 
            })
        });

        const data = await response.json();

        // 5. Display the results inside your results-list div
        if (data.safe === false) {
            // Malicious layout
            resultsList.innerHTML = `
                <div style="padding: 15px; border: 2px solid #dc2626; background-color: #fef2f2; border-radius: 6px; margin-top: 15px;">
                    <h3 style="color: #dc2626; margin-top: 0;">🚨 WARNING: Known Scam</h3>
                    <p>This <strong>${data.details.indicator_type}</strong> is in our blocklist.</p>
                    <p style="background: #fff; padding: 5px; border: 1px solid #fca5a5;">${data.details.value}</p>
                </div>
            `;
        } else {
            // Safe layout
            resultsList.innerHTML = `
                <div style="padding: 15px; border: 2px solid #16a34a; background-color: #f0fdf4; border-radius: 6px; margin-top: 15px;">
                    <h3 style="color: #16a34a; margin-top: 0;">✅ Not Found in Blocklist</h3>
                    <p>This <strong>${categoryValue}</strong> does not appear in our known scam database.</p>
                    <p style="font-size: 0.85em; color: #4b5563;"><em>Note: AI and databases aren't perfect. Always proceed with caution.</em></p>
                </div>
            `;
        }
    } catch (error) {
        console.error("Fetch error:", error);
        resultsList.innerHTML = "<p style='color: #dc2626;'>❌ Error connecting to the server. Ensure your backend is running.</p>";
    }
}