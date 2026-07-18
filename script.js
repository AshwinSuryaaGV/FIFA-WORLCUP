let votesLeft = 100000;
let spainVotes = 0;
let argVotes = 0;

let selectedTeam = null;

function updatePollBar() {
    const total = spainVotes + argVotes;

    let spainPercent = 50;
    let argPercent = 50;

    if (total > 0) {
        spainPercent = (spainVotes / total) * 100;
        argPercent = (argVotes / total) * 100;
    }

    document.getElementById("spainSide").style.width = spainPercent + "%";
    document.getElementById("argSide").style.width = argPercent + "%";

    document.getElementById("spainPercent").textContent =
        Math.round(spainPercent) + "%";

    document.getElementById("argPercent").textContent =
        Math.round(argPercent) + "%";
}

function vote(team) {

    if (selectedTeam === team) {

        if (team === "spain") {
            spainVotes--;
        } else {
            argVotes--;
        }

        selectedTeam = null;
        votesLeft++;

    } else {

        if (selectedTeam === "spain") {
            spainVotes--;
        }

        if (selectedTeam === "argentina") {
            argVotes--;
        }

        if (selectedTeam === null) {
            votesLeft--;
        }

        if (team === "spain") {
            spainVotes++;
        } else {
            argVotes++;
        }

        selectedTeam = team;
    }

    // Update vote numbers
    document.getElementById("spainVotes").textContent = spainVotes;
    document.getElementById("argVotes").textContent = argVotes;
    document.getElementById("votesLeft").textContent = votesLeft;

    // Update poll
    updatePollBar();
}

// Initial state
updatePollBar();