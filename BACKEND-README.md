# Renegade backend

This folder now includes a lightweight local backend. It saves posts, likes, and sent messages in `data.json` on your PC.

1. Open this folder in Visual Studio Code.
2. Open its terminal.
3. Run `npm install` once.
4. Run `npm start`.
5. Open `http://localhost:3000` in your browser.

Do not double-click `index.html` when using the backend: open the localhost address instead.

## Publish on Render

1. Create a GitHub repository and upload this entire folder to it.
2. Sign in at https://render.com, choose **New** → **Blueprint**, then connect that GitHub repository.
3. Render will read `render.yaml`. Confirm the service, then choose **Apply**.
4. When the deployment finishes, Render provides a public web address.
