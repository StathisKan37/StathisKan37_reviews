function navigation_function(page_position) {
	document.querySelector(".siteNavigationBar").innerHTML = `
		<ul>
			<li><a href="${page_position}index.html">Home</a></li>
			<li><a href="${page_position}aboutus.html">About us</a></li>
			<li class="dropdown">
				<a href="javascript:void(0)" class="dropbtn">Categories</a>
				<div class="dropdown-content">
					<a href="${page_position}categories/should_watch.html">Should I watch?</a>
					<a href="${page_position}categories/marathon.html">Should I start a marathon?</a>
					<a href="${page_position}categories/watch_again.html">Should I watch again?</a>
				</div>
			</li>
		</ul>
	`;
};
