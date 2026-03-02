let students = [
    { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
    { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
    { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
    { id: 5, name: "Hoang Văn E", score: 3.8, gender: "Nam" }

];
function sortScore(array) {
    let femaleStudent = array.filter(function (element, index) {
        return element.gender === "Nữ";
    });
    const highestScore = femaleStudent[0];
    let score = femaleStudent.sort(function (element) {

    });
}
sortScore(students);
function pass(array) {
    let list = array.filter(function (element, index) {
        return element.score >= 5.0;
    });
    let name = [];
    for (let student of list) {
        name.push(`${student.name}`);
    }
    console.log(name);
}
pass(students);
function average(array) {
    let maleStudent = array.filter(function (element, index) {
        return element.gender === "Nam";
    });
    let total = maleStudent.reduce(function(element,index){


    });
}
average(students);