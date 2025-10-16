async function generateJoke() {
    try {
        const response = await fetch('https://v2.jokeapi.dev/joke/Any');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        // Handle both single and two-part jokes
        if (data.type === 'twopart') {
            return `${data.setup} ... ${data.delivery}`;
        } else {
            return data.joke;
        }
    } catch (error) {
        console.error('Error fetching joke:', error);
        return 'Failed to fetch joke. Please try again!';
    }
}

export { generateJoke };

export default generateJoke;