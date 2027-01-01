FROM ruby:3.3.6-slim-bookworm

RUN apt-get update -qq && \
    apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    git \
    curl \
    libyaml-dev \
    ca-certificates \
    gnupg && \
    install -d /usr/share/postgresql-common/pgdg && \
    curl -o /usr/share/postgresql-common/pgdg/apt.postgresql.org.asc \
    --fail https://www.postgresql.org/media/keys/ACCC4CF8.asc && \
    echo "Types: deb" > /etc/apt/sources.list.d/pgdg.sources && \
    echo "URIs: https://apt.postgresql.org/pub/repos/apt" >> /etc/apt/sources.list.d/pgdg.sources && \
    echo "Suites: bookworm-pgdg" >> /etc/apt/sources.list.d/pgdg.sources && \
    echo "Components: main" >> /etc/apt/sources.list.d/pgdg.sources && \
    echo "Signed-By: /usr/share/postgresql-common/pgdg/apt.postgresql.org.asc" >> /etc/apt/sources.list.d/pgdg.sources && \
    apt-get update -qq && \
    apt-get install -y --no-install-recommends postgresql-client-16 && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

RUN gem install bundler -v 2.6.8

COPY backend/Gemfile backend/Gemfile.lock ./

RUN bundle install

COPY backend/ .
