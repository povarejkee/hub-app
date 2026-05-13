FROM node:20-slim
ARG PACKAGE
ARG ENV

RUN apt-get update && apt-get install -y build-essential python3
RUN python3 --version

WORKDIR /app

COPY $PACKAGE/package.json $PACKAGE/yarn.lock $PACKAGE/tsconfig.json $PACKAGE/tsconfig.app.json $PACKAGE/tsconfig.spec.json $PACKAGE/angular.json $PACKAGE/karma.conf.js $PACKAGE/.npmrc /app

RUN yarn install --frozen-lockfile

ADD $PACKAGE/src /app/src
RUN yarn build:docker

FROM nginx:alpine
ARG PACKAGE

COPY --from=0 /app/dist/noda-hub-ng/browser /usr/share/nginx/html
COPY $PACKAGE/nginx.conf /etc/nginx/conf.d/default.conf
