
const patients = [{"id": "1", "probability": 0.139, "risk": "Low"}, {"id": "2", "probability": 0.253, "risk": "Low"}, {"id": "3", "probability": 0.498, "risk": "Moderate"}, {"id": "4", "probability": 0.163, "risk": "Low"}, {"id": "5", "probability": 0.615, "risk": "Moderate"}, {"id": "6", "probability": 0.551, "risk": "Moderate"}, {"id": "7", "probability": 0.726, "risk": "High"}, {"id": "8", "probability": 0.077, "risk": "Low"}, {"id": "9", "probability": 0.566, "risk": "Moderate"}, {"id": "10", "probability": 0.11, "risk": "Low"}, {"id": "11", "probability": 0.271, "risk": "Low"}, {"id": "12", "probability": 0.36, "risk": "Moderate"}, {"id": "13", "probability": 0.499, "risk": "Moderate"}, {"id": "14", "probability": 0.024, "risk": "Low"}, {"id": "15", "probability": 0.148, "risk": "Low"}, {"id": "16", "probability": 0.503, "risk": "Moderate"}, {"id": "17", "probability": 0.392, "risk": "Moderate"}, {"id": "18", "probability": 0.485, "risk": "Moderate"}, {"id": "19", "probability": 0.417, "risk": "Moderate"}, {"id": "20", "probability": 0.765, "risk": "High"}, {"id": "21", "probability": 0.096, "risk": "Low"}, {"id": "22", "probability": 0.39, "risk": "Moderate"}, {"id": "23", "probability": 0.766, "risk": "High"}, {"id": "24", "probability": 0.334, "risk": "Moderate"}, {"id": "25", "probability": 0.119, "risk": "Low"}, {"id": "26", "probability": 0.752, "risk": "High"}, {"id": "27", "probability": 0.919, "risk": "High"}, {"id": "28", "probability": 0.256, "risk": "Low"}, {"id": "29", "probability": 0.885, "risk": "High"}, {"id": "30", "probability": 0.486, "risk": "Moderate"}, {"id": "31", "probability": 0.928, "risk": "High"}, {"id": "32", "probability": 0.052, "risk": "Low"}, {"id": "33", "probability": 0.867, "risk": "High"}, {"id": "34", "probability": 0.629, "risk": "Moderate"}, {"id": "35", "probability": 0.868, "risk": "High"}, {"id": "36", "probability": 0.89, "risk": "High"}, {"id": "37", "probability": 0.466, "risk": "Moderate"}, {"id": "38", "probability": 0.156, "risk": "Low"}, {"id": "39", "probability": 0.885, "risk": "High"}, {"id": "40", "probability": 0.552, "risk": "Moderate"}, {"id": "41", "probability": 0.336, "risk": "Moderate"}, {"id": "42", "probability": 0.386, "risk": "Moderate"}, {"id": "43", "probability": 0.819, "risk": "High"}, {"id": "44", "probability": 0.77, "risk": "High"}, {"id": "45", "probability": 0.04, "risk": "Low"}, {"id": "46", "probability": 0.6, "risk": "Moderate"}, {"id": "47", "probability": 0.93, "risk": "High"}, {"id": "48", "probability": 0.324, "risk": "Low"}, {"id": "49", "probability": 0.605, "risk": "Moderate"}, {"id": "50", "probability": 0.637, "risk": "Moderate"}, {"id": "51", "probability": 0.192, "risk": "Low"}, {"id": "52", "probability": 0.149, "risk": "Low"}, {"id": "53", "probability": 0.95, "risk": "High"}, {"id": "54", "probability": 0.443, "risk": "Moderate"}, {"id": "55", "probability": 0.777, "risk": "High"}, {"id": "56", "probability": 0.45, "risk": "Moderate"}, {"id": "57", "probability": 0.606, "risk": "Moderate"}, {"id": "58", "probability": 0.414, "risk": "Moderate"}, {"id": "59", "probability": 0.926, "risk": "High"}, {"id": "60", "probability": 0.138, "risk": "Low"}, {"id": "61", "probability": 0.541, "risk": "Moderate"}, {"id": "62", "probability": 0.629, "risk": "Moderate"}, {"id": "63", "probability": 0.843, "risk": "High"}, {"id": "64", "probability": 0.218, "risk": "Low"}, {"id": "65", "probability": 0.009, "risk": "Low"}, {"id": "66", "probability": 0.637, "risk": "Moderate"}, {"id": "67", "probability": 0.025, "risk": "Low"}, {"id": "68", "probability": 0.764, "risk": "High"}, {"id": "69", "probability": 0.812, "risk": "High"}, {"id": "70", "probability": 0.927, "risk": "High"}, {"id": "71", "probability": 0.379, "risk": "Moderate"}, {"id": "72", "probability": 0.855, "risk": "High"}, {"id": "73", "probability": 0.521, "risk": "Moderate"}, {"id": "74", "probability": 0.928, "risk": "High"}, {"id": "75", "probability": 0.796, "risk": "High"}, {"id": "76", "probability": 0.139, "risk": "Low"}, {"id": "77", "probability": 0.449, "risk": "Moderate"}, {"id": "78", "probability": 0.693, "risk": "High"}, {"id": "79", "probability": 0.848, "risk": "High"}, {"id": "80", "probability": 0.292, "risk": "Low"}, {"id": "81", "probability": 0.15, "risk": "Low"}, {"id": "82", "probability": 0.548, "risk": "Moderate"}, {"id": "83", "probability": 0.135, "risk": "Low"}, {"id": "84", "probability": 0.829, "risk": "High"}, {"id": "85", "probability": 0.026, "risk": "Low"}, {"id": "86", "probability": 0.284, "risk": "Low"}, {"id": "87", "probability": 0.084, "risk": "Low"}, {"id": "88", "probability": 0.247, "risk": "Low"}, {"id": "89", "probability": 0.102, "risk": "Low"}, {"id": "90", "probability": 0.952, "risk": "High"}, {"id": "91", "probability": 0.442, "risk": "Moderate"}, {"id": "92", "probability": 0.129, "risk": "Low"}, {"id": "93", "probability": 0.792, "risk": "High"}, {"id": "94", "probability": 0.898, "risk": "High"}, {"id": "95", "probability": 0.671, "risk": "High"}, {"id": "96", "probability": 0.171, "risk": "Low"}, {"id": "97", "probability": 0.109, "risk": "Low"}, {"id": "98", "probability": 0.755, "risk": "High"}, {"id": "99", "probability": 0.65, "risk": "Moderate"}, {"id": "100", "probability": 0.264, "risk": "Low"}];

const search = document.getElementById("search");
const filter = document.getElementById("filter");
const table = document.getElementById("patientTable");

function getFiltered() {

const term = search.value.toLowerCase().trim();
const category = filter.value;

return patients.filter(p => {
    const matchesID =
        !term ||
        String(p.id).toLowerCase() === term ||
        ("patient " + String(p.id)).toLowerCase() === term;
        const matchesRisk =
            category === "All" || p.risk === category;

        return matchesID && matchesRisk;
    });
}

function updateSummary() {

    const total = patients.length;

    const high = patients.filter(p => p.risk === "High").length;
    const moderate = patients.filter(p => p.risk === "Moderate").length;
    const low = patients.filter(p => p.risk === "Low").length;

    const avg = total
        ? patients.reduce((s,p) => s + p.probability,0) / total
        : 0;

    document.getElementById("total").textContent = total;
    document.getElementById("high").textContent = high;
    document.getElementById("moderate").textContent = moderate;
    document.getElementById("low").textContent = low;

    document.getElementById("average").textContent =
        (avg * 100).toFixed(1) + "%";

    const distribution = document.getElementById("distribution");

    distribution.innerHTML = "";

    [
        ["High",high],
        ["Moderate",moderate],
        ["Low",low]
    ].forEach(([name,count]) => {

        const percentage = total ? count / total * 100 : 0;

        const row = document.createElement("div");
        row.className = "bar-row";

        const label = document.createElement("span");
        label.textContent = name;

        const bar = document.createElement("div");
        bar.className = "bar";

        const fill = document.createElement("div");
        fill.className = "fill";
        fill.style.width = percentage + "%";

        bar.appendChild(fill);

        const value = document.createElement("span");
        value.textContent = count;

        row.append(label,bar,value);
        distribution.appendChild(row);
    });
}

function showPatients() {

    const rows = getFiltered();

    table.innerHTML = "";

    rows.forEach(p => {

        const tr = document.createElement("tr");
        tr.className = "patient";

        const id = document.createElement("td");
        id.textContent = "Patient " + p.id;

        const probability = document.createElement("td");
        probability.textContent = p.probability.toFixed(3);

        const risk = document.createElement("td");
        const badge = document.createElement("span");

        badge.className = "badge " + p.risk;
        badge.textContent = p.risk;

        risk.appendChild(badge);

        tr.append(id,probability,risk);

        tr.addEventListener("click", () => showDetails(p));

        table.appendChild(tr);
    });

    document.getElementById("count").textContent =
        "Displaying " + rows.length + " of " + patients.length + " patients.";
}

function showDetails(p) {

    const details = document.getElementById("details");

    details.innerHTML = "";

    const lines = [
        ["Patient ID","Patient " + p.id],
        ["Infection Probability",(p.probability * 100).toFixed(1) + "%"],
        ["Risk Category",p.risk],
        ["Data Type","Synthetic"]
    ];

    lines.forEach(([label,value]) => {

        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = label + ": ";

        paragraph.append(strong,document.createTextNode(value));

        details.appendChild(paragraph);
    });
}

function exportCSV() {

    const rows = getFiltered();

    const csv = [
        ["Patient ID","Infection Probability","Risk"],
        ...rows.map(p => [
            "Patient " + p.id,
            p.probability.toFixed(3),
            p.risk
        ])
    ].map(row => row.map(value =>
        '"' + String(value).replace(/"/g,'""') + '"'
    ).join(",")).join("\n");

    const blob = new Blob([csv],{
        type:"text/csv;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "uti_patient_records.csv";

    link.click();

    URL.revokeObjectURL(url);
}

search.addEventListener("input",showPatients);
filter.addEventListener("change",showPatients);

document.getElementById("reset").addEventListener("click",() => {

    search.value = "";
    filter.value = "All";

    showPatients();
});

document.getElementById("export").addEventListener("click",exportCSV);

updateSummary();
showPatients();

