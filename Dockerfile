FROM nginx:alpine 
COPY nginx.conf /etc/nginx/conf.d/default.conf 
COPY index.html style.css script.js firebase-config.js /usr/share/nginx/html/ 
COPY data /usr/share/nginx/html/data 
