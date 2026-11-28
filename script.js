function addNotice() {
    let title = document.getElementById("title").value;
    let category = document.getElementById("category").value;
    let details = document.getElementById("details").value;

    document.getElementById("noticeList").innerHTML =
        "<h3>" + title + "</h3>" +
        "<p>Category: " + category + "</p>" +
        "<p>" + details + "</p>";
}