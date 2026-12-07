/* =====================================================================
   CIDH-BU ANNOUNCEMENTS
   ---------------------------------------------------------------------
   This is the ONLY file you edit to post a new announcement.

   HOW IT WORKS
   - Before the deadline: the announcement shows as OPEN on the home
     page and on news.html, and the 📢 button appears.
   - After the deadline: it moves by itself to "Completed Activities"
     on news.html. Nothing disappears.
   - The 📢 button shows only while at least one announcement is open.

   TO ADD A NEW ANNOUNCEMENT
   1. Copy the whole block from  {  to  },  (the TEMPLATE at the bottom).
   2. Paste it at the TOP of the list, right under  const ANNOUNCEMENTS = [
   3. Change the text between the quotes.
   4. deadline must be written  "YEAR-MONTH-DAY"  e.g. "2027-06-30"
   5. Save, then: git add .  /  git commit -m "New announcement"  /  git push
   ===================================================================== */

const ANNOUNCEMENTS = [

    {
        id: "mushroom-training",
        category: "Training Announcement",
        title: "Mushroom Farming and Entrepreneurship Training",
        shortTitle: "Mushroom Farming Training",
        image: "images/Coming_activities/CIDH-BU_Mushroom_Coming_Training.jpg",
        deadline: "2027-03-25",

        summary:
            "CIDH-BU is preparing practical training in mushroom production " +
            "and entrepreneurship at the CIDH-BU office. Apply with a " +
            "motivation letter and CV.",

        paragraphs: [
            "Community Innovation and Development Hub Burundi (CIDH-BU) is " +
            "preparing to organise practical training in mushroom production " +
            "and entrepreneurship.",

            "The training will provide participants with practical knowledge " +
            "and skills in mushroom production, business development and " +
            "opportunities for sustainable income generation."
        ],

        details: [
            ["Organiser", "CIDH-BU"],
            ["Training", "Mushroom Farming and Entrepreneurship"],
            ["Training date", "To be announced after registration"],
            ["Venue", "CIDH-BU office"],
            ["How to register",
                'Send your motivation letter (1 page) and CV to ' +
                '<a href="mailto:anicetbucumi74@gmail.com?subject=Registration%20-%20Mushroom%20Farming%20and%20Entrepreneurship%20Training">anicetbucumi74@gmail.com</a>. ' +
                'For more details, open the ' +
                '<a href="images/Coming_activities/CIDH-BU_Mushroom_Coming_Training.jpg" target="_blank">announcement flyer</a>.']
        ]
    }

];


/* ---------------------------------------------------------------------
   TEMPLATE (copy from  {  to  },  and paste at the top of the list)
   ---------------------------------------------------------------------

    {
        id: "short-name-with-dashes",
        category: "Training Announcement",
        title: "Full Title of the Activity",
        shortTitle: "Short Title",
        image: "images/Coming_activities/Your_Flyer.jpg",
        deadline: "2027-06-30",

        summary: "One or two sentences shown on the home page card.",

        paragraphs: [
            "First paragraph of the full announcement.",
            "Second paragraph of the full announcement."
        ],

        details: [
            ["Organiser", "CIDH-BU"],
            ["Training date", "..."],
            ["Venue", "..."],
            ["How to register", "..."]
        ]
    },

--------------------------------------------------------------------- */
