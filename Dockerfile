FROM nginx:alpine
COPY index.html style.css script.js firebase-config.js /usr/share/nginx/html/
COPY data /usr/share/nginx/html/data