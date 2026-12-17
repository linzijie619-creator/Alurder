let now = new Date("2027-01-01");
let year = now.getFullYear();
let month = now.getMonth();

let totalDays = new Date(year, month + 1, 0).getDate();
let firstDay = new Date(year, month, 1).getDay();

document.getElementById("title").innerHTML = year + "年" + (month + 1) + "月（共 " + totalDays + " 天）";

let html = "<tr><th>日</th><th>一</th><th>二</th><th>三</th><th>四</th><th>五</th><th>六</th></tr>";

html = html + "<tr>";

for (let i = 0; i < firstDay; i++) {
  html = html + "<td></td>";
}

for (let d = 1; d <= totalDays; d++) {
  html = html + "<td>" + d + "<br><input type='text' id='day-" + d + "'></td>";

  if ((firstDay + d) % 7 == 0) {
    html = html + "</tr><tr>";
  }
}

html = html + "</tr>";

document.getElementById("calendar").innerHTML = html;

for (let d = 1; d <= totalDays; d++) {
  let key = year + "-" + (month + 1) + "-" + d;
  let savedText = localStorage.getItem(key);
  if (savedText != null) {
    document.getElementById("day-" + d).value = savedText;
  }
}
function saveData() {
  for (let d = 1; d <= totalDays; d++) {
    let key = year + "-" + (month + 1) + "-" + d;
    let text = document.getElementById("day-" + d).value;
    localStorage.setItem(key, text);
  }
  alert("存檔成功！");
}
