<script>
	const form = document.getElementById('form');
	const successMsg = document.getElementById('success-message');

form.addEventListener('submit', (e) => {
	e.preventDefault(); // Stop the page from reloading immediately

	successMsg.style.display = 'block';
});

</script>