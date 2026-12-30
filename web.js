document.addEventListener("DOMContentLoaded", function () {

    let form = document.getElementById("fill");

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let fname = document.getElementById("fname").value;
        let lname = document.getElementById("lname").value;
        let email = document.getElementById("email").value;
        let phone = document.getElementById("phone").value;
        let employee = document.getElementById("Employee").value;
        let department = document.getElementById("Department").value;
        let date = document.getElementById("date").value;

        alert(
            "Personal Information\n\n" +
            "First Name: " + fname +
            "\nLast Name: " + lname +
            "\nEmail: " + email +
            "\nPhone: " + phone +
            "\nEmployee ID: " + employee +
            "\nDepartment: " + department +
            "\nStart Date: " + date
        );

    });

});