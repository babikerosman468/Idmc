// =====================================================
// MOH BABIKER PRECISION GENOMIC UTI PLATFORM
// SINGLE-PREDICTOR LOGISTIC REGRESSION
// SYNTHETIC DATA ONLY
// =====================================================

const N = 100;
const SEED = 20261217;
const THRESHOLD = 0.70;

const BETA0_GENERATING = -2;
const BETA1_GENERATING = 4;

// -----------------------------------------------------
// REPRODUCIBLE RANDOM NUMBER GENERATOR
// -----------------------------------------------------

function mulberry32(seed) {
    return function () {
        let t = seed += 0x6D2B79F5;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const random = mulberry32(SEED);

function logistic(z) {
    if (z >= 0) {
        return 1 / (1 + Math.exp(-z));
    }
    const e = Math.exp(z);
    return e / (1 + e);
}

function clampProbability(p) {
    return Math.max(1e-12, Math.min(1 - 1e-12, p));
}

// -----------------------------------------------------
// GENERATE 100 SYNTHETIC PATIENTS
// -----------------------------------------------------

const patients = [];

for (let i = 1; i <= N; i++) {

    const grs = random();

    const referenceProbability = logistic(
        BETA0_GENERATING + BETA1_GENERATING * grs
    );

    const outcome = random() < referenceProbability ? 1 : 0;

    patients.push({
        id: i,
        grs: grs,
        referenceProbability: referenceProbability,
        outcome: outcome
    });
}

// -----------------------------------------------------
// FIT LOGISTIC REGRESSION USING IRLS
// ONE PREDICTOR: GRS
// -----------------------------------------------------

function fitLogisticRegression(data) {

    let b0 = 0;
    let b1 = 0;

    for (let iteration = 0; iteration < 100; iteration++) {

        let s0 = 0;
        let s1 = 0;
        let s2 = 0;

        let u0 = 0;
        let u1 = 0;

        for (const row of data) {

            const p = clampProbability(
                logistic(b0 + b1 * row.grs)
            );

            const w = p * (1 - p);
            const residual = row.outcome - p;

            s0 += w;
            s1 += w * row.grs;
            s2 += w * row.grs * row.grs;

            u0 += residual;
            u1 += residual * row.grs;
        }

        const determinant = s0 * s2 - s1 * s1;

        if (determinant <= 1e-14) {
            throw new Error("Logistic regression information matrix is singular.");
        }

        const delta0 = (s2 * u0 - s1 * u1) / determinant;
        const delta1 = (-s1 * u0 + s0 * u1) / determinant;

        b0 += delta0;
        b1 += delta1;

        if (Math.max(Math.abs(delta0), Math.abs(delta1)) < 1e-9) {
            break;
        }
    }

    let logLikelihood = 0;
    let s0 = 0;
    let s1 = 0;
    let s2 = 0;

    for (const row of data) {

        const p = clampProbability(
            logistic(b0 + b1 * row.grs)
        );

        logLikelihood +=
            row.outcome * Math.log(p) +
            (1 - row.outcome) * Math.log(1 - p);

        const w = p * (1 - p);

        s0 += w;
        s1 += w * row.grs;
        s2 += w * row.grs * row.grs;
    }

    const determinant = s0 * s2 - s1 * s1;

    const se0 = Math.sqrt(s2 / determinant);
    const se1 = Math.sqrt(s0 / determinant);

    return {
        beta0: b0,
        beta1: b1,
        se0: se0,
        se1: se1,
        logLikelihood: logLikelihood
    };
}

// -----------------------------------------------------
// STATISTICAL FUNCTIONS
// -----------------------------------------------------

function erfc(x) {

    const z = Math.abs(x);
    const t = 1 / (1 + 0.5 * z);

    const answer = t * Math.exp(
        -z * z - 1.26551223 +
        t * (
            1.00002368 +
            t * (
                0.37409196 +
                t * (
                    0.09678418 +
                    t * (
                        -0.18628806 +
                        t * (
                            0.27886807 +
                            t * (
                                -1.13520398 +
                                t * (
                                    1.48851587 +
                                    t * (
                                        -0.82215223 +
                                        t * 0.17087277
                                    )
                                )
                            )
                        )
                    )
                )
            )
        )
    );

    return x >= 0 ? answer : 2 - answer;
}

function pValueFromZ(z) {
    return erfc(Math.abs(z) / Math.sqrt(2));
}

function pValueFromLR(lr) {
    return erfc(Math.sqrt(Math.max(0, lr) / 2));
}

function logLikelihood(data, b0, b1) {

    let result = 0;

    for (const row of data) {

        const p = clampProbability(
            logistic(b0 + b1 * row.grs)
        );

        result +=
            row.outcome * Math.log(p) +
            (1 - row.outcome) * Math.log(1 - p);
    }

    return result;
}

// -----------------------------------------------------
// FIT MODEL AND CALCULATE MODEL TESTS
// -----------------------------------------------------

const model = fitLogisticRegression(patients);

const eventRate =
    patients.reduce((sum, p) => sum + p.outcome, 0) / N;

const nullBeta0 = Math.log(
    eventRate / (1 - eventRate)
);

const nullLL = logLikelihood(
    patients,
    nullBeta0,
    0
);

const lrStatistic = Math.max(
    0,
    2 * (model.logLikelihood - nullLL)
);

const waldZ = model.beta1 / model.se1;
const waldStatistic = waldZ * waldZ;

const lrP = pValueFromLR(lrStatistic);
const waldP = pValueFromZ(waldZ);

// -----------------------------------------------------
// PREDICTIONS AND TWO-CLASS RISK CLASSIFICATION
// -----------------------------------------------------

for (const patient of patients) {

    patient.predictedProbability = logistic(
        model.beta0 + model.beta1 * patient.grs
    );

    patient.predictedOutcome =
        patient.predictedProbability >= THRESHOLD ? 1 : 0;

    patient.risk =
        patient.predictedOutcome === 1 ? "High" : "Low";
}

// -----------------------------------------------------
// CONFUSION MATRIX
// -----------------------------------------------------

const confusion = {
    tp: 0,
    fn: 0,
    fp: 0,
    tn: 0
};

for (const patient of patients) {

    if (patient.outcome === 1 && patient.predictedOutcome === 1) {
        confusion.tp++;
    } else if (patient.outcome === 1 && patient.predictedOutcome === 0) {
        confusion.fn++;
    } else if (patient.outcome === 0 && patient.predictedOutcome === 1) {
        confusion.fp++;
    } else {
        confusion.tn++;
    }
}

function divide(a, b) {
    return b === 0 ? 0 : a / b;
}

const accuracy = divide(
    confusion.tp + confusion.tn, N
);

const precision = divide(
    confusion.tp, confusion.tp + confusion.fp
);

const recall = divide(
    confusion.tp, confusion.tp + confusion.fn
);

const specificity = divide(
    confusion.tn, confusion.tn + confusion.fp
);

const f1 = divide(
    2 * precision * recall,
    precision + recall
);

// -----------------------------------------------------
// DASHBOARD SUMMARY
// -----------------------------------------------------

function updateSummary() {

    const high = patients.filter(p => p.risk === "High").length;
    const low = patients.filter(p => p.risk === "Low").length;

    const average = patients.reduce(
        (sum, p) => sum + p.predictedProbability, 0
    ) / N;

    document.getElementById("total").textContent = N;
    document.getElementById("high").textContent = high;
    document.getElementById("moderate").textContent = 0;
    document.getElementById("low").textContent = low;

    document.getElementById("average").textContent =
        (average * 100).toFixed(1) + "%";

    document.getElementById("distribution").innerHTML = `
        <p>High Risk: ${high} patients (${(high / N * 100).toFixed(1)}%)</p>
        <div class="metric-track">
            <div class="metric-fill" style="width:${high / N * 100}%"></div>
        </div>
        <p>Low Risk: ${low} patients (${(low / N * 100).toFixed(1)}%)</p>
        <div class="metric-track">
            <div class="metric-fill" style="width:${low / N * 100}%"></div>
        </div>
    `;
}

// -----------------------------------------------------
// PATIENT TABLE
// -----------------------------------------------------

function getFiltered() {

    const search = document.getElementById("search")
        .value.trim().toLowerCase();

    const filter = document.getElementById("filter").value;

    return patients.filter(patient => {

const matchesSearch =
    search === "" ||
    String(patient.id) === search ||
    ("patient " + patient.id).toLowerCase() === search.toLowerCase();
        const matchesRisk =
            filter === "All" || patient.risk === filter;

        return matchesSearch && matchesRisk;
    });
}

function showPatients() {

    const filtered = getFiltered();

    document.getElementById("count").textContent =
        filtered.length + " patients displayed";

    document.getElementById("patientTable").innerHTML =
        filtered.map(patient => `
            <tr data-id="${patient.id}">
                <td>Patient ${patient.id}</td>
                <td>${(patient.predictedProbability * 100).toFixed(2)}%</td>
                <td>${patient.risk}</td>
            </tr>
        `).join("");

    document.querySelectorAll("#patientTable tr").forEach(row => {

        row.addEventListener("click", () => {
            const patient = patients.find(
                p => p.id === Number(row.dataset.id)
            );

            showDetails(patient);
        });
    });
}

// -----------------------------------------------------
// PATIENT DETAILS
// -----------------------------------------------------

function showDetails(patient) {

    document.getElementById("details").innerHTML = `
        <h3>Patient ${patient.id}</h3>
        <p>Genomic Risk Score: ${patient.grs.toFixed(4)}</p>
        <p>Reference Probability: ${(patient.referenceProbability * 100).toFixed(2)}%</p>
        <p>Observed Synthetic Outcome: ${patient.outcome === 1 ? "High Risk" : "Low Risk"}</p>
        <p>Predicted Probability: ${(patient.predictedProbability * 100).toFixed(2)}%</p>
        <p>Predicted Classification: ${patient.risk}</p>
        <p>Classification Threshold: 70%</p>
        <p>Data Type: Synthetic</p>
    `;
}

// -----------------------------------------------------
// MODEL ASSESSMENT DISPLAY
// -----------------------------------------------------

function displayMetric(name, value) {

    document.getElementById(name + "Fill").style.width =
        (value * 100).toFixed(2) + "%";

    document.getElementById(name + "Value").textContent =
        (value * 100).toFixed(2) + "%";
}

function updateModelAssessment() {

    for (const key of ["tp", "fn", "fp", "tn"]) {
        document.getElementById(key).textContent = confusion[key];
    }

    displayMetric("accuracy", accuracy);
    displayMetric("precision", precision);
    displayMetric("recall", recall);
    displayMetric("f1", f1);
    displayMetric("specificity", specificity);

    document.getElementById("modelInterpretation").innerHTML = `
        <strong>Fitted logistic regression model:</strong><br>
        Intercept: ${model.beta0.toFixed(4)}<br>
        GRS coefficient: ${model.beta1.toFixed(4)}<br><br>

        <strong>Likelihood ratio test:</strong><br>
        LR statistic: ${lrStatistic.toFixed(4)};
        df = 1;
        p-value: ${lrP.toExponential(4)}<br><br>

        <strong>Wald test for GRS:</strong><br>
        Wald statistic: ${waldStatistic.toFixed(4)};
        p-value: ${waldP.toExponential(4)}<br><br>

        <strong>Interpretation:</strong><br>
        Classification uses a 70% probability threshold.
        These performance measures represent apparent performance
        on the same 100 synthetic patients used to fit the model.
        They are not external validation or clinical evidence.
    `;
}

// -----------------------------------------------------
// CSV EXPORT
// -----------------------------------------------------

function exportCSV() {

    const rows = getFiltered();

    const header = [
        "Patient ID",
        "GRS",
        "Reference Probability",
        "Observed Outcome",
        "Predicted Probability",
        "Predicted Outcome",
        "Risk Classification"
    ];

    const csv = [
        header.join(","),
        ...rows.map(p => [
            p.id,
            p.grs.toFixed(6),
            p.referenceProbability.toFixed(6),
            p.outcome,
            p.predictedProbability.toFixed(6),
            p.predictedOutcome,
            p.risk
        ].join(","))
    ].join("\n");

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "synthetic_uti_grs_patients.csv";
    link.click();

    URL.revokeObjectURL(url);
}

// -----------------------------------------------------
// EVENT LISTENERS
// -----------------------------------------------------

document.getElementById("search")
    .addEventListener("input", showPatients);

document.getElementById("filter")
    .addEventListener("change", showPatients);

document.getElementById("reset")
    .addEventListener("click", () => {

        document.getElementById("search").value = "";
        document.getElementById("filter").value = "All";

        showPatients();
    });

document.getElementById("export")
    .addEventListener("click", exportCSV);

// -----------------------------------------------------
// INITIALISE DASHBOARD
// -----------------------------------------------------

updateSummary();
showPatients();
updateModelAssessment();
