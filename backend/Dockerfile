FROM node:18

WORKDIR /app
COPY . .
RUN npm install
RUN npm install -g prisma
RUN npx prisma generate

# Create a startup script
RUN echo '#!/bin/bash\n\
npx prisma migrate deploy\n\
npx prisma db seed\n\
npm run start' > /app/start.sh && chmod +x /app/start.sh

CMD ["/app/start.sh"]