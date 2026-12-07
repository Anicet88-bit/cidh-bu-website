/* ========================================
   MOBILE MENU (works on index.html and news.html)
   ======================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(function (item) {
        item.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });
    });
}


/* ========================================
   CERTIFICATE VERIFICATION
   (only on index.html; skipped safely on news.html)
   ======================================== */

const verificationForm = document.querySelector(".verification-form");
const certificateNumber = document.querySelector("#certificate-number");

if (verificationForm && certificateNumber) {

    verificationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const number = certificateNumber.value.trim().toUpperCase();

        if (!number) {
            return;
        }

        const verificationURL =
            "https://verify.cidh-bu.org?id=" +
            encodeURIComponent(number);

        window.location.href = verificationURL;
    });
}


/* ========================================
   CURRENT YEAR IN FOOTER
   ======================================== */

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* ========================================
   CIDH-BU INDIVIDUAL LEADERSHIP PROFILES
   ======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("cidh-profile-modal");

    if (!modal) return;

    const modalName = document.getElementById("cidh-modal-name");
    const modalPosition = document.getElementById("cidh-modal-position");
    const modalDescription = document.getElementById("cidh-modal-description");
    const closeButton = modal.querySelector(".cidh-modal-close");

    const profiles = {

        anicet: {
            name: "Bucumi Anicet",
            position: "Founder & Chief Executive Officer / Project Lead",
            description: `
                <p>
                    Provides overall organisational leadership and strategic
                    direction for Community Innovation and Development Hub
                    Burundi (CIDH-BU).
                </p>
                <ul>
                    <li>Guides organisational planning and programme development.</li>
                    <li>Coordinates project implementation, monitoring and reporting.</li>
                    <li>Promotes partnerships and collaboration with stakeholders.</li>
                    <li>Supports community innovation and sustainable development initiatives.</li>
                </ul>
            `
        },

        emelance: {
            name: "Niburana Emelance",
            position: "Mushroom Production Trainer",
            description: `
                <p>
                    Supports practical training and technical guidance
                    for CIDH-BU's mushroom production and agribusiness activities.
                </p>
                <ul>
                    <li>Provides guidance on mushroom cultivation practices.</li>
                    <li>Supports practical demonstrations and participant training.</li>
                    <li>Guides production activities and good cultivation practices.</li>
                    <li>Contributes to the development of sustainable mushroom production skills.</li>
                </ul>
            `
        },

        pascasie: {
            name: "Niyogushima Pascasie",
            position: "Finance & Administration Assistant",
            description: `
                <p>
                    Supports the financial and administrative functions
                    that contribute to the effective operation of CIDH-BU.
                </p>
                <ul>
                    <li>Supports financial record-keeping and documentation.</li>
                    <li>Assists with administrative coordination.</li>
                    <li>Helps maintain organised financial and administrative records.</li>
                    <li>Supports organisational accountability.</li>
                </ul>
            `
        },

        calenie: {
            name: "Ndayikengurukiye Calenie",
            position: "Community Facilitator",
            description: `
                <p>
                    Supports community mobilisation, training and participation
                    in CIDH-BU's community-based project activities.
                </p>
                <ul>
                    <li>Facilitates community engagement and mobilisation.</li>
                    <li>Supports training and participation in project activities.</li>
                    <li>Encourages collaboration among community members.</li>
                    <li>Contributes to community-level project implementation.</li>
                </ul>
            `
        },

        gertrude: {
            name: "Ndayininahaze Gertrude",
            position: "Community Facilitator",
            description: `
                <p>
                    Supports household engagement and follow-up of
                    community-level activities implemented by CIDH-BU.
                </p>
                <ul>
                    <li>Supports engagement with participating households.</li>
                    <li>Follows up on community-level project activities.</li>
                    <li>Encourages participation in local initiatives.</li>
                    <li>Contributes to communication between communities and the project team.</li>
                </ul>
            `
        }
    };

    document.querySelectorAll(".cidh-profile-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const profile = profiles[button.dataset.profile];

            if (!profile) return;

            modalName.textContent = profile.name;
            modalPosition.textContent = profile.position;
            modalDescription.innerHTML = profile.description;

            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
            closeButton.focus();
        });

    });

    function closeProfile() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    }

    closeButton.addEventListener("click", closeProfile);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeProfile();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modal.classList.contains("open")) {
            closeProfile();
        }
    });

});
