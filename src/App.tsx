import { useState } from 'react';

function App() {
	const [sentence, setSentence] = useState('');

	const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		const data = new FormData(e.target);

		console.log(`The sentence to display is ${data.get('sentence')}`);
	};

	return (
		<div>
			<h1>Typewritter effect</h1>

			<form onSubmit={handleSubmit}>
				<input type='text' placeholder='Type something...' name='sentence' />
				<button type='submit'>Display with typewriter effect</button>
			</form>
		</div>
	);
}

export default App;
