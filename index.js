document.addEventListener("DOMContentLoaded", function () {

    /* ===============================
       CLEAR OLD DATA ONCE (SAFE)
    =============================== */
    if (!localStorage.getItem("cashEntries_v2")) {
        localStorage.removeItem("cashEntries");
        localStorage.setItem("cashEntries_v2", "true");
    }

    // ================= ELEMENTS =================
    const addBtn = document.querySelector(".btn-add");
    const drawer = document.getElementById("drawer");
    const overlay = document.getElementById("overlay");
    const submitBtn = document.getElementById("submitBtn");
    const tableBody = document.getElementById("entryTableBody");

    let closingBalance = 0;

    // ================= ADD NEW =================
    addBtn.onclick = function () {
        drawer.classList.add("open");
        overlay.style.display = "block";
    };

    // ================= CLOSE DRAWER =================
    window.closeDrawer = function () {
        drawer.classList.remove("open");
        overlay.style.display = "none";
    };

    // ================= LOAD CONTACTS (🔥 NEW) =================
    loadContactsForEntry();

    // ================= LOAD ENTRIES =================
    loadEntries();

    // ================= CREATE ENTRY =================
    submitBtn.onclick = function (e) {
        e.preventDefault();

        const contactName = document.getElementById("contactName").value.trim();
        const amount = parseFloat(
            document.getElementById("amount").value.replace(/[^0-9.]/g, "")
        );
        const type = document.getElementById("type").value;
        const subType = document.getElementById("subType").value;
        const remarks = document.getElementById("remarks").value.trim();

        if (!contactName || isNaN(amount) || amount <= 0 || !type || !subType || !remarks) {
            alert("Please fill all required fields correctly");
            return;
        }

        if (type === "Credit") closingBalance += amount;
        else closingBalance -= amount;

        const entry = { contactName, amount, type, subType, remarks };

        saveEntry(entry);
        addRow(entry, closingBalance);
        clearForm();
        closeDrawer();
    };

    // ================= FUNCTIONS =================

    // 🔥 LOAD CONTACT BOOK NAMES INTO DATALIST
    function loadContactsForEntry() {
        const datalist = document.getElementById("contactList");
        if (!datalist) return;

        datalist.innerHTML = "";

        const contacts = JSON.parse(localStorage.getItem("contacts")) || [];

        contacts.forEach(contact => {
            const option = document.createElement("option");
            option.value = contact.name;
            datalist.appendChild(option);
        });
    }

    function addRow(entry, balance) {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${entry.contactName}</td>
            <td>${entry.type}</td>
            <td>${entry.type === "Debit" ? "₹" + entry.amount.toFixed(2) : "-"}</td>
            <td>${entry.type === "Credit" ? "₹" + entry.amount.toFixed(2) : "-"}</td>
            <td>₹${balance.toFixed(2)}</td>
            <td>${entry.subType}</td>
        `;
        tableBody.prepend(row);
    }

    function saveEntry(entry) {
        const entries = JSON.parse(localStorage.getItem("cashEntries")) || [];
        entries.push(entry);
        localStorage.setItem("cashEntries", JSON.stringify(entries));
    }

    function loadEntries() {
        const entries = JSON.parse(localStorage.getItem("cashEntries")) || [];
        closingBalance = 0;
        tableBody.innerHTML = "";

        entries.forEach(entry => {
            if (entry.type === "Credit") closingBalance += entry.amount;
            else closingBalance -= entry.amount;

            addRow(entry, closingBalance);
        });
    }

    function clearForm() {
        document.getElementById("contactName").value = "";
        document.getElementById("amount").value = "";
        document.getElementById("type").value = "";
        document.getElementById("subType").value = "";
        document.getElementById("remarks").value = "";
    }

});
