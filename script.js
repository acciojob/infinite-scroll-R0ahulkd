//your code here!
let list = document.getElementById("infi-list");
let num = 1;
function addItems(count) {
	for(let i = 1; i <= count; i++) {
		let item = document.createElement("li");
		item.textContent = `Item ${num}`;
		list.appendChild(item);
		num++;
	}
}
addItems(10);
list.addEventListener("scroll", function() {
	if(list.scrollTop + list.clientHeight >= list.scrollHeight) {
		addItems(2);
	}
})