function footer_function(page_position) {
	const year = new Date().getFullYear();
	document.querySelector(".siteFooter").innerHTML = `
		<h3>&copy;StathisKan's_Reviews ${year}</h3>
		<h3>All rights reserved</h3>
		<div class="iconsContainer">
			<a><img class="linkIcon" src="${page_position}icons/reddit.svg"></a>
			<a><img class="linkIcon" src="${page_position}icons/letterboxd.svg"></a>
			<a><img class="linkIcon" src="${page_position}icons/facebook.svg"></a>
			<a><img class="linkIcon" src="${page_position}icons/instagram.svg"></a>
			<a><img class="linkIcon" src="${page_position}icons/tiktok.svg"></a>
			<a><img class="linkIcon" src="${page_position}icons/youtube.svg"></a>
			<a><img class="linkIcon" src="${page_position}icons/x.svg"></a>
		</div>
	`;
};
