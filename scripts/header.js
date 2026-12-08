function header_function(page_position) {
	document.querySelector(".siteHeader").innerHTML = `
		<a href="${page_position}index.html">
			<img src="${page_position}images/StathisKan_reviews_logo.png" alt="StathisKan_reviews_logo" class="imageHeader">
		</a>
		<h2 class="textHeader">Here you will learn all the news about new movies and all the forgotten gems you need to rewatch</h2>
	`;
};
