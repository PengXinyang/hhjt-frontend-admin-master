# Build the static bundle with npm ci and npm run build before docker build.
FROM nginx:alpine
COPY dist/ /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 8788
CMD ["nginx", "-g", "daemon off;"]
