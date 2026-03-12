var date = prompt("sanani kiriting:")
var type = prompt("day , month yoki year yozing:")

var result = date.split("-").join("")
result = +result

var year = result % 10000
var month = Math.trunc(result / 10000) % 100
var day = Math.trunc(result / 1000000)

if (type === "day"){
    alert(day)
} else if (type === "month"){
    alert(month)
} else if (type === "year"){
    alert(year)
} else {
    alert("xato")
}