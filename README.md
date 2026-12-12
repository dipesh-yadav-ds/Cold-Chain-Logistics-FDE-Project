# FDE Cold Chain – Dispatch Console (live web app)

Live site: https://dipesh-yadav-ds.github.io/Cold-Chain-Logistics-FDE-Project/

Web version of the **Cold Chain Logistics – Freight Decision Engine (FDE) AI Assistant** PBL project
(B.Sc. (Hons.) Data Science, Tribhuvan College, Nalanda University Centre, Neemrana).

| Part | Technology |
|---|---|
| Hosting | GitHub Pages (this `gh-pages` branch) |
| Sign-in and roles | Firebase Authentication (email/password); roles Admin / Dispatcher / Viewer in Firestore `users` |
| Database | Cloud Firestore (asia-south1, Mumbai), live sync |
| Map | Leaflet + OpenStreetMap tiles; India boundary from DataMeet (CC BY 4.0) |
| Road routes | OSRM public routing API |
| Risk model | Random Forest (300 trees) trained in scikit-learn, exported to `model.json` and run in the browser |

New accounts start as Viewer; the admin changes roles on the Team page.
