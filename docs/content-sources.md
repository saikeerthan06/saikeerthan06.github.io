# Content and design sources

The content draws on Sai’s existing portfolio, local project files and coursework repositories. Model scores refer to the evaluation splits in the original work. No project claims clinical validation.

The entrance uses the standalone SafePlant+ icon from slide 1 of the SafePlant+ presentation and the MunKart logo from slide 4 of the team’s EEP presentation. SynTalk AI and AIMestics reuse the project cards’ original logos. The [X-PHY logo](https://x-phy.com/wp-content/uploads/2025/04/x-phy-site-logo.svg.webp) comes from the [company’s website](https://x-phy.com/about-us/). Two 3D renders represent the IoT Weather Station (circuit board) and BERT (neural network). The animation uses the same portrait as About. The social preview captures the still version of the entrance.

The Flexxon internship entry and its full story draw on Sai’s March–May 2026 worklogs and final internship report, including the sections on iOS testing, hardware relays, research data and handover. Sai supplied the team photo.

The PDFs in `public/flexxon/` are portfolio editions. The report reproduces five rows from “Major Deliverables”, seven from “Key Technical Issues & Solutions” and a quotation about overnight tests. The worklog reproduces one dated quotation per fortnight from the cumulative Week 12 document. Brief summaries provide context.

The final presentation comes from Sai’s 36-slide internship PowerPoint. Its PDF keeps 31 slides, omitting original slides 9, 15, 17, 21 and 22 with duplicate material, internal charts or screenshots. The cover omits student and supervisor details. The remaining technical slides use the original template and reflow the text where screenshots were removed. The original Office files, speaker notes, internal screenshots and test data stay private.

| Project | Source | Editorial notes |
| --- | --- | --- |
| C4AI Avatar | Local `React_AvatarV3` kiosk, January 2026. See `src/App.tsx`, `server/index.js` and `diploma-content-refined.md`. | The chat capture uses the original React interface offline with a sample response based on the course notes. The routing diagram illustrates the text and voice paths. The repository is private. |
| DengueOps Singapore | [Team repository](https://github.com/saikeerthan06/Dengue-Analysis-SG) and [data preparation notebook](https://github.com/saikeerthan06/Dengue-Analysis-SG/blob/main/EGT204_T4_DengueOps_dataprep.ipynb), September 2024. | The two charts aggregate 56,976 rows in `EGT204_T4_DengueOps_processeddata_MainDatasetCombinedWithRegion_MRTStop_Policy_Elderly.csv` by year and into 337 occupied grid squares. The grid uses 1/111° steps from 103.61° E, 1.47° N. Counts include repeat locations. Individual addresses are omitted. |
| Résumé classification with BERT | [BERT-NLP](https://github.com/saikeerthan06/BERT-NLP), February 2025. See the coursework report, especially pp. 21, 23 and 26. | Training and validation curves reproduce the nine epochs of the first experiment on p. 23. The validation split contained 193 examples. The visual examples omit personal résumé details. |
| MunKart | [M5Stack project file](https://github.com/saikeerthan06/M5stack-Project/blob/main/SaiV3.2.m5f) and [README](https://github.com/saikeerthan06/M5stack-Project), February 2024. | The illustrated device recreates the display labels and prices from the UIFlow design with an example scan. Button actions follow the Blockly events. |
| Salary Intelligence | [Big Data assignment notebook](https://github.com/saikeerthan06/BigData-Assignment/blob/main/232594T_Assignment.ipynb), August 2025. | The scatter plot comes from cell 163 (zero-based). Cell 275 prepares the log-transformed salary target. The comparison chart uses the tuned pipelines’ test R² scores from cell 295. |
| AIMestics | Local final-year project, January 2026. See the merge route, face masking utility and project README. | Original wordmarks from `assets/logos/aimestics_lightmode.png` and `assets/logos/aimestics_darkmode.png` (JPEG data), empty merge and upload screens from `docs/screenshots/`, and an original alignment diagram. No client photos or private repository link. |
| SayLess AI | Local SayLess AI project, July 2026. Flutter feed and meeting prep, Python clustering, ranking and source checks. | The app uses SynTalk AI branding. The logo and three demo images come from the waitlist site's public assets. Demo headlines illustrate the interface. The repository is private and no launch or usage claims are made. |
| Customer retention prediction | [Team credits](https://github.com/saikeerthan06/309-Project#group-contributions), [analysis notebook](https://github.com/saikeerthan06/309-Project/blob/main/eda.ipynb), [pipeline](https://github.com/saikeerthan06/309-Project/blob/main/src/egt309_insight_boys_kedro/pipelines/nodes.py) | June 2025. Customer counts and purchase frequencies come from notebook outputs 136 and 138 (zero-based). The 97% example is a hypothetical customer-level baseline. The time-based evaluation is a proposed improvement. |
| University of Glasgow Hackathon | [Event schedule](https://sites.google.com/view/uglasgow-hackathonsg-2024/schedule) and [Sai’s notebook](https://github.com/saikeerthan06/Glasgow-Hackathon/blob/Final-File/glasgow2%20copy.ipynb) | Participation confirmed by Sai. Network chart uses saved R² outputs in cells 5, 9 and 12 (zero-based), XGBoost scores and scatter plot come from cells 17 and 18. The last simulated timeline is excluded. The activity illustration is original portfolio artwork. |
| IoT Weather Station | [Project at bc3e249](https://github.com/saikeerthan06/IoT_Weather_Station/tree/bc3e249) | February 2026. Sai confirmed responsibility for the hardware, collection, backend, dashboard, and forecasting. The chart and both dashboard captures use all 288 records dated 31 January 2026 in `model-training/datasets/official_historical_ui.csv`, in timestamp order. |
| SafePlant+ & Flora | https://saikeerthan01.wixsite.com/portfolio/portfolio-collections/my-portfolio/computer-vision-project | February 2025. Personal contributions documented: preliminary MobileNetV3 Small development and PyQt6 application development. Mobile support and additional classes are future ideas. |
| ML training platform | https://saikeerthan01.wixsite.com/portfolio/portfolio-collections/my-portfolio/application-development | August 2025. Group scope is documented; an individual role is not. Copy describes the group project without inventing a personal contribution. |
| Parkinson’s classification | https://saikeerthan01.wixsite.com/portfolio/portfolio-collections/my-portfolio/project-title-5 | August 2024. Vocal-frequency data, decision trees, random forest, EDA, and GridSearchCV. Educational project, not clinical validation. |
| EZ-Lock | https://saikeerthan01.wixsite.com/portfolio/portfolio-collections/my-portfolio/project-title-6 | 8 June 2023; UI displays month precision consistently. Designer role and iteration are documented. Presented as a prototype. |

Contact email uses the displayed address `sai.keerthan01@gmail.com`, not the Wix template’s placeholder mailto destination. The phone number has not been included. About copy is a short draft grounded in the projects; current student or graduate status is not assumed.

Visual review corrected one source label: the Parkinson’s project image called a “correlation matrix” on Wix is a confusion matrix (actual versus predicted classes). Captions and alt text use the correct description.

## Approved design V1

The December 8, 2026 reference captures the turning sculpture, four homepage sections and blurred project pop-ups. Open the [interactive V1 reference](portfolio-design-v1.html) or read the [implementation and release workflow](design-v1-workflow.md).

## Framework references

- https://docs.astro.build/en/guides/content-collections/
- https://docs.astro.build/en/guides/images/
- https://playwright.dev/docs/test-projects
