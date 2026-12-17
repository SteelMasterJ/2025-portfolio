<template>
	<footer class="footer-bar">
		<div class="container">
			<small>joeysteel.com ©{{ currentYear }}</small>
			<ul class="footer-links">
				<li>
					<a
						href="https://www.linkedin.com/in/joseph-steel-6271a955/"
						class="hover-black-blue-gradient"
						target="_blank"
						rel="noopener noreferrer"
					>
						<img
							src="../assets/linkedin.png"
							alt=""
							aria-hidden="true"
							width="16"
							height="16"
							class="footer-icon-link"
						/>
						linkedin<span class="sr-only"> (opens in a new tab)</span>
					</a>
				</li>
				<li>
					<a
						href="https://docs.google.com/document/d/1WwGzPfILkZxpMS_i6ASmZxlvf38ktxyn0_KKynkxZfU/edit?usp=sharing"
						class="hover-black-blue-gradient"
						target="_blank"
						rel="noopener noreferrer"
					>
						<img
							src="../assets/cv.png"
							alt=""
							aria-hidden="true"
							width="16"
							height="16"
							class="footer-icon-link"
						/>
						resume<span class="sr-only"> (opens in a new tab)</span>
					</a>
				</li>
				<li>
					<a href="mailto:joseph.steel.iv@gmail.com" class="hover-black-blue-gradient">
						<img
							src="../assets/email.png"
							alt=""
							aria-hidden="true"
							width="16"
							height="16"
							class="footer-icon-link"
						/>
						email
					</a>
				</li>
			</ul>
		</div>
	</footer>
</template>

<script setup>
const currentYear = new Date().getFullYear();
</script>

<style scoped>
.footer-bar {
	width: 100%;
	padding-bottom: 1rem;
}
.footer-bar .container {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;
	gap: 0.75rem 1.25rem;
	max-width: 900px;
	margin: 0 auto;
	padding: 0 1rem;
}
@media (max-width: 425px) {
	.footer-bar .container {
		flex-direction: column;
		gap: 1rem;
		text-align: center;
	}
}

.footer-bar .container .footer-links {
	list-style: none;
	display: flex;
	flex-wrap: wrap;
	gap: 0.75rem 1.25rem;
	margin: 0;
	padding: 0;
}

@media (max-width: 425px) {
	.footer-bar .container .footer-links {
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
	}
}

.footer-bar .container .footer-links li a {
	display: inline-flex;
	align-items: center;
	gap: 0.35rem;
}

.footer-bar .container .footer-links li a .footer-icon-link {
	width: 1rem;
	height: 1rem;
	flex-shrink: 0;
	transition: opacity 0.3s ease;
}

.footer-bar .container .footer-links li:hover .footer-icon-link,
.footer-bar .container .footer-links li:focus-within .footer-icon-link {
	opacity: 0.7;
}

@media (pointer: coarse) {
	.footer-bar .container .footer-links li a {
		min-height: 44px;
		min-width: 44px;
		justify-content: center;
	}
}
</style>
