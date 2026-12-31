<template>
	<footer class="footer-bar">
		<div class="container">
			<small>joeysteel.com ©{{ currentYear }}</small>
			<ul class="footer-links">
				<li>
					<a
						:href="PROFILE_LINKS.github"
						class="hover-black-blue-gradient"
						target="_blank"
						rel="noopener noreferrer"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							width="16"
							height="16"
							fill="currentColor"
							aria-hidden="true"
							focusable="false"
							class="footer-icon-link"
						>
							<path
								d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"
							/>
						</svg>
						github<span class="sr-only"> (opens in a new tab)</span>
					</a>
				</li>
				<li>
					<a
						:href="PROFILE_LINKS.linkedin"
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
						:href="PROFILE_LINKS.resume"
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
					<a :href="PROFILE_LINKS.email" class="hover-black-blue-gradient">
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
import { PROFILE_LINKS } from "../data/links";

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
