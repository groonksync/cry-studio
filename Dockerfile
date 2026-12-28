FROM nginx:1.27-alpine

# Limpiar configuración por defecto e instalar la configuración de CRY Studio
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar los archivos estáticos del sitio web CRY Studio
COPY . /usr/share/nginx/html

# Eliminar archivos de configuración de contenedor del directorio público
RUN rm -f /usr/share/nginx/html/Dockerfile \
          /usr/share/nginx/html/nginx.conf \
          /usr/share/nginx/html/.dockerignore \
          /usr/share/nginx/html/vercel.json

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
