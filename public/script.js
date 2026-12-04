
// Change to true when Edward's API is ready
const useAPI = false;

// Proposed API endpoints
const saveURL = "/api/recaps";
const loadURL = "/api/recaps/latest";

// Get HTML elements
const form = document.getElementById("recapForm");
const classDate = document.getElementById("classDate");
const learnerList = document.getElementById("learnerList");
const message = document.getElementById("message");
const saveButton = document.getElementById("saveButton");


// Create 10 fictional learners

function createLearners() {

    for (let i = 1; i <= 10; i++) {

        let learnerNumber = String(i).padStart(2, "0");

        learnerList.innerHTML += `

            <tr>

                <td>
                    Learner ${learnerNumber}
                </td>

                <td>

                    <select
                        class="learner-result"
                        id="learner${i}"
                        aria-label="Result for Learner ${learnerNumber}"
                        required>

                        <option value="">
                            Select Result
                        </option>

                        <option value="independent">
                            Independent
                        </option>

                        <option value="with_help">
                            With help
                        </option>

                        <option value="skipped">
                            Skipped
                        </option>

                    </select>

                </td>

            </tr>

        `;

    }

}


// Collect the learner results

function collectResults() {

    const dropdowns =
        document.querySelectorAll(".learner-result");

    let results = [];

    for (let i = 0; i < dropdowns.length; i++) {

        results.push({

            learnerId: i + 1,
            result: dropdowns[i].value

        });

    }

    return results;

}


// Calculate totals for local testing only

function calculateTotals(results) {

    let independent = 0;
    let withHelp = 0;
    let skipped = 0;

    for (let i = 0; i < results.length; i++) {

        if (results[i].result === "independent") {

            independent++;

        } else if (results[i].result === "with_help") {

            withHelp++;

        } else if (results[i].result === "skipped") {

            skipped++;

        }

    }

    return {

        independent: independent,
        withHelp: withHelp,
        skipped: skipped

    };

}


// Display the three totals

function displayTotals(totals) {

    document.getElementById("independentCount")
        .textContent = totals.independent;

    document.getElementById("withHelpCount")
        .textContent = totals.withHelp;

    document.getElementById("skippedCount")
        .textContent = totals.skipped;

}


// Display success or error messages

function showMessage(text, type) {

    message.textContent = text;
    message.className = type;

}


// Restore saved form information

function restoreForm(recap) {

    classDate.value = recap.classDate;

    for (let i = 0; i < recap.results.length; i++) {

        let learner = recap.results[i];

        let dropdown = document.getElementById(
            "learner" + learner.learnerId
        );

        if (dropdown) {

            dropdown.value = learner.result;

        }

    }

    displayTotals(recap.totals);

}


// Save the recap

async function saveRecap(event) {

    event.preventDefault();

    if (!form.checkValidity()) {

        form.reportValidity();
        return;

    }

    let results = collectResults();

    let recap = {

        classDate: classDate.value,
        results: results

    };

    saveButton.disabled = true;

    try {

        if (useAPI) {

            // Send data to Edward's backend

            const response = await fetch(saveURL, {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(recap)

            });

            if (!response.ok) {

                throw new Error("Unable to save recap.");

            }

            const data = await response.json();

            // Display totals returned by the API

            displayTotals(data.totals);

            showMessage(
                "Recap saved successfully.",
                "success"
            );

        } else {

            // Temporary local testing mode

            recap.totals = calculateTotals(results);

            localStorage.setItem(
                "classRecap",
                JSON.stringify(recap)
            );

            displayTotals(recap.totals);

            showMessage(
                "Recap saved locally (testing mode).",
                "success"
            );

        }

    } catch (error) {

        showMessage(
            "Unable to save recap. Please try again.",
            "error"
        );

        console.error(error);

    } finally {

        saveButton.disabled = false;

    }

}


// Load saved results when the page opens

async function loadRecap() {

    saveButton.disabled = true;

    try {

        if (useAPI) {

            // Retrieve the saved recap from the API

            const response = await fetch(loadURL);

            // No saved recap exists yet

            if (response.status === 404) {

                return;

            }

            if (!response.ok) {

                throw new Error("Unable to load recap.");

            }

            const recap = await response.json();

            if (recap) {

                restoreForm(recap);

            }

        } else {

            // Retrieve temporary locally saved data

            const savedRecap =
                localStorage.getItem("classRecap");

            if (savedRecap) {

                const recap = JSON.parse(savedRecap);

                restoreForm(recap);

            }

        }

    } catch (error) {

        showMessage(
            "Unable to load saved results.",
            "error"
        );

        console.error(error);

    } finally {

        saveButton.disabled = false;

    }

}


// Run the application

createLearners();

form.addEventListener("submit", saveRecap);

loadRecap();
