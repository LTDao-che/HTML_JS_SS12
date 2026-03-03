let students = [
    { id: 1, name: "Nguyen Van A", age: 20, gpa: 8.5, status: "active", createdAt: Date.now(), updatedAt: null, deletedAt: null },
    { id: 2, name: "Tran Van B", age: 22, gpa: 5.0, status: "active", createdAt: Date.now(), updatedAt: null, deletedAt: null },
    { id: 3, name: "Le Van C", age: 19, gpa: 2.5, status: "active", createdAt: Date.now(), updatedAt: null, deletedAt: null }
];
function displayStudents(array) {
    if (array.length === 0) {
        console.log("Danh sách trống");
    } else {
        for (let s of array) {
            console.log(`ID ${s.id} - ${s.name} | Age: ${s.age} | GPA: ${s.gpa} | Status: ${s.status}`);
        }
    }
}
function createStudent(array) {

    let name = prompt("Nhập tên:").trim();
    let age = +prompt("Nhập tuổi:");
    let gpa = +prompt("Nhập GPA:");
    let status = prompt("Nhập trạng thái (active/inactive):").trim();

    if (age < 16 || age > 60 || gpa < 0 || gpa > 10) {
        console.log("Dữ liệu không hợp lệ");
        return;
    }

    let newStudent = {
        id: Date.now(),
        name,
        age,
        gpa,
        status,
        createdAt: Date.now(),
        updatedAt: null,
        deletedAt: null
    };

    array.push(newStudent);
    console.log("Thêm sinh viên thành công");
}
function updateStudent(array) {

    let findId = +prompt("Nhập ID sinh viên cần cập nhật:");
    let result = array.find(s => s.id === findId);

    if (!result) {
        console.log("Không tìm thấy");
        return;
    }

    let newName = prompt("Tên mới (bỏ trống nếu không đổi):");
    let newAge = prompt("Tuổi mới:");
    let newGpa = prompt("GPA mới:");

    if (newName) result.name = newName;
    if (newAge) result.age = +newAge;
    if (newGpa) result.gpa = +newGpa;

    result.updatedAt = Date.now();

    console.log("Cập nhật thành công");
}
function softDeleteStudent(array) {

    let findId = +prompt("Nhập ID muốn xóa:");
    let result = array.find(s => s.id === findId);

    if (!result) {
        console.log("Không tìm thấy");
        return;
    }

    let confirmDelete = confirm("Bạn có chắc muốn xóa?");
    if (confirmDelete) {
        result.status = "inactive";
        result.deletedAt = Date.now();
        console.log("Đã soft delete");
    }
}
function restoreStudent(array) {

    let findId = +prompt("Nhập ID muốn khôi phục:");
    let result = array.find(s => s.id === findId);

    if (!result) {
        console.log("Không tìm thấy");
        return;
    }

    result.status = "active";
    result.deletedAt = null;
    result.updatedAt = Date.now();

    console.log("Khôi phục thành công");
}
function viewStudents(array) {

    let keyword = prompt("Tìm theo tên:").toLowerCase();
    let statusFilter = prompt("Lọc theo status (enter nếu bỏ qua):");
    let sortOrder = prompt("Sắp xếp GPA (asc/desc):");

    let result = [...array];

    if (keyword) {
        result = result.filter(s => s.name.toLowerCase().includes(keyword));
    }

    if (statusFilter) {
        result = result.filter(s => s.status === statusFilter);
    }

    if (sortOrder === "asc") {
        result.sort((a, b) => a.gpa - b.gpa);
    } else if (sortOrder === "desc") {
        result.sort((a, b) => b.gpa - a.gpa);
    }

    displayStudents(result);
}
function analyticsDashboard(array) {

    let stats = array.reduce((acc, s) => {
        acc.total++;
        acc[s.status]++;
        acc.totalGpa += s.gpa;

        if (s.gpa < 3) acc.risk++;

        return acc;
    }, { total: 0, active: 0, inactive: 0, totalGpa: 0, risk: 0 });

    console.log("Tổng sinh viên:", stats.total);
    console.log("Active:", stats.active);
    console.log("Inactive:", stats.inactive);
    console.log("GPA trung bình:", (stats.totalGpa / stats.total).toFixed(2));
    console.log("Sinh viên nguy cơ:", stats.risk);
}
let choice;

function studentManagement() {
    do {
        choice = +prompt(`
==== STUDENT MANAGER ADVANCED ====
1. Xem danh sách
2. Thêm sinh viên
3. Cập nhật sinh viên
4. Soft Delete
5. Restore
6. View nâng cao
7. Analytics
0. Thoát
        `);

        switch (choice) {
            case 1:
                displayStudents(students);
                break;
            case 2:
                createStudent(students);
                break;
            case 3:
                updateStudent(students);
                break;
            case 4:
                softDeleteStudent(students);
                break;
            case 5:
                restoreStudent(students);
                break;
            case 6:
                viewStudents(students);
                break;
            case 7:
                analyticsDashboard(students);
                break;
            case 0:
                console.log("Tạm biệt!");
                break;
            default:
                alert("Lựa chọn không hợp lệ!");
        }

    } while (choice !== 0);
}

studentManagement();