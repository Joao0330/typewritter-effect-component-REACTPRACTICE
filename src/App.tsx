import { useRef, useState, useEffect } from 'react';

function App() {
	const [showSentence, setShowSentence] = useState(false);
	const [sentence, setSentence] = useState('');

	const typewriterRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (typewriterRef.current) return;

		const data = new FormData(e.currentTarget);
		const newSentence = (data.get('sentence') as string) || '';

		if (!newSentence) return;

		setSentence('');

		let index = 0;

		typewriterRef.current = setInterval(() => {
			index++;

			setSentence(newSentence.slice(0, index));

			if (index >= newSentence.length) {
				clearInterval(typewriterRef.current!);
				typewriterRef.current = null;
			}
		}, 500);

		setShowSentence(true);
	};

	// cleanup on unmount
	useEffect(() => {
		return () => {
			if (typewriterRef.current) {
				clearInterval(typewriterRef.current);
			}
		};
	}, []);

	return (
		<div>
			<h1>Typewriter effect</h1>

			<form onSubmit={handleSubmit}>
				<input type='text' name='sentence' placeholder='Type something...' />
				<button type='submit'>Display with typewriter effect</button>
			</form>

			{showSentence && <p>The sentence to display is {sentence}</p>}
		</div>
	);
}

export default App;
